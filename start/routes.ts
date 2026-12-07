/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/

import { middleware } from '#start/kernel'
import { controllers } from '#generated/controllers'
import router from '@adonisjs/core/services/router'

router.get('/', [controllers.Videos, 'index']).as('home')

router
  .group(() => {
    router.get('signup', [controllers.NewAccount, 'create'])
    router.post('signup', [controllers.NewAccount, 'store'])

    router.get('login', [controllers.Session, 'create'])
    router.post('login', [controllers.Session, 'store'])
  })
  .use(middleware.guest())

router
  .group(() => {
    router.post('logout', [controllers.Session, 'destroy'])
    router.get('profile', [controllers.Profile, 'show']).as('profile')
    router.get('profile/edit', [controllers.Profile, 'edit']).as('profile_edit')
    router.put('profile', [controllers.Profile, 'update']).as('profile_update')
    router.get('videos/create', [controllers.Videos, 'create']).as('videos_create')
    router.post('videos', [controllers.Videos, 'store'])
    router.delete('videos/:publicId', [controllers.Videos, 'destroy']).as('videos_destroy')
    router.get('subscriptions', [controllers.Channels, 'feed']).as('subscriptions')
    router.post('channels/:username/subscription', [controllers.Channels, 'subscribe']).as('subscribe')
    router.delete('channels/:username/subscription', [controllers.Channels, 'unsubscribe']).as('unsubscribe')
    router.post('videos/:publicId/comments', [controllers.Comments, 'store']).as('comments_store')
    router.delete('comments/:id', [controllers.Comments, 'destroy']).as('comments_destroy')

  })
  .use(middleware.auth())

router
  .group(() => {
    router.get('admin/users', [controllers.Users, 'index']).as('admin_users')
    router.get('admin/videos', [controllers.AdminVideos, 'index']).as('admin_videos')
    router.delete('admin/videos/:publicId', [controllers.AdminVideos, 'destroy']).as('admin_videos_destroy')
  })
  .use([middleware.auth(), middleware.admin()])

router.get('videos/:publicId', [controllers.Videos, 'show']).as('video_show')
router.get('channels/:username', [controllers.Channels, 'show']).as('channel')
