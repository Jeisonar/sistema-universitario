import { Icono } from '../../../Shared/Components/Icono';
import { ROLES, ESTADOS } from '../../../Shared/Types/Usuario';

interface Props {
  busqueda: string;
  rol: string;
  estado: string;
  cambiar: (campo: 'busqueda' | 'rol' | 'estado', valor: string) => void;
}

export function FiltrosUsuarios({ busqueda, rol, estado, cambiar }: Props) {
  return (
    <div className="filtros-usuarios">
      <div className="campo-busqueda">
        <Icono nombre="buscar" />
        <input
          type="search"
          aria-label="Buscar usuarios"
          placeholder="Buscar por nombre o correo…"
          value={busqueda}
          onChange={(e) => cambiar('busqueda', e.target.value)}
        />
      </div>
      <select
        aria-label="Filtrar por rol"
        value={rol}
        onChange={(e) => cambiar('rol', e.target.value)}
      >
        <option value="">Todos los roles</option>
        {ROLES.map((opcion) => (
          <option key={opcion}>{opcion}</option>
        ))}
      </select>
      <select
        aria-label="Filtrar por estado"
        value={estado}
        onChange={(e) => cambiar('estado', e.target.value)}
      >
        <option value="">Todos los estados</option>
        {ESTADOS.map((opcion) => (
          <option key={opcion}>{opcion}</option>
        ))}
      </select>
    </div>
  );
}
