// aqui se importan los componentes que van a formar esta pantalla.
// cada uno tiene su tarea especifica, pa' no mezclar todo en un solo archivo.
import Encabezado from './Encabezado'
import BarraBusqueda from './BarraBusqueda'
import TarjetaEstadistica from './TarjetaEstadistica'
import Filtros from './Filtros'
import ListaPeliculas from './ListaPeliculas'

function PlantillaApp({
  titulo,
  subtitulo,
  estadisticas,
  filtros,
  alCambiarFiltro,
  valorBusqueda,
  alEscribirBusqueda,
  alBuscar,
  peliculas,
  alEliminarPelicula,
}) {
  return (
    <main className="contenedor-app">
      {/* el encabezado va arriba, con titulo y subtitulo, pa' lucir bien. */}
      <Encabezado titulo={titulo} subtitulo={subtitulo} />

      {/* aqui va la barra pa' buscar peliculas. */}
      <BarraBusqueda
        valor={valorBusqueda}
        alCambiar={alEscribirBusqueda}
        alBuscar={alBuscar}
        placeholder="Busca una película..."
      />

      {/* esta seccion recorre la lista de estadisticas y crea una tarjeta por cada una. */}
      <section className="estadisticas-grid">
        {estadisticas.map((item) => (
          <TarjetaEstadistica key={item.label} etiqueta={item.label} valor={item.value} />
        ))}
      </section>

      {/* los filtros se renderizan desde una lista, con map y key, listo. */}
      <Filtros filtros={filtros} alCambiarFiltro={alCambiarFiltro} />

      {/* aqui se muestra la lista completa de peliculas. */}
      <ListaPeliculas peliculas={peliculas} alEliminarPelicula={alEliminarPelicula} />
    </main>
  )
}

export default PlantillaApp
