import { Link, useParams } from 'react-router-dom'

// esta pagina muestra el detalle de una pelicula segun el parametro id en la URL.
function DetallePage({ peliculas }) {
  const { id } = useParams()
  const pelicula = peliculas.find((item) => String(item.id) === id)

  if (!pelicula) {
    return <Pagina404 />
  }

  return (
    <section className="pagina">
      <div className="detalle-pelicula">
        <div className="afiche-pelicula grande" style={{ background: pelicula.color }}>
          {pelicula.titulo.charAt(0)}
        </div>

        <div className="detalle-contenido">
          <h1>{pelicula.titulo}</h1>
          <p>
            <strong>Género:</strong> {pelicula.genero}
          </p>
          <p>
            <strong>Año:</strong> {pelicula.año}
          </p>
          <p>
            <strong>Calificación:</strong> {pelicula.calificacion} ⭐
          </p>
        </div>
      </div>

      <Link to="/peliculas" className="boton-secundario">
        Volver a la lista
      </Link>
    </section>
  )
}

function Pagina404() {
  return (
    <section className="pagina pagina-404">
      <h1>404</h1>
      <p>Esta ruta no existe en esta app.</p>
      <Link to="/" className="boton-principal">
        Volver al inicio
      </Link>
    </section>
  )
}

export default DetallePage
