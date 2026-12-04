import { Icono } from '../../../Shared/Components/Icono';
import type { ResumenDashboard } from '../Models/Dashboard';

interface Props {
  total: number;
  roles: ResumenDashboard['roles'];
}

export function DistribucionRoles({ total, roles }: Props) {
  return (
    <section className="tarjeta distribucion">
      <header className="tarjeta-cabecera">
        <div>
          <h2>Somos comunidad</h2>
          <p>Distribución por rol</p>
        </div>
        <Icono nombre="usuarios" />
      </header>
      <strong className="comunidad-total">{total}</strong>
      <p className="texto-secundario">personas conectadas</p>
      <div className="barras-roles" aria-hidden="true">
        {roles.map((item) => (
          <span
            key={item.rol}
            className={`barra-${item.rol}`}
            style={{ flexGrow: item.cantidad }}
          />
        ))}
      </div>
      <ul>
        {roles.map((item) => (
          <li key={item.rol}>
            <span>{item.rol}</span>
            <strong>{item.cantidad}</strong>
          </li>
        ))}
      </ul>
      <p className="nota-comunidad">
        Cada persona cuenta.
        <br />
        Cada conexión importa.
      </p>
    </section>
  );
}
