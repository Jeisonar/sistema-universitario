import type { Usuario, Rol } from '../../../Shared/Types/Usuario';

export interface ResumenDashboard {
  total: number;
  activos: number;
  roles: { rol: Rol; cantidad: number }[];
  recientes: Usuario[];
  actividades: { idActividad: number; descripcion: string; fecha: string }[];
}

export interface ContextoDashboard {
  usuario: Usuario;
  actualizarUsuario: (usuario: Usuario) => void;
}
