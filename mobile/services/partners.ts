import { api } from './api';

export const partnersService = {
  getParceiros: async (categoria?: string) => {
    const params = new URLSearchParams();
    if (categoria) params.append('categoria', categoria);
    const qs = params.toString() ? `?${params.toString()}` : '';
    const response = await api.get(`/parceiros${qs}`);
    return response.data;
  },
  getParceiro: async (parceiroId: number) => {
    const response = await api.get(`/parceiros/${parceiroId}`);
    return response.data;
  },
};

export const partners = partnersService;
export default partnersService;
