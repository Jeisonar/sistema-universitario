import { http } from '../../../Shared/http';
import type { Usuario } from '../../../Shared/Types/Usuario';

export interface Credenciales {
  correo: string;
  contrasena: string;
}

export const AuthAPI = {
  consultarSesion() {
    return http<Usuario>('/auth/sesion');
  },

  iniciarSesion(credenciales: Credenciales) {
    return http<Usuario>('/auth/iniciar-sesion', {
      method: 'POST',
      body: JSON.stringify(credenciales),
    });
  },

  cerrarSesion() {
    return http<{ mensaje: string }>('/auth/cerrar-sesion', { method: 'POST' });
  },
};
