import axios from 'axios';
import { ApiResponse } from '@/types/user';

const apiClient = axios.create({
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error);
    return Promise.reject(error);
  }
);

export const authApi = {
  getRandomUser: async (): Promise<ApiResponse> => {
    const response = await apiClient.get<ApiResponse>(
      'https://randomuser.me/api/?results=1&nat=us'
    );
    return response.data;
  }
};
