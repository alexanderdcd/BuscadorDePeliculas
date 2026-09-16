import { Link } from 'react-router-dom'

// este componente recibe una sola pelicula por props y la dibuja en una tarjeta.
// es una pieza reutilizable que se usa dentro de ListaPeliculas, pa' no repetir trabajo.
function TarjetaPelicula({ pelicula, alEliminarPelicula }) {
  return (
    <article className="tarjeta-pelicula">
      <div className="afiche-pelicula" style={{ background: pelicula.color }}>
        {/* qaui mostramos la primera letra del titulo como un avatar bien sencillo. */}
        {pelicula.poster ? (
          <img src={pelicula.poster} alt={`Afiche de ${pelicula.titulo}`} />
        ) : (
          pelicula.titulo.charAt(0)
        )}
      </div>

      <div className="contenido-pelicula">
        <h3>{pelicula.titulo}</h3>
        <p>{pelicula.genero}</p>

        <div className="meta-pelicula">
          <span>{pelicula.año}</span>
          <span>{pelicula.calificacion} ⭐</span>
        </div>

        <div className="acciones-pelicula">
          <Link to={`/peliculas/${pelicula.id}`} className="boton-secundario">
            Ver detalle
          </Link>

          <button type="button" onClick={() => alEliminarPelicula(pelicula.id)}>
            Eliminar
          </button>
        </div>
      </div>
    </article>
  )
}

export default TarjetaPelicula
