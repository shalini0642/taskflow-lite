import axios from './axios';

export const getProjects = async () => {
    const response = await axios.get('/api/projects');
    return response.data;
};

export const createProject = async (projectData) => {
    const response = await axios.post('/api/projects', projectData);
    return response.data;
};

export const getProjectById = async (projectId) => {
    const response = await axios.get(`/api/projects/${projectId}`);
    return response.data;
};

export const deleteProject = async (projectId) => {
    const response = await axios.delete(`/api/projects/${projectId}`);
    return response.data;
};