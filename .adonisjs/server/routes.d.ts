import '@adonisjs/core/types/http'

type ParamValue = string | number | bigint | boolean

export type ScannedRoutes = {
  ALL: {
    'home': { paramsTuple?: []; params?: {} }
    'new_account.create': { paramsTuple?: []; params?: {} }
    'new_account.store': { paramsTuple?: []; params?: {} }
    'session.create': { paramsTuple?: []; params?: {} }
    'session.store': { paramsTuple?: []; params?: {} }
    'session.destroy': { paramsTuple?: []; params?: {} }
    'profile': { paramsTuple?: []; params?: {} }
    'profile_edit': { paramsTuple?: []; params?: {} }
    'profile_update': { paramsTuple?: []; params?: {} }
    'videos_create': { paramsTuple?: []; params?: {} }
    'videos.store': { paramsTuple?: []; params?: {} }
    'videos_destroy': { paramsTuple: [ParamValue]; params: {'publicId': ParamValue} }
    'subscriptions': { paramsTuple?: []; params?: {} }
    'subscribe': { paramsTuple: [ParamValue]; params: {'username': ParamValue} }
    'unsubscribe': { paramsTuple: [ParamValue]; params: {'username': ParamValue} }
    'comments_store': { paramsTuple: [ParamValue]; params: {'publicId': ParamValue} }
    'comments_destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin_users': { paramsTuple?: []; params?: {} }
    'admin_videos': { paramsTuple?: []; params?: {} }
    'admin_videos_destroy': { paramsTuple: [ParamValue]; params: {'publicId': ParamValue} }
    'video_show': { paramsTuple: [ParamValue]; params: {'publicId': ParamValue} }
    'channel': { paramsTuple: [ParamValue]; params: {'username': ParamValue} }
  }
  GET: {
    'home': { paramsTuple?: []; params?: {} }
    'new_account.create': { paramsTuple?: []; params?: {} }
    'session.create': { paramsTuple?: []; params?: {} }
    'profile': { paramsTuple?: []; params?: {} }
    'profile_edit': { paramsTuple?: []; params?: {} }
    'videos_create': { paramsTuple?: []; params?: {} }
    'subscriptions': { paramsTuple?: []; params?: {} }
    'admin_users': { paramsTuple?: []; params?: {} }
    'admin_videos': { paramsTuple?: []; params?: {} }
    'video_show': { paramsTuple: [ParamValue]; params: {'publicId': ParamValue} }
    'channel': { paramsTuple: [ParamValue]; params: {'username': ParamValue} }
  }
  HEAD: {
    'home': { paramsTuple?: []; params?: {} }
    'new_account.create': { paramsTuple?: []; params?: {} }
    'session.create': { paramsTuple?: []; params?: {} }
    'profile': { paramsTuple?: []; params?: {} }
    'profile_edit': { paramsTuple?: []; params?: {} }
    'videos_create': { paramsTuple?: []; params?: {} }
    'subscriptions': { paramsTuple?: []; params?: {} }
    'admin_users': { paramsTuple?: []; params?: {} }
    'admin_videos': { paramsTuple?: []; params?: {} }
    'video_show': { paramsTuple: [ParamValue]; params: {'publicId': ParamValue} }
    'channel': { paramsTuple: [ParamValue]; params: {'username': ParamValue} }
  }
  POST: {
    'new_account.store': { paramsTuple?: []; params?: {} }
    'session.store': { paramsTuple?: []; params?: {} }
    'session.destroy': { paramsTuple?: []; params?: {} }
    'videos.store': { paramsTuple?: []; params?: {} }
    'subscribe': { paramsTuple: [ParamValue]; params: {'username': ParamValue} }
    'comments_store': { paramsTuple: [ParamValue]; params: {'publicId': ParamValue} }
  }
  PUT: {
    'profile_update': { paramsTuple?: []; params?: {} }
  }
  DELETE: {
    'videos_destroy': { paramsTuple: [ParamValue]; params: {'publicId': ParamValue} }
    'unsubscribe': { paramsTuple: [ParamValue]; params: {'username': ParamValue} }
    'comments_destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'admin_videos_destroy': { paramsTuple: [ParamValue]; params: {'publicId': ParamValue} }
  }
}
declare module '@adonisjs/core/types/http' {
  export interface RoutesList extends ScannedRoutes {}
}