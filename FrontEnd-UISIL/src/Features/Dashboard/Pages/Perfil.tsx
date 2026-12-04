import { useOutletContext } from 'react-router';
import type { ContextoDashboard } from '../Models/Dashboard';
import { Avatar } from '../../../Shared/Components/Avatar';
import { Icono } from '../../../Shared/Components/Icono';
import { formatearFecha, nombreCompleto } from '../../../Shared/formato';

export function Perfil() {
  const { usuario } = useOutletContext<ContextoDashboard>();
  const datos = [
    ['Nombre completo', nombreCompleto(usuario)],
    ['Correo electrónico', usuario.correo],
    ['Teléfono', usuario.telefono],
    [
      'Fecha de nacimiento',
      usuario.fechaNac ? formatearFecha(`${usuario.fechaNac}T12:00:00-06:00`) : '',
    ],
    ['Género', usuario.genero],
    ['Dirección', usuario.direccion],
    ['Identificador', `CU-${String(usuario.idUsuario).padStart(4, '0')}`],
    ['Estado de la cuenta', usuario.estado],
  ];

  return (
    <>
      <header className="encabezado-pagina">
        <div>
          <p className="sobretitulo">MI CUENTA</p>
          <h1>Mi perfil</h1>
          <p className="texto-secundario">Tu información, en un solo lugar.</p>
        </div>
      </header>
      <section className="tarjeta perfil">
        <div className="perfil-portada" />
        <header className="perfil-resumen">
          <Avatar usuario={usuario} grande />
          <div>
            <h2>{nombreCompleto(usuario)}</h2>
            <p>{usuario.correo}</p>
          </div>
          <span className={`etiqueta rol-${usuario.rol}`}>{usuario.rol}</span>
        </header>
        <div className="perfil-datos">
          <h3>Información personal</h3>
          <dl>
            {datos.map(([etiqueta, valor]) => (
              <div key={etiqueta}>
                <dt>{etiqueta}</dt>
                <dd>{valor || 'Sin registrar'}</dd>
              </div>
            ))}
          </dl>
        </div>
        <p className="perfil-nota">
          <Icono nombre="escudo" />
          {usuario.rol === 'Administrador'
            ? 'Puedes actualizar tu cuenta desde Usuarios.'
            : 'Para actualizar tus datos, contacta a la administración.'}
        </p>
      </section>
    </>
  );
}
