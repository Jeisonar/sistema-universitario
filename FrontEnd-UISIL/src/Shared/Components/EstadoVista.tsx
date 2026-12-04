interface Props {
  cargando: boolean;
  error: string;
  reintentar: () => void;
}

export function EstadoVista({ cargando, error, reintentar }: Props) {
  if (cargando)
    return (
      <p className="estado-vista" role="status">
        Cargando información…
      </p>
    );
  if (!error) return null;

  return (
    <section className="estado-vista" role="alert">
      <h2>No se pudo cargar la información</h2>
      <p>{error}</p>
      <button className="boton primario" onClick={reintentar}>
        Reintentar
      </button>
    </section>
  );
}
