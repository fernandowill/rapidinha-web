import { createVideoValidator } from '#validators/video';
import type { HttpContext } from '@adonisjs/core/http'
import Video from '#models/video';
import app from '@adonisjs/core/services/app';
import string from '@adonisjs/core/helpers/string'
import { unlink } from 'node:fs/promises';
import { randomUUID } from 'node:crypto';

const inFlight = new Map<string, Promise<string>>()

async function salvarVideo({ request, auth }: HttpContext) {
    const { title,description, video, thumbnail } = await request.validateUsing(createVideoValidator)
    const publicId = string.random(11)
    const videoName = publicId+ '.' + video.extname
    await video.move(app.publicPath('uploads/videos'), {name: videoName})
    const thumbnailName = publicId+ '.' +thumbnail.extname
    await thumbnail.move(app.publicPath('uploads/thumbnails'), {name: thumbnailName})
    await Video.create({title, publicId ,description,userId: auth.user!.id,videoPath: '/uploads/videos/' + videoName, thumbnailPath: '/uploads/thumbnails/' + thumbnailName})
    return publicId
}

export default class VideosController {
    async create({view, session }: HttpContext){
        const uploadToken = randomUUID()
        const pendentes: string[] = session.get('uploadTokens', [])
        pendentes.push(uploadToken)
        session.put('uploadTokens', pendentes.slice(-5))
        return view.render('pages/videos/create', { uploadToken });
    }
    async store(ctx: HttpContext) {
        const { request, response, session } = ctx
        const token = request.input('upload_token')

        if (token && inFlight.has(token)) {
            try {
                const publicId = await inFlight.get(token)!
                session.flash('error', 'Esse vídeo já foi enviado.')
                return response.redirect().toRoute('video_show', { publicId })
            } catch {
                return response.redirect().toRoute('videos_create')
            }
        }

        const usados: Record<string, string> = session.get('usedUploadTokens', {})
        if (token && usados[token]) {
            session.flash('error', 'Esse vídeo já foi enviado.')
            return response.redirect().toRoute('video_show', { publicId: usados[token] })
        }

        const pendentes: string[] = session.get('uploadTokens', [])
        if (!token || !pendentes.includes(token)) {
            session.flash('error', 'Esse formulário expirou. Tente de novo.')
            return response.redirect().toRoute('videos_create')
        }

        const envio = salvarVideo(ctx)
        inFlight.set(token, envio)
        try {
            const publicId = await envio
            session.put('uploadTokens', pendentes.filter((t) => t !== token))
            usados[token] = publicId
            session.put('usedUploadTokens', Object.fromEntries(Object.entries(usados).slice(-20)))
            setTimeout(() => inFlight.delete(token), 60_000)
            return response.redirect().toRoute('video_show', { publicId})
        } catch (error) {
            inFlight.delete(token)
            throw error
        }
    }
    async show({params, view, session, auth}: HttpContext){
        const video = await Video.query().where('public_id', params.publicId).preload('author', (author) => author.withCount('subscribers')).preload('comments', (comments) => comments.preload('author').orderBy('created_at', 'desc')).firstOrFail();
        let inscrito = false
        if (auth.user) {
            inscrito = !!(await auth.user.related('subscriptions').query().where('users.id', video.userId).first())
        }
        const vistos: Record<string, number> = session.get('vistos', {})
        const agora = Date.now()
        if (!vistos[video.publicId] || agora - vistos[video.publicId] > 5 * 60 * 1000) {
            video.views++
            await video.save()
            vistos[video.publicId] = agora
            session.put('vistos', vistos)
        }
        return view.render('pages/videos/show', { video, inscrito })
    }
    async index({request, view}:HttpContext ){
        const q = request.input('q')
        const query = Video.query().preload('author').orderBy('created_at', 'desc')
        if (q){
            query.whereLike('title', '%' + q + '%')
        }
        const page = request.input('page', 1)
        const videos = await query.paginate(page, 12)
        videos.baseUrl('/')
        videos.queryString({ q })
        return view.render('pages/videos/index', {videos, q})
    }
    async destroy({params ,auth, response, session}: HttpContext){
        const video = await Video.query().where('public_id', params.publicId).where('user_id', auth.user!.id).firstOrFail();
        await unlink(app.publicPath(video.videoPath))
        await unlink(app.publicPath(video.thumbnailPath))
        await video.delete()
        session.flash('success', 'Vídeo removido')
        return response.redirect().toRoute('profile')
    }
}
