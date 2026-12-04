import { Router } from 'express';
import { crearUsuariosController } from './usuarios.controller.js';

export function crearUsuariosRoutes(db) {
  const router = Router();
  const controller = crearUsuariosController(db);

  router.get('/', controller.listar);
  router.post('/', controller.crear);
  router.put('/:id', controller.actualizar);
  router.delete('/:id', controller.eliminar);

  return router;
}
