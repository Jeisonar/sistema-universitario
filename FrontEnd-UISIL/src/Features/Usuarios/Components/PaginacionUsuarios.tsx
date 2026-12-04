interface Props {
  pagina: number;
  paginas: number;
  desde: number;
  hasta: number;
  total: number;
  cambiar: (pagina: number) => void;
}

export function PaginacionUsuarios({
  pagina,
  paginas,
  desde,
  hasta,
  total,
  cambiar,
}: Props) {
  return (
    <div className="paginacion">
      <span>
        {desde}–{hasta} de {total} resultados
      </span>
      <div>
        <button
          className="boton secundario"
          disabled={pagina <= 1}
          onClick={() => cambiar(pagina - 1)}
        >
          Anterior
        </button>
        <span>
          {pagina} / {paginas}
        </span>
        <button
          className="boton secundario"
          disabled={pagina >= paginas}
          onClick={() => cambiar(pagina + 1)}
        >
          Siguiente
        </button>
      </div>
    </div>
  );
}
