import { api } from './api';

export const usersService = {
  getMe: async () => {
    const response = await api.get('/users/me');
    return response.data;
  },
  updateMe: async (data: any) => {
    const response = await api.put('/users/me', data);
    return response.data;
  },
  getMyStats: async () => {
    const response = await api.get('/users/me/stats');
    return response.data;
  },
  updatePhoto: async (foto_url: string) => {
    const response = await api.patch('/users/me/foto', { foto_url });
    return response.data;
  },
  changePassword: async (data: { senhaAtual: string; novaSenha: string; confirmacaoNovaSenha: string }) => {
    const response = await api.patch('/users/me/password', data);
    return response.data;
  },
};

export const users = usersService;
export default usersService;
