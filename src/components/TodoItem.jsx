/**
 * Компонент TodoItem
 * Отображает одну задачу с возможностью редактирования, удаления и переключения статуса
 * 
 * Props:
 * - todo: объект задачи с полями {id, title, completed, userId}
 * - onToggle: callback для переключения статуса выполнения
 * - onDelete: callback для удаления задачи
 * - onUpdate: callback для обновления задачи
 */

import React, { useState } from 'react';
import { Trash2, Edit2, Check, X } from 'lucide-react';

const TodoItem = ({ todo, onToggle, onDelete, onUpdate }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedTitle, setEditedTitle] = useState(todo.title);

  // Обработчик сохранения отредактированной задачи
  const handleSave = () => {
    if (!editedTitle.trim()) {
      alert('Task title cannot be empty');
      return;
    }
    onUpdate(todo.id, editedTitle.trim());
    setIsEditing(false);
  };

  // Обработчик отмены редактирования
  const handleCancel = () => {
    setEditedTitle(todo.title);
    setIsEditing(false);
  };

  return (
    <div className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <div className="todo-checkbox">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
          id={`todo-${todo.id}`}
        />
        <label htmlFor={`todo-${todo.id}`}></label>
      </div>

      {isEditing ? (
        // Режим редактирования
        <div className="todo-edit">
          <input
            type="text"
            value={editedTitle}
            onChange={(e) => setEditedTitle(e.target.value)}
            className="edit-input"
            autoFocus
            maxLength={200}
          />
          <div className="edit-actions">
            <button onClick={handleSave} className="save-btn" title="Save">
              <Check size={18} />
            </button>
            <button onClick={handleCancel} className="cancel-btn" title="Cancel">
              <X size={18} />
            </button>
          </div>
        </div>
      ) : (
        // Обычный режим отображения
        <>
          <div className="todo-content">
            <span className="todo-title">{todo.title}</span>
            <span className="todo-id">#{todo.id}</span>
          </div>
          <div className="todo-actions">
            <button 
              onClick={() => setIsEditing(true)} 
              className="edit-btn"
              title="Edit"
            >
              <Edit2 size={18} />
            </button>
            <button 
              onClick={() => onDelete(todo.id)} 
              className="delete-btn"
              title="Delete"
            >
              <Trash2 size={18} />
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default TodoItem;