import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'subscriptions'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id')
      table.integer('subscriber_id').references('users.id').onDelete('CASCADE').notNullable()
      table.integer('channel_id').references('users.id').onDelete('CASCADE').notNullable()
      table.unique(['subscriber_id', 'channel_id'])
      table.timestamp('created_at').notNullable()
      table.timestamp('updated_at').nullable()
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
