import React from 'react';
import './AccessDenied.css';

export interface AccessDeniedProps {
  message?: string;
  requiredRoles?: string[];
  userRoles?: string[];
  showDetails?: boolean;
}

const AccessDenied: React.FC<AccessDeniedProps> = ({
  message = 'У вас нет прав для просмотра этого раздела.',
  requiredRoles = [],
  userRoles = [],
  showDetails = false,
}) => {
  return (
    <div className="access-denied">
      <div className="access-denied__icon">🔒</div>
      <h2 className="access-denied__title">Доступ запрещен</h2>
      <p className="access-denied__message">{message}</p>
      
      {showDetails && (
        <div className="access-denied__details">
          {requiredRoles.length > 0 && (
            <div className="access-denied__role-info">
              <p><strong>Требуемые роли:</strong> {requiredRoles.join(', ')}</p>
            </div>
          )}
          
          {userRoles.length > 0 && (
            <div className="access-denied__role-info">
              <p><strong>Ваши роли:</strong> {userRoles.join(', ')}</p>
            </div>
          )}
          
          {userRoles.length === 0 && (
            <p className="access-denied__hint">
              Вы не авторизованы. Пожалуйста, войдите в систему.
            </p>
          )}
        </div>
      )}
    </div>
  );
};

AccessDenied.displayName = 'AccessDenied';

export default AccessDenied;