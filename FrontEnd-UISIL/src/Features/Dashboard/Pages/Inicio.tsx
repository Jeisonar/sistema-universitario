import { Link, Navigate, useOutletContext } from 'react-router';
import { useDashboard } from '../Hooks/useDashboard';
import { TarjetaEstadistica } from '../Components/TarjetaEstadistica';
import { EstadoVista } from '../../../Shared/Components/EstadoVista';
import { Icono } from '../../../Shared/Components/Icono';
import { formatearFecha } from '../../../Shared/formato';
import { UsuariosRecientes } from '../Components/UsuariosRecientes';
import { DistribucionRoles } from '../Components/DistribucionRoles';
import { ActividadReciente } from '../Components/ActividadReciente';
import type { ContextoDashboard } from '../Models/Dashboard';

// Este componente solo se monta cuando la cuenta tiene permiso de administrador.
export function Inicio() {
  const { usuario } = useOutletContext<ContextoDashboard>();
  if (usuario.rol !== 'Administrador') return <Navigate to="perfil" replace />;
  return <InicioAdministrador />;
}

function InicioAdministrador() {
  const { usuario } = useOutletContext<ContextoDashboard>();
  const { resumen, cargando, error, recargar } = useDashboard();

  if (cargando || error || !resumen) {
    return (
      <EstadoVista cargando={cargando} error={error} reintentar={() => void recargar()} />
    );
  }

  const cantidadRol = (rol: string) =>
    resumen.roles.find((item) => item.rol === rol)?.cantidad || 0;

  return (
    <>
      <header className="encabezado-pagina">
        <div>
          <p className="sobretitulo">VISTA GENERAL</p>
          <h1>
            Hola, {usuario.nombre} <span className="saludo">✳</span>
          </h1>
          <p className="texto-secundario">
            Este es el pulso de tu comunidad universitaria.
          </p>
        </div>
        <span className="fecha-actual">
          <Icono nombre="calendario" />
          {formatearFecha(new Date())}
        </span>
      </header>

      <section className="bienvenida">
        <div>
          <p className="sobretitulo">TU COMUNIDAD, EN UN SOLO LUGAR</p>
          <h2>
            La gestión más simple.
            <br />
            Las posibilidades, más grandes.
          </h2>
          <p>Conecta con las personas que hacen posible tu universidad.</p>
          <Link className="boton lima" to="usuarios">
            Gestionar usuarios
          </Link>
        </div>
        <div className="bienvenida-arte" aria-hidden="true">
          <span>
            <Icono nombre="libro" />
          </span>
          <b>✳</b>
          <small>JUNTOS CRECEMOS</small>
        </div>
      </section>

      <section className="estadisticas" aria-label="Estadísticas de la comunidad">
        <TarjetaEstadistica
          cantidad={resumen.total}
          titulo="Usuarios registrados"
          descripcion="Toda tu comunidad"
          icono="usuarios"
        />
        <TarjetaEstadistica
          cantidad={cantidadRol('Estudiante')}
          titulo="Estudiantes"
          descripcion="Aprendizaje que transforma"
          icono="campus"
        />
        <TarjetaEstadistica
          cantidad={cantidadRol('Docente')}
          titulo="Docentes"
          descripcion="Conocimiento que inspira"
          icono="libro"
        />
        <TarjetaEstadistica
          cantidad={resumen.activos}
          titulo="Cuentas activas"
          descripcion="Listas para conectar"
          icono="escudo"
        />
      </section>

      <div className="inicio-columnas">
        <UsuariosRecientes usuarios={resumen.recientes} />
        <DistribucionRoles total={resumen.total} roles={resumen.roles} />
        <ActividadReciente actividades={resumen.actividades} />

        <Link to="perfil" className="acceso-perfil">
          <span className="icono-cuadro">
            <Icono nombre="perfil" />
          </span>
          <h2>Tu espacio personal</h2>
          <p>Consulta los datos de tu cuenta y mantén todo al día.</p>
          <span className="enlace-boton">Ver mi perfil</span>
        </Link>
      </div>
    </>
  );
}
