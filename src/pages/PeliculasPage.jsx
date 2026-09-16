import PlantillaApp from '../components/PlantillaApp'

// asta pagina representa la vista principal del buscador.
// aquí se mezcla la lógica del estado con la vista visual de la app.
function PeliculasPage({
  cargando,
  error,
  formulario,
  alEscribirBusqueda,
  alBuscar,
  alCambiarFiltro,
  alCambiarFormulario,
  alAgregarPelicula,
  alEliminarPelicula,
  estadisticas,
  filtros,
  peliculasFiltradas,
  valorBusqueda,
  avisoBusqueda,
}) {
  if (cargando) {
    return <div className="estado-carga">Cargando películas...</div>
  }

  if (error) {
    return <div className="estado-error">{error}</div>
  }

  return (
    <>
      <form onSubmit={alAgregarPelicula} className="formulario-agregar">
        <h2>Agregar película</h2>

        <input
          type="text"
          name="titulo"
          placeholder="Título"
          value={formulario.titulo}
          onChange={alCambiarFormulario}
        />

        <input
          type="text"
          name="genero"
          placeholder="Género"
          value={formulario.genero}
          onChange={alCambiarFormulario}
        />

        <input
          type="number"
          name="año"
          placeholder="Año"
          value={formulario.año}
          onChange={alCambiarFormulario}
        />

        <input
          type="number"
          name="calificacion"
          placeholder="Calificación"
          value={formulario.calificacion}
          onChange={alCambiarFormulario}
          step="0.1"
          min="0"
          max="10"
        />

        <button type="submit">Agregar película</button>
      </form>

      {avisoBusqueda && <p className="aviso-busqueda">{avisoBusqueda}</p>}

      <PlantillaApp
        titulo="Buscador de películas"
        subtitulo="Explora tus favoritos y empieza a construir tu app"
        estadisticas={estadisticas}
        filtros={filtros}
        alCambiarFiltro={alCambiarFiltro}
        valorBusqueda={valorBusqueda}
        alEscribirBusqueda={alEscribirBusqueda}
        alBuscar={alBuscar}
        peliculas={peliculasFiltradas}
        alEliminarPelicula={alEliminarPelicula}
      />
    </>
  )
}

export default PeliculasPage
