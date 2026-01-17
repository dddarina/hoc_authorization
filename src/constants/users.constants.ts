import { CurrentUser, ROLES } from '../types';

export type UserKey = 'admin' | 'editor' | 'user' | 'guest';

export const USERS: Record<UserKey, CurrentUser> = {
  admin: {
    id: '1',
    username: 'Администратор',
    email: 'admin@example.com',
    roles: [ROLES.ADMIN, ROLES.EDITOR, ROLES.USER],
  },
  editor: {
    id: '2',
    username: 'Редактор',
    email: 'editor@example.com',
    roles: [ROLES.EDITOR, ROLES.USER],
  },
  user: {
    id: '3',
    username: 'Пользователь',
    email: 'user@example.com',
    roles: [ROLES.USER],
  },
  guest: {
    id: '4',
    username: 'Гость',
    email: 'guest@example.com',
    roles: [ROLES.GUEST],
  },
};

export const INITIAL_USER_KEY: UserKey = 'admin';