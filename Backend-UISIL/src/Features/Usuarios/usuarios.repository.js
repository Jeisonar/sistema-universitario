// Nunca seleccionamos contrasenaHash en las consultas públicas.
export const camposPublicos = `
  idUsuario, nombre, apellido1, apellido2, correo, telefono,
  fechaNac, genero, direccion, rol, estado, fechaRegistro
`;

export function crearUsuariosRepository(db) {
  return {
    listar() {
      return db
        .prepare(`SELECT ${camposPublicos} FROM usuarios ORDER BY idUsuario DESC`)
        .all();
    },

    obtener(idUsuario) {
      return db
        .prepare(`SELECT ${camposPublicos} FROM usuarios WHERE idUsuario = ?`)
        .get(idUsuario);
    },

    crear(datos) {
      const campos = Object.keys(datos);
      const parametros = campos.map(() => '?').join(', ');
      const resultado = db
        .prepare(
          `
        INSERT INTO usuarios (${campos.join(', ')}) VALUES (${parametros})
      `,
        )
        .run(...Object.values(datos));

      return this.obtener(resultado.lastInsertRowid);
    },

    actualizar(idUsuario, datos) {
      const asignaciones = Object.keys(datos).map((campo) => `${campo} = ?`);
      db.prepare(
        `UPDATE usuarios SET ${asignaciones.join(', ')} WHERE idUsuario = ?`,
      ).run(...Object.values(datos), idUsuario);
      return this.obtener(idUsuario);
    },

    eliminar(idUsuario) {
      db.prepare('DELETE FROM usuarios WHERE idUsuario = ?').run(idUsuario);
    },
  };
}
