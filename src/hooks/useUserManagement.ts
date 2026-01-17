import { useState, useCallback, useMemo } from 'react';
import { CurrentUser } from '../types';
import { UserKey, USERS, INITIAL_USER_KEY } from '../constants/users.constants';

interface UseUserManagementReturn {
  currentUser: CurrentUser | null;
  selectedUserKey: UserKey;
  handleUserChange: (userKey: UserKey) => void;
  logout: () => void;
  loginAs: (userKey: UserKey) => void;
  userKeys: UserKey[];
}

export const useUserManagement = (): UseUserManagementReturn => {
  const [currentUser, setCurrentUser] = useState<CurrentUser | null>(USERS[INITIAL_USER_KEY]);
  const [selectedUserKey, setSelectedUserKey] = useState<UserKey>(INITIAL_USER_KEY);

  const handleUserChange = useCallback((userKey: UserKey) => {
    const user = USERS[userKey];
    if (user) {
      setSelectedUserKey(userKey);
      setCurrentUser(user);
    }
  }, []);

  const logout = useCallback(() => {
    setCurrentUser(null);
    setSelectedUserKey(INITIAL_USER_KEY);
  }, []);

  const loginAs = useCallback((userKey: UserKey) => {
    const user = USERS[userKey];
    if (user) {
      setCurrentUser(user);
      setSelectedUserKey(userKey);
    }
  }, []);

  const userKeys = useMemo(() => Object.keys(USERS) as UserKey[], []);

  return {
    currentUser,
    selectedUserKey,
    handleUserChange,
    logout,
    loginAs,
    userKeys,
  };
};