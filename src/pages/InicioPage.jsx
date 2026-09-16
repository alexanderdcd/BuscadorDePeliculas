import { Link } from 'react-router-dom'

// esta pagina es la entrada principal de la app.
// aqui se ve una presentacion breve del proyecto y un boton para ir al buscador.
function InicioPage() {
  return (
    <section className="pagina">
      <h1>Bienvenido al buscador de películas</h1>
      <p className="descripcion-pagina">
        Una cartelera sencilla pa' descubrir, buscar y organizar tus películas favoritas.
      </p>
      <p>
        Puedes entrar a la sección de peliculas, ver detalles de cada una, visitar información
        extra y navegar por la app con una barra de navegación.
      </p>

      <div className="botones-accion">
        <Link to="/peliculas" className="boton-principal">
          Ir al buscador
        </Link>
      </div>
    </section>
  )
}

export default InicioPage
