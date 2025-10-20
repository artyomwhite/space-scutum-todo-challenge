/**
 * Утилита для работы с Local Storage
 * Управляет сохранением и загрузкой состояния TODO списка
 */

const STORAGE_KEY = 'space_scutum_todos';

/**
 * Сохранить задачи в Local Storage
 * @param {Array} todos - Массив задач для сохранения
 */
export const saveTodosToLocalStorage = (todos) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  } catch (error) {
    console.error('Error saving to localStorage:', error);
  }
};

/**
 * Загрузить задачи из Local Storage
 * @returns {Array|null} Массив задач или null, если данных нет
 */
export const loadTodosFromLocalStorage = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : null;
  } catch (error) {
    console.error('Error loading from localStorage:', error);
    return null;
  }
};

/**
 * Очистить все задачи из Local Storage
 */
export const clearLocalStorage = () => {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error('Error clearing localStorage:', error);
  }
};