import type { HttpContext } from '@adonisjs/core/http'
import Comment from '#models/comment'
import Video from '#models/video'
import { commentValidator } from '#validators/comment'

export default class CommentsController {
    async store({ params, request, auth, response }: HttpContext) {
        const video = await Video.findByOrFail('public_id', params.publicId)
        const { body } = await request.validateUsing(commentValidator)
        await Comment.create({ videoId: video.id, userId: auth.user!.id, body })
        return response.redirect().toPath(`/videos/${video.publicId}#comentarios`)
    }

    async destroy({ params, auth, response, session }: HttpContext) {
        const comment = await Comment.query().where('id', params.id).preload('video').firstOrFail()
        const user = auth.user!
        if (comment.userId !== user.id && comment.video.userId !== user.id && !user.isAdmin) {
            session.flash('error', 'Você não pode apagar esse comentário.')
            return response.redirect().back()
        }
        await comment.delete()
        session.flash('success', 'Comentário apagado.')
        return response.redirect().back()
    }
}
