import { UserSchema } from '#database/schema'
import hash from '@adonisjs/core/services/hash'
import { compose } from '@adonisjs/core/helpers'
import { withAuthFinder } from '@adonisjs/auth/mixins/lucid'
import type { HasMany, ManyToMany } from '@adonisjs/lucid/types/relations'
import { hasMany, manyToMany } from '@adonisjs/lucid/orm'
import Video from '#models/video'

/**
 * User model represents a user in the application.
 * It extends UserSchema and includes authentication capabilities
 * through the withAuthFinder mixin.
 */
export default class User extends compose(UserSchema, withAuthFinder(hash, { uids: ['email', 'username'] })) {
  @hasMany(() => Video)
  declare videos: HasMany<typeof Video>

  @manyToMany(() => User, {
    pivotTable: 'subscriptions',
    pivotForeignKey: 'subscriber_id',
    pivotRelatedForeignKey: 'channel_id',
    pivotTimestamps: true,
  })
  declare subscriptions: ManyToMany<typeof User>

  @manyToMany(() => User, {
    pivotTable: 'subscriptions',
    pivotForeignKey: 'channel_id',
    pivotRelatedForeignKey: 'subscriber_id',
    pivotTimestamps: true,
  })
  declare subscribers: ManyToMany<typeof User>
  /**
   * Get the user's initials from their full name or email.
   * Returns the first letter of first and last name if available,
   * otherwise returns the first two characters of the email username.
   */

  get initials() {
    const [first, last] = this.fullName ? this.fullName.split(' ') : this.email.split('@')
    if (first && last) {
      return `${first.charAt(0)}${last.charAt(0)}`.toUpperCase()
    }
    return `${first.slice(0, 2)}`.toUpperCase()
  }
}
