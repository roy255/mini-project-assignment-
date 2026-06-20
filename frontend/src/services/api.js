import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:5000',
});

api.interceptors.request.use((config) => {
    const user = JSON.parse(localStorage.getItem('user'));
    if (user && user.accessToken) {
        config.headers.Authorization = `Bearer ${user.accessToken}`;
    }
    return config;
});

export const getTaskStats = () => api.get('/tasks/stats');
export const getTasks = (params) => api.get('/tasks', { params });
export const createTask = (task) => api.post('/tasks', task);
export const updateTaskStatus = (id, status) => api.put(`/tasks/${id}`, { status });
export const deleteTask = (id) => api.delete(`/tasks/${id}`);

export default api;
