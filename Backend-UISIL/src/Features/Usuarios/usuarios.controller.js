import { crearUsuariosRepository } from './usuarios.repository.js';
import { validarUsuario } from './usuarios.validation.js';
import { HttpError } from '../../Shared/HttpError.js';

export function crearUsuariosController(db) {
  const repository = crearUsuariosRepository(db);
  const registrarActividad = (descripcion) => {
    db.prepare('INSERT INTO actividades (descripcion) VALUES (?)').run(descripcion);
  };

  function buscarUsuario(id) {
    const usuario = repository.obtener(id);
    if (!usuario) throw new HttpError(404, 'El usuario no existe.');
    return usuario;
  }

  return {
    listar(req, res) {
      res.json(repository.listar());
    },

    crear(req, res) {
      const datos = validarUsuario(req.body, true);
      const usuario = repository.crear(datos);
      registrarActividad(`Se registró a ${datos.nombre} ${datos.apellido1}.`);
      res.status(201).json(usuario);
    },

    actualizar(req, res) {
      const usuario = buscarUsuario(Number(req.params.id));
      const datos = validarUsuario(req.body, false);
      const esPropiaCuenta = usuario.idUsuario === req.usuario.idUsuario;

      if (
        esPropiaCuenta &&
        (datos.rol !== 'Administrador' || datos.estado !== 'Activo')
      ) {
        throw new HttpError(
          400,
          'Tu cuenta debe permanecer activa y conservar el rol de administrador.',
        );
      }

      const actualizado = repository.actualizar(usuario.idUsuario, datos);
      // Invalidamos otras sesiones para que los cambios de acceso sean inmediatos.
      db.prepare('DELETE FROM sesiones WHERE idUsuario = ? AND tokenHash <> ?').run(
        usuario.idUsuario,
        req.tokenHash,
      );
      registrarActividad(
        `Se actualizaron los datos de ${datos.nombre} ${datos.apellido1}.`,
      );
      res.json(actualizado);
    },

    eliminar(req, res) {
      const usuario = buscarUsuario(Number(req.params.id));
      if (usuario.idUsuario === req.usuario.idUsuario) {
        throw new HttpError(400, 'No puedes eliminar tu propia cuenta.');
      }
      repository.eliminar(usuario.idUsuario);
      registrarActividad(`Se eliminó a ${usuario.nombre} ${usuario.apellido1}.`);
      res.json({ mensaje: 'Usuario eliminado correctamente.' });
    },
  };
}
