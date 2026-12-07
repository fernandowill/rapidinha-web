import vine from '@vinejs/vine'

/**
 * Shared rules for email and password.
 */
const email = () => vine.string().email().maxLength(254)
const password = () => vine.string().minLength(8).maxLength(32)

/**
 * Validator to use when performing self-signup
 */
export const signupValidator = vine.create({
  fullName: vine.string().nullable(),
  username: vine.string().minLength(3).maxLength(30).regex(/^[a-zA-Z0-9._]+$/).unique({table: 'users', column: 'username'}),
  email: email().unique({ table: 'users', column: 'email' }),
  password: password(),
  passwordConfirmation: password().sameAs('password'),
})
export const updateProfileValidator = vine.withMetaData<{ userId: number }>().create({
  fullName: vine.string().nullable(),
  username: vine.string().minLength(3).maxLength(30).regex(/^[a-zA-Z0-9._]+$/).unique({table: 'users', column: 'username',filter: (db, _value, field) => { db.whereNot('id', field.meta.userId) }}),
  email: email().unique({ table: 'users', column: 'email',filter: (db, _value, field) => { db.whereNot('id', field.meta.userId) } }),
  avatar: vine.file({ size: '2mb', extnames: ['jpg', 'jpeg', 'png', 'webp'] }).optional()
})

/**
 * Validator to use before validating user credentials
 * during login
 */
export const loginValidator = vine.create({
  login: vine.string().trim().maxLength(254),
  password: vine.string(),
})
