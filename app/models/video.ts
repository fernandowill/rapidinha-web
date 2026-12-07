import { VideoSchema } from '#database/schema'
import { belongsTo, hasMany } from '@adonisjs/lucid/orm'
import User from '#models/user'
import Comment from '#models/comment'
import type { BelongsTo, HasMany } from '@adonisjs/lucid/types/relations'

export default class Video extends VideoSchema {
    @belongsTo(() => User)
    declare author: BelongsTo<typeof User>

    @hasMany(() => Comment)
    declare comments: HasMany<typeof Comment>
}
