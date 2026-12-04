import type { Usuario } from './Types/Usuario';

export function nombreCompleto(usuario: Usuario) {
  return [usuario.nombre, usuario.apellido1, usuario.apellido2].filter(Boolean).join(' ');
}

export function iniciales(usuario: Usuario) {
  return `${usuario.nombre[0]}${usuario.apellido1[0] || ''}`.toUpperCase();
}

export function formatearFecha(valor: string | Date) {
  return new Intl.DateTimeFormat('es-CR', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'America/Costa_Rica',
  }).format(new Date(valor));
}

export function mensajeError(error: unknown) {
  return error instanceof Error ? error.message : 'Ocurrió un error inesperado.';
}
