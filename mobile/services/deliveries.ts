import { api } from './api';

export const deliveriesService = {
  getMyDeliveries: async () => {
    const response = await api.get('/deliveries/me');
    return response.data;
  },
  createDelivery: async (pointSlug: string, items: any[], appointmentId?: number, userNotes?: string) => {
    const response = await api.post('/deliveries', { pointSlug, items, appointmentId, userNotes });
    return response.data;
  },
  getOperatorPending: async () => {
    const response = await api.get('/deliveries/operator/pending');
    return response.data;
  },
  reviewDelivery: async (deliveryId: number, status: string, operatorNotes?: string) => {
    const response = await api.patch(`/deliveries/${deliveryId}/review`, { status, operatorNotes });
    return response.data;
  },
};

export const deliveries = deliveriesService;
export default deliveriesService;
