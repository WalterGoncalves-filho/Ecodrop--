import { api } from './api';

export const vouchersService = {
  getSaldo: async () => {
    const response = await api.get('/vouchers/saldo');
    return response.data;
  },
  getHistorico: async (skip = 0, limit = 50) => {
    const response = await api.get(`/vouchers/historico?skip=${skip}&limit=${limit}`);
    return response.data;
  },
  usarVoucher: async (parceiro_id: number, beneficio_id: number, valor: number) => {
    const response = await api.post('/vouchers/usar', { parceiro_id, beneficio_id, valor });
    return response.data;
  },
};

export const vouchers = vouchersService;
export default vouchersService;
