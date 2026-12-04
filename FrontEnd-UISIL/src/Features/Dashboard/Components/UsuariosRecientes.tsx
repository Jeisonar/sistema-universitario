import { Link } from 'react-router';
import { Avatar } from '../../../Shared/Components/Avatar';
import { nombreCompleto } from '../../../Shared/formato';
import type { Usuario } from '../../../Shared/Types/Usuario';

export function UsuariosRecientes({ usuarios }: { usuarios: Usuario[] }) {
  return (
    <section className="tarjeta recientes">
      <header className="tarjeta-cabecera">
        <div>
          <h2>Tu comunidad crece</h2>
          <p>Los últimos usuarios registrados</p>
        </div>
        <Link to="usuarios" className="enlace-boton">
          Ver todos
        </Link>
      </header>
      <div className="tabla-contenedor">
        <table>
          <thead>
            <tr>
              <th>Usuario</th>
              <th>Rol</th>
              <th>Estado</th>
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
                      <small>{usuario.correo}</small>
                    </div>
                  </div>
                </td>
                <td>
                  <span className={`etiqueta rol-${usuario.rol}`}>{usuario.rol}</span>
                </td>
                <td>
                  <span className={`estado estado-${usuario.estado}`}>
                    {usuario.estado}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
