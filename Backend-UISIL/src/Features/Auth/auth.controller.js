import { verificarContrasena, crearToken, hashToken } from '../../Shared/seguridad.js';
import { HttpError } from '../../Shared/HttpError.js';
import { camposPublicos } from '../Usuarios/usuarios.repository.js';

const opcionesCookie = {
  httpOnly: true,
  sameSite: 'strict',
  path: '/',
  secure: process.env.COOKIE_SECURE === 'true',
};

export function crearAuthController(db) {
  const intentos = new Map();

  return {
    iniciarSesion(req, res) {
      const ahora = Date.now();
      for (const [clave, valor] of intentos) {
        if (valor.vence < ahora) intentos.delete(clave);
      }

      const clave = req.ip;
      const registro = intentos.get(clave) || { cantidad: 0, vence: ahora + 600000 };
      if (registro.cantidad >= 10) {
        throw new HttpError(429, 'Demasiados intentos. Espera 10 minutos.');
      }
      registro.cantidad += 1;
      intentos.set(clave, registro);

      const { correo, contrasena } = req.body;
      if (
        typeof correo !== 'string' ||
        typeof contrasena !== 'string' ||
        contrasena.length > 128
      ) {
        throw new HttpError(400, 'Ingresa tu correo y contraseña.');
      }

      const usuario = db
        .prepare('SELECT * FROM usuarios WHERE correo = ?')
        .get(correo.trim());

      if (
        !usuario ||
        !verificarContrasena(contrasena, usuario.contrasenaHash) ||
        usuario.estado !== 'Activo'
      ) {
        throw new HttpError(401, 'Correo o contraseña incorrectos, o cuenta inactiva.');
      }

      intentos.delete(clave);
      db.prepare('DELETE FROM sesiones WHERE vence <= ?').run(ahora);
      const token = crearToken();
      db.prepare(
        'INSERT INTO sesiones (tokenHash, idUsuario, vence) VALUES (?, ?, ?)',
      ).run(hashToken(token), usuario.idUsuario, ahora + 8 * 60 * 60 * 1000);

      res.cookie('campus_sesion', token, {
        ...opcionesCookie,
        maxAge: 8 * 60 * 60 * 1000,
      });
      res.json(
        db
          .prepare(`SELECT ${camposPublicos} FROM usuarios WHERE idUsuario = ?`)
          .get(usuario.idUsuario),
      );
    },

    consultarSesion(req, res) {
      res.json(req.usuario);
    },

    cerrarSesion(req, res) {
      db.prepare('DELETE FROM sesiones WHERE tokenHash = ?').run(req.tokenHash);
      res.clearCookie('campus_sesion', opcionesCookie);
      res.json({ mensaje: 'Sesión cerrada.' });
    },
  };
}
