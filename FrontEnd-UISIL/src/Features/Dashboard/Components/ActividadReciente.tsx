import { Icono } from '../../../Shared/Components/Icono';
import { formatearFecha } from '../../../Shared/formato';
import type { ResumenDashboard } from '../Models/Dashboard';

export function ActividadReciente({
  actividades,
}: {
  actividades: ResumenDashboard['actividades'];
}) {
  return (
    <section className="tarjeta actividad">
      <header className="tarjeta-cabecera">
        <div>
          <h2>Actividad reciente</h2>
          <p>Los últimos movimientos del portal</p>
        </div>
      </header>
      <ul>
        {actividades.map((item) => (
          <li key={item.idActividad}>
            <span className="icono-cuadro">
              <Icono nombre="listo" />
            </span>
            <div>
              <p>{item.descripcion}</p>
              <small>{formatearFecha(item.fecha)}</small>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
