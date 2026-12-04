import { Router } from 'express';
import { camposPublicos } from '../Usuarios/usuarios.repository.js';

export function crearDashboardRoutes(db) {
  const router = Router();

  router.get('/', (req, res) => {
    const total = db.prepare('SELECT count(*) AS cantidad FROM usuarios').get();
    const activos = db
      .prepare("SELECT count(*) AS cantidad FROM usuarios WHERE estado = 'Activo'")
      .get();
    const roles = db
      .prepare('SELECT rol, count(*) AS cantidad FROM usuarios GROUP BY rol')
      .all();
    const recientes = db
      .prepare(`SELECT ${camposPublicos} FROM usuarios ORDER BY idUsuario DESC LIMIT 5`)
      .all();
    const actividades = db
      .prepare('SELECT * FROM actividades ORDER BY idActividad DESC LIMIT 5')
      .all();

    res.json({
      total: total.cantidad,
      activos: activos.cantidad,
      roles,
      recientes,
      actividades,
    });
  });

  return router;
}
