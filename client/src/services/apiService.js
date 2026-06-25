/**
 * Organized API Service Layer
 * Following taskcafe's service pattern
 */

import axiosInstance from '../api/axios';
import { parseApiError } from '../utils/errorHandler';

/**
 * Base API service class
 */
class BaseApiService {
  constructor(baseURL = '') {
    this.baseURL = baseURL;
  }

  async request(method, url, data = null, config = {}) {
    try {
      const response = await axiosInstance({
        method,
        url: `${this.baseURL}${url}`,
        data,
        ...config,
      });
      return response.data;
    } catch (error) {
      throw parseApiError(error);
    }
  }

  get(url, config) {
    return this.request('GET', url, null, config);
  }

  post(url, data, config) {
    return this.request('POST', url, data, config);
  }

  put(url, data, config) {
    return this.request('PUT', url, data, config);
  }

  patch(url, data, config) {
    return this.request('PATCH', url, data, config);
  }

  delete(url, config) {
    return this.request('DELETE', url, null, config);
  }
}

/**
 * Authentication API Service
 */
class AuthApiService extends BaseApiService {
  constructor() {
    super('/auth');
  }

  async register(userData) {
    const response = await this.post('/register', userData);
    if (response.data?.token) {
      localStorage.setItem('token', response.data.token);
    }
    return response.data;
  }

  async login(credentials) {
    const response = await this.post('/login', credentials);
    if (response.data?.token) {
      localStorage.setItem('token', response.data.token);
    }
    return response.data;
  }

  async getMe() {
    const response = await this.get('/me');
    return response.data;
  }

  logout() {
    localStorage.removeItem('token');
  }
}

/**
 * Projects API Service
 */
class ProjectApiService extends BaseApiService {
  constructor() {
    super('/projects');
  }

  async getAll(options = {}) {
    const response = await this.get('', { params: options });
    return response.data || response;
  }

  async getById(projectId) {
    const response = await this.get(`/${projectId}`);
    return response.data || response;
  }

  async create(projectData) {
    const response = await this.post('', projectData);
    return response.data || response;
  }

  async update(projectId, projectData) {
    const response = await this.put(`/${projectId}`, projectData);
    return response.data || response;
  }

  async delete(projectId) {
    await this.delete(`/${projectId}`);
  }
}

/**
 * Tasks API Service
 */
class TaskApiService extends BaseApiService {
  constructor() {
    super('/tasks');
  }

  async getProjectTasks(projectId, options = {}) {
    const response = await this.get(`/project/${projectId}`, { params: options });
    return response.data || response;
  }

  async getMyTasks(options = {}) {
    const response = await this.get('/my', { params: options });
    return response.data || response;
  }

  async getById(taskId) {
    const response = await this.get(`/${taskId}`);
    return response.data || response;
  }

  async create(taskData) {
    const response = await this.post('', taskData);
    return response.data || response;
  }

  async update(taskId, taskData) {
    const response = await this.put(`/${taskId}`, taskData);
    return response.data || response;
  }

  async updateStatus(taskId, status) {
    const response = await this.patch(`/${taskId}/status`, { status });
    return response.data || response;
  }

  async delete(taskId) {
    await this.delete(`/${taskId}`);
  }
}

/**
 * Export service instances (singleton pattern)
 */
export const authService = new AuthApiService();
export const projectService = new ProjectApiService();
export const taskService = new TaskApiService();

// Also export classes for testing/extending
export {
  AuthApiService,
  ProjectApiService,
  TaskApiService,
  BaseApiService,
};
