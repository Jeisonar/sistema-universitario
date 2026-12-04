import { camposPublicos } from '../Features/Usuarios/usuarios.repository.js';
import { HttpError } from '../Shared/HttpError.js';
import { hashToken } from '../Shared/seguridad.js';

export function exigirSesion(db) {
  return (req, res, next) => {
    const token = /(?:^|;\s*)campus_sesion=([a-f0-9]{64})(?:;|$)/.exec(
      req.headers.cookie || '',
    )?.[1];

    if (!token) throw new HttpError(401, 'Inicia sesión para continuar.');

    const sesion = db
      .prepare(
        `
      SELECT idUsuario FROM sesiones WHERE tokenHash = ? AND vence > ?
    `,
      )
      .get(hashToken(token), Date.now());

    const usuario =
      sesion &&
      db
        .prepare(
          `
      SELECT ${camposPublicos} FROM usuarios WHERE idUsuario = ? AND estado = 'Activo'
    `,
        )
        .get(sesion.idUsuario);

    if (!usuario) throw new HttpError(401, 'Tu sesión terminó. Ingresa de nuevo.');

    req.usuario = usuario;
    req.tokenHash = hashToken(token);
    next();
  };
}

export function exigirAdministrador(req, res, next) {
  if (req.usuario.rol !== 'Administrador') {
    throw new HttpError(403, 'Esta función requiere una cuenta de administrador.');
  }
  next();
}
