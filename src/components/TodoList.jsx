/**
 * Компонент TodoList
 * Контейнер для отображения списка задач
 * 
 * Props:
 * - todos: массив задач для отображения
 * - onToggle: callback для переключения статуса задачи
 * - onDelete: callback для удаления задачи
 * - onUpdate: callback для обновления задачи
 */

import React from 'react';
import TodoItem from './TodoItem';
import { ListTodo } from 'lucide-react';

const TodoList = ({ todos, onToggle, onDelete, onUpdate }) => {
  // Если задач нет, показываем сообщение
  if (todos.length === 0) {
    return (
      <div className="empty-state">
        <ListTodo size={64} />
        <h3>No tasks found</h3>
        <p>Add your first task to get started!</p>
      </div>
    );
  }

  return (
    <div className="todo-list">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
          onUpdate={onUpdate}
        />
      ))}
    </div>
  );
};

export default TodoList;