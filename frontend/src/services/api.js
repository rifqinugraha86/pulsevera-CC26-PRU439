import axios from 'axios';

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3001',
    timeout: 30000,
});

export const predictRisk = async (data) => {
    try {
        const response = await api.post('/api/predict', data);
        return response.data;
    } catch (error) {
        console.error(error);
        throw error;
    }
};

export const checkHealth = async () => {
    const { data } = await api.get('/api/health');
    return data;
};
