import { useCallback, useEffect, useState } from 'react';
import { DashboardAPI } from '../Services/DashboardAPI';
import type { ResumenDashboard } from '../Models/Dashboard';
import { mensajeError } from '../../../Shared/formato';

export function useDashboard() {
  const [resumen, setResumen] = useState<ResumenDashboard | null>(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');

  const recargar = useCallback(async () => {
    setCargando(true);
    setError('');
    try {
      setResumen(await DashboardAPI.obtenerResumen());
    } catch (fallo) {
      setError(mensajeError(fallo));
    } finally {
      setCargando(false);
    }
  }, []);

  useEffect(() => {
    void recargar();
  }, [recargar]);
  return { resumen, cargando, error, recargar };
}
