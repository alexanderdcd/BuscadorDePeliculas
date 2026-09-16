import { NavLink } from 'react-router-dom'

// este componente es la barra de navegacion reutilizable.
// aqui se deja la logica de los links para que App.jsx se quede limpio y centrado en rutas.
function Navbar({ tema, alternarTema }) {
  return (
    <nav className={`navegacion ${tema}`}>
      <NavLink to="/" end className={({ isActive }) => (isActive ? 'nav-link activo' : 'nav-link')}>
        Inicio
      </NavLink>
      <NavLink to="/peliculas" className={({ isActive }) => (isActive ? 'nav-link activo' : 'nav-link')}>
        Películas
      </NavLink>
      <NavLink to="/acerca" className={({ isActive }) => (isActive ? 'nav-link activo' : 'nav-link')}>
        Acerca
      </NavLink>
      <NavLink to="/contacto" className={({ isActive }) => (isActive ? 'nav-link activo' : 'nav-link')}>
        Contacto
      </NavLink>

      <button
        type="button"
        className="boton-tema"
        onClick={alternarTema}
        aria-label={tema === 'claro' ? 'Cambiar a modo oscuro' : 'Cambiar a modo claro'}
        title={tema === 'claro' ? 'Cambiar a modo oscuro' : 'Cambiar a modo claro'}
      >
        {tema === 'claro' ? '☀️' : '🌙'}
      </button>
    </nav>
  )
}

export default Navbar
