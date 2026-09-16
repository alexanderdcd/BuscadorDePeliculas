import { Link } from 'react-router-dom'

// esta pagina se usa cuando la ruta no existe.
function NoEncontradaPage() {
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

export default NoEncontradaPage
