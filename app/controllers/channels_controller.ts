import type { HttpContext } from '@adonisjs/core/http'
import User from '#models/user'
import Video from '#models/video'

export default class ChannelsController {
    async show({ params, request, view, auth }: HttpContext) {
        const channel = await User.query().where('username', params.username).withCount('subscribers').firstOrFail()
        const aba = request.input('aba', 'inicio')
        const ordem = request.input('ordem', 'recentes')

        const recentes = await Video.query().where('user_id', channel.id).orderBy('created_at', 'desc')
        const populares = [...recentes].sort((a, b) => b.views - a.views)
        const totalViews = recentes.reduce((total, video) => total + video.views, 0)

        let videos = recentes
        if (ordem === 'populares') videos = populares
        if (ordem === 'antigos') videos = [...recentes].reverse()

        let inscrito = false
        if (auth.user) {
            inscrito = !!(await auth.user.related('subscriptions').query().where('users.id', channel.id).first())
        }
        return view.render('pages/channels/show', {
            channel,
            videos,
            destaque: populares[0],
            ultimos: recentes.slice(0, 6),
            totalViews,
            aba,
            ordem,
            inscrito,
        })
    }

    async subscribe({ params, auth, response, session }: HttpContext) {
        const channel = await User.findByOrFail('username', params.username)
        if (channel.id === auth.user!.id) {
            session.flash('error', 'Você não pode se inscrever no próprio canal.')
            return response.redirect().back()
        }
        await auth.user!.related('subscriptions').sync([channel.id], false)
        session.flash('success', 'Inscrito em @' + channel.username)
        return response.redirect().back()
    }

    async unsubscribe({ params, auth, response, session }: HttpContext) {
        const channel = await User.findByOrFail('username', params.username)
        await auth.user!.related('subscriptions').detach([channel.id])
        session.flash('success', 'Inscrição cancelada.')
        return response.redirect().back()
    }

    async feed({ auth, view }: HttpContext) {
        const channels = await auth.user!.related('subscriptions').query().orderBy('username')
        const ids = channels.map((channel) => channel.id)
        const videos = await Video.query().whereIn('user_id', ids).preload('author').orderBy('created_at', 'desc')
        return view.render('pages/channels/feed', { channels, videos })
    }
}
