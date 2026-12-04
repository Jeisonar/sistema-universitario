import type { useInicioSesion } from '../Hooks/useInicioSesion';
import { FormularioInicioSesion } from '../Components/FormularioInicioSesion';
import { Icono } from '../../../Shared/Components/Icono';
import { Marca } from '../../../Shared/Components/Marca';
import './InicioSesion.css';

export function InicioSesion({ sesion }: { sesion: ReturnType<typeof useInicioSesion> }) {
  return (
    <main className="login">
      <section className="login-presentacion">
        <Marca />
        <div className="login-historia">
          <p className="sobretitulo">CONECTAMOS TU COMUNIDAD</p>
          <h1>
            Un espacio.
            <br />
            Muchas
            <br />
            <em>posibilidades.</em>
          </h1>
          <p>
            Tu comunidad universitaria, más cerca.
            <br />
            Gestiona, conecta y sigue creciendo.
          </p>
          <div className="login-sello">
            <Icono nombre="libro" />
            <span>
              El siguiente capítulo
              <br />
              comienza aquí.
            </span>
          </div>
        </div>
        <small>Portal académico · Proyecto educativo</small>
      </section>
      <section className="login-acceso">
        <div className="login-caja">
          <p className="sobretitulo">TU ESPACIO DE TRABAJO</p>
          <h2>Te damos la bienvenida</h2>
          <p className="texto-secundario">Ingresa a tu cuenta para continuar.</p>
          <FormularioInicioSesion
            cargando={sesion.cargando}
            error={sesion.error}
            iniciar={sesion.iniciar}
          />
          <p className="login-pie">Un lugar para administrar lo que importa.</p>
        </div>
      </section>
    </main>
  );
}
