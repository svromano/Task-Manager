/**
 * API SERVICE FILE
 * This file handles all communication with our Spring Boot backend
 *
 * WHAT IS AXIOS?
 * Axios is a library that makes HTTP requests easier.
 * Instead of writing fetch() with lots of .then() chains,
 * we can use async/await for cleaner code.
 */

import axios from 'axios';

// Base URL - where our Spring Boot server is running
const API_URL = 'http://localhost:8080/api/tasks';

/**
 * CREATE AXIOS INSTANCE
 * This sets up default configuration for all requests
 */
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * API FUNCTIONS
 * Each function corresponds to an endpoint in our TaskController
 */

// GET /api/tasks - Fetch all tasks
export const getAllTasks = async () => {
  try {
    const response = await api.get('/');
    return response.data; // Returns array of tasks
  } catch (error) {
    console.error('Error fetching tasks:', error);
    throw error;
  }
};

// GET /api/tasks/{id} - Fetch single task by ID
export const getTaskById = async (id) => {
  try {
    const response = await api.get(`/${id}`);
    return response.data;
  } catch (error) {
    console.error(`Error fetching task ${id}:`, error);
    throw error;
  }
};

// POST /api/tasks - Create new task
export const createTask = async (taskData) => {
  try {
    const response = await api.post('/', taskData);
    return response.data;
  } catch (error) {
    console.error('Error creating task:', error);
    throw error;
  }
};

// PUT /api/tasks/{id} - Update entire task
export const updateTask = async (id, taskData) => {
  try {
    const response = await api.put(`/${id}`, taskData);
    return response.data;
  } catch (error) {
    console.error(`Error updating task ${id}:`, error);
    throw error;
  }
};

// PATCH /api/tasks/{id}/toggle - Toggle completion status
export const toggleTaskCompletion = async (id) => {
  try {
    const response = await api.patch(`/${id}/toggle`);
    return response.data;
  } catch (error) {
    console.error(`Error toggling task ${id}:`, error);
    throw error;
  }
};

// DELETE /api/tasks/{id} - Delete task
export const deleteTask = async (id) => {
  try {
    await api.delete(`/${id}`);
  } catch (error) {
    console.error(`Error deleting task ${id}:`, error);
    throw error;
  }
};

// GET /api/tasks/filter?completed=true/false - Filter by status
export const getTasksByStatus = async (completed) => {
  try {
    const response = await api.get('/filter', {
      params: { completed }
    });
    return response.data;
  } catch (error) {
    console.error('Error filtering tasks:', error);
    throw error;
  }
};

/**
 * HOW TO USE THIS FILE:
 *
 * In your React components, import these functions:
 * import { getAllTasks, createTask, deleteTask } from './api';
 *
 * Then use them in your async functions:
 * const tasks = await getAllTasks();
 * const newTask = await createTask({ title: 'New Task', description: 'Do something' });
 */