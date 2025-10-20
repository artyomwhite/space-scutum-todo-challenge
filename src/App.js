/**
 * Главный компонент приложения App
 * Управляет состоянием всего TODO приложения
 * 
 * Функционал:
 * - Загрузка данных из API при первом запуске
 * - Синхронизация с Local Storage
 * - Управление CRUD операциями
 * - Пагинация списка задач
 * - Подсчет статистики
 */

import React, { useState, useEffect } from 'react';
import TodoList from './components/TodoList';
import TodoForm from './components/TodoForm';
import Pagination from './components/Pagination';
import { fetchTodos, createTodo, updateTodo, deleteTodo } from './services/api';
import { saveTodosToLocalStorage, loadTodosFromLocalStorage, clearLocalStorage } from './utils/localStorage';
import { ListChecks, CheckCircle2, Circle, RefreshCw, Trash2 } from 'lucide-react';
import './styles/App.css';

function App() {
  // ==================== STATE MANAGEMENT ====================
  const [todos, setTodos] = useState([]); // Все задачи
  const [loading, setLoading] = useState(true); // Состояние загрузки
  const [currentPage, setCurrentPage] = useState(1); // Текущая страница
  const ITEMS_PER_PAGE = 10; // Количество элементов на странице

  // ==================== ЗАГРУЗКА ДАННЫХ ПРИ МОНТИРОВАНИИ ====================
  useEffect(() => {
    loadInitialData();
  }, []);

  // ==================== СИНХРОНИЗАЦИЯ С LOCAL STORAGE ====================
  useEffect(() => {
    if (todos.length > 0) {
      saveTodosToLocalStorage(todos);
    }
  }, [todos]);

  /**
   * Загрузка начальных данных
   * Приоритет: Local Storage -> API
   */
  const loadInitialData = async () => {
    setLoading(true);
    try {
      // Пытаемся загрузить из Local Storage
      const storedTodos = loadTodosFromLocalStorage();
      
      if (storedTodos && storedTodos.length > 0) {
        setTodos(storedTodos);
      } else {
        // Если данных нет, загружаем из API
        const apiTodos = await fetchTodos();
        setTodos(apiTodos);
      }
    } catch (error) {
      console.error('Failed to load todos:', error);
      alert('Failed to load tasks. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // ==================== CRUD ОПЕРАЦИИ ====================

  /**
   * Добавление новой задачи
   */
  const handleAddTodo = async (title) => {
    try {
      const newTodo = {
        title,
        completed: false,
        userId: 1,
      };

      // Отправляем на API (симуляция)
      const createdTodo = await createTodo(newTodo);
      
      // Добавляем уникальный ID для локальных задач
      const todoWithId = {
        ...createdTodo,
        id: todos.length > 0 ? Math.max(...todos.map(t => t.id)) + 1 : 1,
      };

      setTodos([todoWithId, ...todos]); // Добавляем в начало списка
      setCurrentPage(1); // Переходим на первую страницу
    } catch (error) {
      throw error;
    }
  };

  /**
   * Переключение статуса выполнения задачи
   */
  const handleToggleTodo = async (id) => {
    try {
      const todoToUpdate = todos.find(t => t.id === id);
      const updatedTodo = { ...todoToUpdate, completed: !todoToUpdate.completed };
      
      // Обновляем на API (симуляция)
      await updateTodo(id, updatedTodo);
      
      // Обновляем локальное состояние
      setTodos(todos.map(todo => 
        todo.id === id ? updatedTodo : todo
      ));
    } catch (error) {
      console.error('Failed to toggle todo:', error);
    }
  };

  /**
   * Удаление задачи
   */
  const handleDeleteTodo = async (id) => {
    if (!window.confirm('Are you sure you want to delete this task?')) {
      return;
    }

    try {
      // Удаляем через API (симуляция)
      await deleteTodo(id);
      
      // Обновляем локальное состояние
      const newTodos = todos.filter(todo => todo.id !== id);
      setTodos(newTodos);

      // Корректируем страницу, если она стала пустой
      const totalPages = Math.ceil(newTodos.length / ITEMS_PER_PAGE);
      if (currentPage > totalPages && totalPages > 0) {
        setCurrentPage(totalPages);
      }
    } catch (error) {
      console.error('Failed to delete todo:', error);
      alert('Failed to delete task. Please try again.');
    }
  };

  /**
   * Обновление текста задачи
   */
  const handleUpdateTodo = async (id, newTitle) => {
    try {
      const todoToUpdate = todos.find(t => t.id === id);
      const updatedTodo = { ...todoToUpdate, title: newTitle };
      
      // Обновляем на API (симуляция)
      await updateTodo(id, updatedTodo);
      
      // Обновляем локальное состояние
      setTodos(todos.map(todo => 
        todo.id === id ? updatedTodo : todo
      ));
    } catch (error) {
      console.error('Failed to update todo:', error);
      alert('Failed to update task. Please try again.');
    }
  };

  // ==================== ДОПОЛНИТЕЛЬНЫЕ ФУНКЦИИ ====================

  /**
   * Обновление данных из API
   */
  const handleRefresh = async () => {
    if (!window.confirm('This will reload all tasks from the server. Any local changes will be lost. Continue?')) {
      return;
    }

    setLoading(true);
    try {
      const apiTodos = await fetchTodos();
      setTodos(apiTodos);
      setCurrentPage(1);
      clearLocalStorage();
    } catch (error) {
      console.error('Failed to refresh todos:', error);
      alert('Failed to refresh tasks. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  /**
   * Очистка всех задач
   */
  const handleClearAll = () => {
    if (!window.confirm('Are you sure you want to delete all tasks? This action cannot be undone.')) {
      return;
    }

    setTodos([]);
    setCurrentPage(1);
    clearLocalStorage();
  };

  // ==================== ПАГИНАЦИЯ ====================
  const indexOfLastTodo = currentPage * ITEMS_PER_PAGE;
  const indexOfFirstTodo = indexOfLastTodo - ITEMS_PER_PAGE;
  const currentTodos = todos.slice(indexOfFirstTodo, indexOfLastTodo);
  const totalPages = Math.ceil(todos.length / ITEMS_PER_PAGE);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    // Прокручиваем к началу списка при смене страницы
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // ==================== СТАТИСТИКА ====================
  const completedCount = todos.filter(todo => todo.completed).length;
  const activeCount = todos.length - completedCount;

  // ==================== РЕНДЕРИНГ ====================
  return (
    <div className="app-container">
      {/* ЗАГОЛОВОК */}
      <header className="app-header">
        <h1>
          <ListChecks size={40} />
          Space Scutum TODO Manager
        </h1>
        <p>Organize your tasks efficiently with advanced features</p>
      </header>

      {/* ПАНЕЛЬ УПРАВЛЕНИЯ И СТАТИСТИКА */}
      <div className="app-controls">
        <div className="stats">
          <div className="stat-item">
            <ListChecks size={20} />
            <span><strong>Total:</strong> {todos.length}</span>
          </div>
          <div className="stat-item">
            <Circle size={20} />
            <span><strong>Active:</strong> {activeCount}</span>
          </div>
          <div className="stat-item">
            <CheckCircle2 size={20} />
            <span><strong>Completed:</strong> {completedCount}</span>
          </div>
        </div>

        <div className="control-buttons">
          <button onClick={handleRefresh} className="refresh-btn" disabled={loading}>
            <RefreshCw size={18} />
            Refresh
          </button>
          <button onClick={handleClearAll} className="clear-btn" disabled={todos.length === 0}>
            <Trash2 size={18} />
            Clear All
          </button>
        </div>
      </div>

      {/* ФОРМА ДОБАВЛЕНИЯ ЗАДАЧИ */}
      <TodoForm onAddTodo={handleAddTodo} />

      {/* СПИСОК ЗАДАЧ */}
      {loading ? (
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Loading tasks...</p>
        </div>
      ) : (
        <>
          <TodoList
            todos={currentTodos}
            onToggle={handleToggleTodo}
            onDelete={handleDeleteTodo}
            onUpdate={handleUpdateTodo}
          />

          {/* ПАГИНАЦИЯ */}
          {totalPages > 1 && (
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />
          )}
        </>
      )}
    </div>
  );
}

export default App;