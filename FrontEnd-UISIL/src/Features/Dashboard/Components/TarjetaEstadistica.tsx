import { Icono } from '../../../Shared/Components/Icono';
import type { NombreIcono } from '../../../Shared/Components/Icono';

interface Props {
  cantidad: number;
  titulo: string;
  descripcion: string;
  icono: NombreIcono;
}

export function TarjetaEstadistica({ cantidad, titulo, descripcion, icono }: Props) {
  return (
    <article className="tarjeta estadistica">
      <span className="icono-cuadro">
        <Icono nombre={icono} />
      </span>
      <p>{titulo}</p>
      <strong>{cantidad.toString().padStart(2, '0')}</strong>
      <small>{descripcion}</small>
    </article>
  );
}
