import React, { useMemo } from 'react';
import { ROLES } from './types';
import { withAuthorization } from './hoc/withAuthorization';
import AdminPanel from './components/AdminPanel/AdminPanel';
import EditorPanel from './components/EditorPanel/EditorPanel';
import UserDashboard from './components/UserDashboard/UserDashboard';
import { useUserManagement } from './hooks/useUserManagement';
import { USERS } from './constants/users.constants';
import './App.css';

const AdminPanelWithAuth = withAuthorization(AdminPanel, [ROLES.ADMIN], {
  showDetails: true,
});

const EditorPanelWithAuth = withAuthorization(EditorPanel, [ROLES.EDITOR, ROLES.ADMIN]);

const UserDashboardWithAuth = withAuthorization(
  UserDashboard, 
  [ROLES.USER, ROLES.EDITOR, ROLES.ADMIN],
  { showDetails: false }
);

const SuperAdminPanelWithAuth = withAuthorization(
  AdminPanel,
  [ROLES.ADMIN, ROLES.EDITOR],
  { requiredAllRoles: true }
);

interface ComponentCardProps {
  title: string;
  description: string;
  Component: React.ComponentType<any>;
  currentUser: any;
}

const ComponentCard: React.FC<ComponentCardProps> = ({
  title,
  description,
  Component,
  currentUser,
}) => {
  return (
    <div className="component-card">
      <h3>{title}</h3>
      <p className="component-requirements">{description}</p>
      <div className="component-content">
        <Component currentUser={currentUser} />
      </div>
    </div>
  );
};

const App: React.FC = () => {
  const {
    currentUser,
    selectedUserKey,
    handleUserChange,
    logout,
    loginAs,
    userKeys,
  } = useUserManagement();

  const protectedComponents = useMemo(() => ({
    AdminPanelWithAuth,
    EditorPanelWithAuth,
    UserDashboardWithAuth,
    SuperAdminPanelWithAuth,
  }), []);

  const componentCards = useMemo(() => [
    {
      title: '1. Панель администратора',
      description: `Требуемая роль: ${ROLES.ADMIN}`,
      Component: protectedComponents.AdminPanelWithAuth,
    },
    {
      title: '2. Панель редактора',
      description: `Требуемые роли: ${ROLES.EDITOR} или ${ROLES.ADMIN}`,
      Component: protectedComponents.EditorPanelWithAuth,
    },
    {
      title: '3. Личный кабинет',
      description: `Требуемые роли: ${ROLES.USER}, ${ROLES.EDITOR} или ${ROLES.ADMIN}`,
      Component: protectedComponents.UserDashboardWithAuth,
    },
    {
      title: '4. Супер-админ панель',
      description: `Требуются все роли: ${ROLES.ADMIN} И ${ROLES.EDITOR}`,
      Component: protectedComponents.SuperAdminPanelWithAuth,
    },
  ], [protectedComponents]);

  return (
    <div className="app">
      <header className="app-header">
        <h1>HOC withAuthorization</h1>
      </header>

      <main className="app-main">
        <section className="user-controls">
          <h2>Текущий пользователь</h2>
          
          {currentUser ? (
            <div className="user-info">
              <div className="user-info__details">
                <p><strong>Имя:</strong> {currentUser.username}</p>
                <p><strong>Email:</strong> {currentUser.email}</p>
                <p><strong>Роли:</strong> {currentUser.roles.join(', ')}</p>
              </div>
              
              <div className="user-actions">
                <button onClick={logout} className="btn btn-logout">
                  Выйти
                </button>
              </div>
            </div>
          ) : (
            <div className="user-info">
              <p className="not-logged-in">Пользователь не авторизован</p>
              <div className="login-options">
                <button onClick={() => loginAs('admin')} className="btn btn-admin">
                  Войти как Админ
                </button>
                <button onClick={() => loginAs('editor')} className="btn btn-editor">
                  Войти как Редактор
                </button>
                <button onClick={() => loginAs('user')} className="btn btn-user">
                  Войти как Пользователь
                </button>
                <button onClick={() => loginAs('guest')} className="btn btn-guest">
                  Войти как Гость
                </button>
              </div>
            </div>
          )}
          
          <div className="user-switcher">
            <p>Быстрый переключатель:</p>
            <div className="user-switcher__buttons">
              {userKeys.map(userKey => {
                const user = USERS[userKey];
                const isCurrentUser = currentUser?.id === user.id;
                
                return (
                  <button
                    key={userKey}
                    onClick={() => handleUserChange(userKey)}
                    className={`btn ${selectedUserKey === userKey ? 'btn-active' : ''}`}
                    disabled={isCurrentUser}
                    title={isCurrentUser ? 'Текущий пользователь' : `Переключиться на ${user.username}`}
                    aria-label={isCurrentUser ? 'Текущий пользователь' : `Переключиться на ${user.username}`}
                  >
                    {user.username}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        <section className="protected-components">
          <h2>Защищенные компоненты</h2>
          
          <div className="components-grid">
            {componentCards.map((card) => (
              <ComponentCard
                key={card.title}
                title={card.title}
                description={card.description}
                Component={card.Component}
                currentUser={currentUser}
              />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};

export default App;