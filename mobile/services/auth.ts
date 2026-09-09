import { api } from './api';

export const authService = {
  login: async (email: string, senha: string) => {
    const response = await api.post('/auth/login', { email, senha });
    return response.data;
  },
  register: async (data: any) => {
    const response = await api.post('/auth/register', data);
    return response.data;
  },
  refreshToken: async (refresh_token: string) => {
    const response = await api.post('/auth/refresh', { refresh_token });
    return response.data;
  },
  logout: async (refresh_token: string) => {
    const response = await api.post('/auth/logout', { refresh_token });
    return response.data;
  },
};

export const auth = authService;
export default authService;
