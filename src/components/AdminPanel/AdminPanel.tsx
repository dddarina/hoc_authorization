import React from 'react';
import { CurrentUser } from '../../types';
import './AdminPanel.css';

export interface AdminPanelProps {
  currentUser?: CurrentUser | null;
}

const AdminPanel: React.FC<AdminPanelProps> = ({ currentUser }) => {
  return (
    <div className="admin-panel">
      <h2 className="admin-panel__title">Панель администратора</h2>
      {currentUser ? (
        <div className="admin-panel__content">
          <p>Добро пожаловать, <strong>{currentUser.username}</strong>!</p>
          <p className="admin-panel__email">Email: {currentUser.email}</p>
          <p className="admin-panel__roles">Роли: {currentUser.roles.join(', ')}</p>
        </div>
      ) : (
        <p className="admin-panel__unauthorized">Пользователь не авторизован</p>
      )}
    </div>
  );
};

export default AdminPanel;