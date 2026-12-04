import { Router } from 'express';
import { crearAuthController } from './auth.controller.js';
import { exigirSesion } from '../../Middleware/autenticacion.js';

export function crearAuthRoutes(db) {
  const router = Router();
  const controller = crearAuthController(db);

  router.post('/iniciar-sesion', controller.iniciarSesion);
  router.get('/sesion', exigirSesion(db), controller.consultarSesion);
  router.post('/cerrar-sesion', exigirSesion(db), controller.cerrarSesion);

  return router;
}
