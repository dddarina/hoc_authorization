export interface CurrentUser {
  id: string;
  username: string;
  email: string;
  roles: string[];
}

export interface UserRoles {
  [key: string]: string;
}

export const ROLES = {
  ADMIN: 'admin',
  EDITOR: 'editor',
  USER: 'user',
  GUEST: 'guest',
} as const;

export type Role = typeof ROLES[keyof typeof ROLES];

export interface WithAuthorizationProps {
  currentUser?: CurrentUser | null;
}