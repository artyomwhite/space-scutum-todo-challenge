/**
 * Компонент TodoForm
 * Форма для добавления новых задач в список
 * 
 * Props:
 * - onAddTodo: callback функция для добавления новой задачи
 */

import React, { useState } from 'react';
import { PlusCircle } from 'lucide-react';

const TodoForm = ({ onAddTodo }) => {
  const [title, setTitle] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Валидация: проверяем, что поле не пустое
    if (!title.trim()) {
      alert('Please enter a task title');
      return;
    }

    setIsSubmitting(true);
    
    try {
      await onAddTodo(title.trim());
      setTitle(''); // Очищаем поле после успешного добавления
    } catch (error) {
      alert('Failed to add task. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter a new task..."
          className="todo-input"
          disabled={isSubmitting}
          maxLength={200}
        />
        <button 
          type="submit" 
          className="add-btn"
          disabled={isSubmitting || !title.trim()}
        >
          <PlusCircle size={20} />
          {isSubmitting ? 'Adding...' : 'Add Task'}
        </button>
      </div>
    </form>
  );
};

export default TodoForm;