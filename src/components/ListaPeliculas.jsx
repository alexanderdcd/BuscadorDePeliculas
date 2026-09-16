// este componente se encarga de mostrar la lista completa de peliculas.
// recibe peliculas y luego crea una TarjetaPelicula por cada elemento, pa' no repetir código.
import TarjetaPelicula from './TarjetaPelicula'

function ListaPeliculas({ peliculas, alEliminarPelicula }) {
  return (
    <section className="lista-peliculas">
      {/* map() recorre la lista y crea un componente por cada pelicula. */}
      {peliculas.map((pelicula) => (
        <TarjetaPelicula
          key={pelicula.id}
          pelicula={pelicula}
          alEliminarPelicula={alEliminarPelicula}
        />
      ))}
    </section>
  )
}

export default ListaPeliculas
