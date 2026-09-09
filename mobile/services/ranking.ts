import { api } from './api';

export const rankingService = {
  getLeaderboard: async (mes?: string) => {
    const params = new URLSearchParams();
    if (mes) params.append('mes', mes);
    const response = await api.get(`/ranking/leaderboard?${params.toString()}`);
    return response.data;
  },
  getMyRanking: async () => {
    const response = await api.get('/ranking/me');
    return response.data;
  },
  getHistoricoElos: async () => {
    const response = await api.get('/ranking/historico-elos');
    return response.data;
  },
  getElos: async () => {
    const response = await api.get('/ranking/elos');
    return response.data;
  },
};

export const ranking = rankingService;
export default rankingService;
