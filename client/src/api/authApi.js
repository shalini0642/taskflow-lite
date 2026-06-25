import axios from './axios';

export const registerUser = async (userData) => {
    const response = await axios.post('/api/auth/register', userData);
    return response.data;
};

export const loginUser = async (userData) => {
    const response = await axios.post('/api/auth/login', userData);
    return response.data;
};

export const getMe = async () => {
    const response = await axios.get('/api/auth/me');
    return response.data;
};