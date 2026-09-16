// este componente es la caja de busqueda.
// una funcion guarda lo que se escribe y la otra manda la busqueda a la API.
function BarraBusqueda({ valor, alCambiar, alBuscar, placeholder = 'Buscar...' }) {
  return (
    <form className="caja-busqueda" onSubmit={(event) => {
      event.preventDefault()
      alBuscar(valor)
    }}>
      <input
        type="text"
        value={valor}
        // cuando el usuario escribe, se toma el texto y se manda al padre pa' que haga lo que quiera.
        onChange={(event) => alCambiar(event.target.value)}
        placeholder={placeholder}
        aria-label="Buscar películas"
      />
      <button type="submit">Buscar</button>
    </form>
  )
}

export default BarraBusqueda
