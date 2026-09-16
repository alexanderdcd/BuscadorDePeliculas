// este componente renderiza los filtros pa' que el usuario se mueva por categorías.
// recibe una lista de filtros y una funcion para avisarle al padre cual filtro se tiro.
function Filtros({ filtros, alCambiarFiltro }) {
  return (
    <div className="filtros">
      {/* aqui se recorren los filtros con map pa' crear un boton por cada uno. */}
      {filtros.map((filtro) => (
        <button
          key={filtro.id}
          type="button"
          className={filtro.activo ? 'activo' : ''}
          // cuando le das clic, le pasas el id del filtro al padre pa' que haga su cosa.
          onClick={() => alCambiarFiltro(filtro.id)}
        >
          {filtro.label}
        </button>
      ))}
    </div>
  )
}

export default Filtros
