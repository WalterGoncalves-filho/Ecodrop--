import { api } from './api';

export const notificationsService = {
  registerPushToken: async (expoToken: string, deviceType = 'android') => {
    const response = await api.post('/notifications/push-token', { expo_token: expoToken, device_type: deviceType });
    return response.data;
  },
  getNotifications: async (skip = 0, limit = 50) => {
    const response = await api.get(`/notifications?skip=${skip}&limit=${limit}`);
    return response.data;
  },
  markAsRead: async (notificationId: number) => {
    const response = await api.patch(`/notifications/${notificationId}/lida`);
    return response.data;
  },
  markAllAsRead: async () => {
    const response = await api.patch('/notifications/ler-todas');
    return response.data;
  },
};

export const notifications = notificationsService;
export default notificationsService;
