import { HttpError } from '../../Shared/HttpError.js';
import { crearHashContrasena } from '../../Shared/seguridad.js';

const limites = {
  nombre: 50,
  apellido1: 50,
  apellido2: 50,
  correo: 100,
  telefono: 20,
  fechaNac: 10,
  genero: 40,
  direccion: 500,
  rol: 20,
  estado: 10,
};

export function validarUsuario(entrada, esNuevo) {
  const datos = {};

  for (const [campo, maximo] of Object.entries(limites)) {
    if (entrada[campo] != null && typeof entrada[campo] !== 'string') {
      throw new HttpError(400, `El campo ${campo} debe ser texto.`);
    }
    datos[campo] = (entrada[campo] || '').trim();
    if (datos[campo].length > maximo) {
      throw new HttpError(400, `El campo ${campo} admite hasta ${maximo} caracteres.`);
    }
  }

  datos.correo = datos.correo.toLowerCase();
  if (!datos.nombre || !datos.apellido1) {
    throw new HttpError(400, 'Completa el nombre y el primer apellido.');
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(datos.correo)) {
    throw new HttpError(400, 'Ingresa un correo electrónico válido.');
  }
  if (!['Administrador', 'Docente', 'Estudiante'].includes(datos.rol)) {
    throw new HttpError(400, 'Selecciona un rol válido.');
  }
  if (!['Activo', 'Inactivo'].includes(datos.estado)) {
    throw new HttpError(400, 'Selecciona un estado válido.');
  }

  if (datos.fechaNac) {
    const fecha = new Date(datos.fechaNac);
    const fechaValida =
      /^\d{4}-\d{2}-\d{2}$/.test(datos.fechaNac) &&
      Number.isFinite(fecha.getTime()) &&
      fecha.toISOString().slice(0, 10) === datos.fechaNac &&
      datos.fechaNac <= new Date().toISOString().slice(0, 10);

    if (!fechaValida) throw new HttpError(400, 'La fecha de nacimiento no es válida.');
  }

  if (datos.telefono && !/^[+\d\s()-]{8,20}$/.test(datos.telefono)) {
    throw new HttpError(400, 'Ingresa un teléfono válido de 8 a 20 caracteres.');
  }

  if (entrada.contrasena != null && typeof entrada.contrasena !== 'string') {
    throw new HttpError(400, 'La contraseña debe ser texto.');
  }
  if (esNuevo || entrada.contrasena) {
    const contrasena = entrada.contrasena || '';
    if (contrasena.length < 8 || contrasena.length > 128) {
      throw new HttpError(400, 'La contraseña debe tener entre 8 y 128 caracteres.');
    }
    datos.contrasenaHash = crearHashContrasena(contrasena);
  }

  return datos;
}
