import React from 'react';
import { CurrentUser } from '../../types';
import './EditorPanel.css';

export interface EditorPanelProps {
  currentUser?: CurrentUser | null;
}

const EditorPanel: React.FC<EditorPanelProps> = ({ currentUser }) => {
  return (
    <div className="editor-panel">
      <h2 className="editor-panel__title">Редактор контента</h2>
      {currentUser ? (
        <div className="editor-panel__content">
          <p>Приветствуем, <strong>{currentUser.username}</strong>!</p>
          <p>Вы имеете доступ к редактированию контента.</p>
          <div className="editor-panel__features">
            <h3>Доступные функции:</h3>
            <ul>
              <li>Редактирование статей</li>
              <li>Модерация комментариев</li>
              <li>Управление категориями</li>
            </ul>
          </div>
        </div>
      ) : (
        <p className="editor-panel__unauthorized">Пользователь не авторизован</p>
      )}
    </div>
  );
};

export default EditorPanel;