import { create } from 'zustand';
import { vouchersService } from '../services/vouchers';
import { usersService } from '../services/users';
import { missionsService } from '../services/missions';
import { notificationsService } from '../services/notifications';

interface UserStoreState {
  saldo: number;
  nivel: number;
  xp_total: number;
  stats: any | null;
  missions: any[];
  notifications: any[];
  fetchSaldo: () => Promise<void>;
  fetchStats: () => Promise<void>;
  fetchMissions: () => Promise<void>;
  fetchNotifications: () => Promise<void>;
}

export const useUserStore = create<UserStoreState>((set) => ({
  saldo: 0,
  nivel: 1,
  xp_total: 0,
  stats: null,
  missions: [],
  notifications: [],

  fetchSaldo: async () => {
    try {
      const data = await vouchersService.getSaldo();
      set({ saldo: data.saldo_atual, nivel: data.nivel, xp_total: data.xp_total });
    } catch (error) {
      console.error('Error fetching saldo:', error);
    }
  },

  fetchStats: async () => {
    try {
      const stats = await usersService.getMyStats();
      set({ stats });
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  },

  fetchMissions: async () => {
    try {
      const missions = await missionsService.getMinhasMissoes();
      set({ missions });
    } catch (error) {
      console.error('Error fetching missions:', error);
    }
  },

  fetchNotifications: async () => {
    try {
      const notifications = await notificationsService.getNotifications();
      set({ notifications });
    } catch (error) {
      console.error('Error fetching notifications:', error);
    }
  },
}));
