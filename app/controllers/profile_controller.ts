import type { HttpContext } from '@adonisjs/core/http'
import { updateProfileValidator } from '#validators/user'
import app from '@adonisjs/core/services/app'
import string from '@adonisjs/core/helpers/string'


export default class ProfileController {
    async show({ auth, response }: HttpContext){
        return response.redirect().toRoute('channel', { username: auth.user!.username })
    }
    async edit({auth, view}: HttpContext){
        return view.render('pages/profile/edit', {user: auth.user})
    }
    async update({auth, request, response, session}: HttpContext){
        const user = auth.user!
        const { fullName, username, email, avatar } = await request.validateUsing(updateProfileValidator, { meta: { userId: user.id } })
        user.merge({ fullName, username, email })

        if (avatar){
            const avatarName = string.random(11) + '.' + avatar.extname
            await avatar.move(app.publicPath('uploads/avatars'), {name: avatarName})
            user.avatarPath = '/uploads/avatars/' + avatarName
        }

        await user.save()
        session.flash('success', 'Perfil atualizado.')
        return response.redirect().toRoute('profile')
    }
}
