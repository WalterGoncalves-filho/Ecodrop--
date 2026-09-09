import { api } from './api';

export const supportService = {
  getTickets: async () => {
    const response = await api.get('/support/tickets');
    return response.data;
  },
  getTicket: async (ticketId: number) => {
    const response = await api.get(`/support/tickets/${ticketId}`);
    return response.data;
  },
  createTicket: async (category: string, subject: string, priority: string, description: string) => {
    const response = await api.post('/support/tickets', { category, subject, priority, description });
    return response.data;
  },
  sendMessage: async (ticketId: number, message: string) => {
    const response = await api.post(`/support/tickets/${ticketId}/messages`, { message });
    return response.data;
  },
};

export const support = supportService;
export default supportService;
