import { api } from './api';

export const coletaService = {
  getPontos: async (material?: string, city?: string) => {
    const params = new URLSearchParams();
    if (material) params.append('material', material);
    if (city) params.append('city', city);
    const qs = params.toString() ? `?${params.toString()}` : '';
    const response = await api.get(`/coleta/pontos${qs}`);
    return response.data;
  },
  getPonto: async (pontoId: number) => {
    const response = await api.get(`/coleta/pontos/${pontoId}`);
    return response.data;
  },
  criarAgendamento: async (data: { ponto_id: number; data_agendada: string; janela_inicio: string; janela_fim: string; observacoes?: string }) => {
    const response = await api.post('/coleta/agendamentos', data);
    return response.data;
  },
  getAgendamentos: async () => {
    const response = await api.get('/coleta/agendamentos');
    return response.data;
  },
  cancelarAgendamento: async (agendamentoId: number) => {
    const response = await api.delete(`/coleta/agendamentos/${agendamentoId}`);
    return response.data;
  },
};

export const coleta = coletaService;
export default coletaService;
