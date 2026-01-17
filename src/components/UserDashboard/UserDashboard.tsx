import React from 'react';
import { CurrentUser } from '../../types';
import './UserDashboard.css';

export interface UserDashboardProps {
  currentUser?: CurrentUser | null;
}

const UserDashboard: React.FC<UserDashboardProps> = ({ currentUser }) => {
  return (
    <div className="user-dashboard">
      <h2 className="user-dashboard__title">Личный кабинет</h2>
      {currentUser ? (
        <div className="user-dashboard__content">
          <div className="user-dashboard__welcome">
            <p>Добро пожаловать, <strong>{currentUser.username}</strong>!</p>
            <p>Ваш email: {currentUser.email}</p>
          </div>
          <div className="user-dashboard__stats">
            <div className="stat-card">
              <h4>Активность</h4>
              <p>Последний вход: сегодня</p>
            </div>
            <div className="stat-card">
              <h4>Статус</h4>
              <p>Роли: {currentUser.roles.join(', ')}</p>
            </div>
          </div>
        </div>
      ) : (
        <p className="user-dashboard__unauthorized">Пользователь не авторизован</p>
      )}
    </div>
  );
};

export default UserDashboard;