import axios from 'axios';
import { getToken } from './axios'; // Assuming you have a function to get the token

const API_URL = '/api/tasks';

const taskApi = {
    getProjectTasks: async (projectId) => {
        const response = await axios.get(`${API_URL}/project/${projectId}`, {
            headers: {
                Authorization: `Bearer ${getToken()}`,
            },
        });
        return response.data;
    },

    createTask: async (taskData) => {
        const response = await axios.post(API_URL, taskData, {
            headers: {
                Authorization: `Bearer ${getToken()}`,
            },
        });
        return response.data;
    },

    updateTask: async (taskId, taskData) => {
        const response = await axios.put(`${API_URL}/${taskId}`, taskData, {
            headers: {
                Authorization: `Bearer ${getToken()}`,
            },
        });
        return response.data;
    },

    deleteTask: async (taskId) => {
        const response = await axios.delete(`${API_URL}/${taskId}`, {
            headers: {
                Authorization: `Bearer ${getToken()}`,
            },
        });
        return response.data;
    },

    updateTaskStatus: async (taskId, status) => {
        const response = await axios.patch(`${API_URL}/${taskId}/status`, { status }, {
            headers: {
                Authorization: `Bearer ${getToken()}`,
            },
        });
        return response.data;
    },

    getMyTasks: async () => {
        const response = await axios.get(`${API_URL}/my`, {
            headers: {
                Authorization: `Bearer ${getToken()}`,
            },
        });
        return response.data;
    },
};

export default taskApi;