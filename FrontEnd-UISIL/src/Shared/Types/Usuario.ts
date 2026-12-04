export type Rol = 'Administrador' | 'Docente' | 'Estudiante';
export type Estado = 'Activo' | 'Inactivo';

export interface Usuario {
  idUsuario: number;
  nombre: string;
  apellido1: string;
  apellido2: string;
  correo: string;
  telefono: string;
  fechaNac: string;
  genero: string;
  direccion: string;
  rol: Rol;
  estado: Estado;
  fechaRegistro: string;
}

export type DatosUsuario = Omit<Usuario, 'idUsuario' | 'fechaRegistro'> & {
  contrasena: string;
};

export const ROLES: Rol[] = ['Estudiante', 'Docente', 'Administrador'];
export const ESTADOS: Estado[] = ['Activo', 'Inactivo'];
