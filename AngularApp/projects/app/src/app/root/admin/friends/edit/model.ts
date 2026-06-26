import Entity from '../../../friends/DtoItem';

export interface Model {
  id: string
  avatar: string
  backgroundEnabled: boolean,
  background: string
  websiteUrl: string
  websiteTitle: string
  summary: string
}

export const emptyEntity: Entity = {
  id: '',
  avatar: '',
  background: undefined,
  websiteUrl: '',
  websiteTitle: '',
  summary: ''
}

export const emptyModel: Model = {
  id: '',
  avatar: '',
  backgroundEnabled: false,
  background: '#000',
  websiteUrl: '',
  websiteTitle: '',
  summary: ''
}

export function toModel(friend: Entity): Model {
  return {
    id: friend.id,
    avatar: friend.avatar,
    backgroundEnabled: !!friend.background,
    background: friend.background || '#000',
    websiteUrl: friend.websiteUrl,
    websiteTitle: friend.websiteTitle,
    summary: friend.summary
  };
}

export function toEntity(model: Model): Entity {
  return {
    id: model.id,
    avatar: model.avatar,
    background: model.backgroundEnabled ? model.background : undefined,
    websiteUrl: model.websiteUrl,
    websiteTitle: model.websiteTitle,
    summary: model.summary
  }
}
