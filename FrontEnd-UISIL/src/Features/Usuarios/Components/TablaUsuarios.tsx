import type { Usuario } from '../../../Shared/Types/Usuario';
import { Avatar } from '../../../Shared/Components/Avatar';
import { Icono } from '../../../Shared/Components/Icono';
import { nombreCompleto } from '../../../Shared/formato';

interface Props {
  usuarios: Usuario[];
  idActual: number;
  editar: (usuario: Usuario) => void;
  eliminar: (usuario: Usuario) => void;
}

export function TablaUsuarios({ usuarios, idActual, editar, eliminar }: Props) {
  return (
    <div className="tabla-contenedor">
      <table>
        <thead>
          <tr>
            <th>Usuario</th>
            <th>Correo electrónico</th>
            <th>Rol</th>
            <th>Estado</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {usuarios.map((usuario) => (
            <tr key={usuario.idUsuario}>
              <td>
                <div className="persona">
                  <Avatar usuario={usuario} />
                  <div>
                    <strong>{nombreCompleto(usuario)}</strong>
                    <small>CU-{String(usuario.idUsuario).padStart(4, '0')}</small>
                  </div>
                </div>
              </td>
              <td>{usuario.correo}</td>
              <td>
                <span className={`etiqueta rol-${usuario.rol}`}>{usuario.rol}</span>
              </td>
              <td>
                <span className={`estado estado-${usuario.estado}`}>
                  {usuario.estado}
                </span>
              </td>
              <td>
                <div className="acciones-usuario">
                  <button
                    className="boton-icono"
                    aria-label={`Editar a ${nombreCompleto(usuario)}`}
                    onClick={() => editar(usuario)}
                  >
                    <Icono nombre="editar" />
                  </button>
                  <button
                    className="boton-icono peligro"
                    aria-label={`Eliminar a ${nombreCompleto(usuario)}`}
                    onClick={() => eliminar(usuario)}
                    disabled={usuario.idUsuario === idActual}
                    title={
                      usuario.idUsuario === idActual
                        ? 'No puedes eliminar tu propia cuenta'
                        : 'Eliminar usuario'
                    }
                  >
                    <Icono nombre="eliminar" />
                  </button>
                </div>
              </td>
            </tr>
          ))}
          {!usuarios.length && (
            <tr>
              <td colSpan={5}>
                <div className="estado-vista">
                  <h3>No encontramos usuarios</h3>
                  <p>Prueba otra búsqueda o registra una nueva persona.</p>
                </div>
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
