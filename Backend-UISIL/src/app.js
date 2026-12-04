import express from 'express';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { crearAuthRoutes } from './Features/Auth/auth.routes.js';
import { crearUsuariosRoutes } from './Features/Usuarios/usuarios.routes.js';
import { crearDashboardRoutes } from './Features/Dashboard/dashboard.routes.js';
import { exigirSesion, exigirAdministrador } from './Middleware/autenticacion.js';
import { manejarErrores } from './Middleware/errores.js';
import { HttpError } from './Shared/HttpError.js';

export function crearApp(db) {
  const app = express();
  app.disable('x-powered-by');

  app.use((req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'same-origin');
    res.setHeader('X-Frame-Options', 'DENY');
    next();
  });

  app.use('/api', (req, res, next) => {
    res.setHeader('Cache-Control', 'no-store');
    const origen = req.get('origin');
    const origenesPermitidos = [
      `http://${req.get('host')}`,
      `https://${req.get('host')}`,
      'http://localhost:5173',
      'http://127.0.0.1:5173',
    ];

    if (
      !['GET', 'HEAD'].includes(req.method) &&
      origen &&
      !origenesPermitidos.includes(origen)
    ) {
      throw new HttpError(403, 'Origen no permitido.');
    }
    const tipoContenido = req.get('content-type')?.split(';')[0].trim().toLowerCase();
    if (!['GET', 'HEAD'].includes(req.method) && tipoContenido !== 'application/json') {
      throw new HttpError(415, 'Envía los datos como JSON.');
    }
    next();
  });

  app.use(express.json({ limit: '16kb' }));
  app.use('/api', (req, res, next) => {
    // Una solicitud sin cuerpo se interpreta como un objeto vacío.
    req.body ??= {};
    if (Array.isArray(req.body) || typeof req.body !== 'object') {
      throw new HttpError(400, 'El cuerpo debe ser un objeto JSON.');
    }
    next();
  });
  app.use('/api/auth', crearAuthRoutes(db));
  app.use(
    '/api/usuarios',
    exigirSesion(db),
    exigirAdministrador,
    crearUsuariosRoutes(db),
  );
  app.use(
    '/api/dashboard',
    exigirSesion(db),
    exigirAdministrador,
    crearDashboardRoutes(db),
  );
  app.use('/api', () => {
    throw new HttpError(404, 'Ruta no encontrada.');
  });

  const carpetaWeb = fileURLToPath(
    new URL('../../FrontEnd-UISIL/dist/', import.meta.url),
  );
  if (existsSync(carpetaWeb)) {
    app.use(express.static(carpetaWeb));
    app.get('/{*ruta}', (req, res) => res.sendFile(`${carpetaWeb}/index.html`));
  }

  app.use((req, res) => res.status(404).json({ mensaje: 'Ruta no encontrada.' }));
  app.use(manejarErrores);
  return app;
}
