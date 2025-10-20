/**
 * API Service для работы с JSONPlaceholder
 * Содержит методы для получения, создания, обновления и удаления задач
 */

import axios from 'axios';

// Базовый URL API JSONPlaceholder
const API_BASE_URL = 'https://jsonplaceholder.typicode.com';

/**
 * Получить список всех задач
 * @returns {Promise<Array>} Массив задач
 */
export const fetchTodos = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/todos`);
    return response.data;
  } catch (error) {
    console.error('Error fetching todos:', error);
    throw error;
  }
};

/**
 * Создать новую задачу
 * @param {Object} todo - Объект задачи
 * @returns {Promise<Object>} Созданная задача
 */
export const createTodo = async (todo) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/todos`, todo);
    return response.data;
  } catch (error) {
    console.error('Error creating todo:', error);
    throw error;
  }
};

/**
 * Обновить существующую задачу
 * @param {number} id - ID задачи
 * @param {Object} todo - Обновленные данные задачи
 * @returns {Promise<Object>} Обновленная задача
 */
export const updateTodo = async (id, todo) => {
  try {
    const response = await axios.put(`${API_BASE_URL}/todos/${id}`, todo);
    return response.data;
  } catch (error) {
    console.error('Error updating todo:', error);
    throw error;
  }
};

/**
 * Удалить задачу
 * @param {number} id - ID задачи для удаления
 * @returns {Promise<void>}
 */
export const deleteTodo = async (id) => {
  try {
    await axios.delete(`${API_BASE_URL}/todos/${id}`);
  } catch (error) {
    console.error('Error deleting todo:', error);
    throw error;
  }
};