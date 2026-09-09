import { api } from './api';

export const missionsService = {
  getMissoes: async () => {
    const response = await api.get('/missoes');
    return response.data;
  },
  getMissoesAtivas: async () => {
    const response = await api.get('/missoes/ativas');
    return response.data;
  },
  getMinhasMissoes: async () => {
    const response = await api.get('/missoes/me');
    return response.data;
  },
};

export const missions = missionsService;
export default missionsService;
