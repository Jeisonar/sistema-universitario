import { http } from '../../../Shared/http';
import type { ResumenDashboard } from '../Models/Dashboard';

export const DashboardAPI = {
  obtenerResumen() {
    return http<ResumenDashboard>('/dashboard');
  },
};
