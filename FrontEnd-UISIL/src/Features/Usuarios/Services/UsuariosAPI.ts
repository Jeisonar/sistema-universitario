import { http } from '../../../Shared/http';
import type { Usuario, DatosUsuario } from '../../../Shared/Types/Usuario';

export const UsuariosAPI = {
  listar() {
    return http<Usuario[]>('/usuarios');
  },

  crear(datos: DatosUsuario) {
    return http<Usuario>('/usuarios', { method: 'POST', body: JSON.stringify(datos) });
  },

  actualizar(id: number, datos: DatosUsuario) {
    return http<Usuario>(`/usuarios/${id}`, {
      method: 'PUT',
      body: JSON.stringify(datos),
    });
  },

  eliminar(id: number) {
    return http<{ mensaje: string }>(`/usuarios/${id}`, { method: 'DELETE' });
  },
};
