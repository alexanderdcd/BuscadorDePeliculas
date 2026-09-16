// este componente solo se encarga de mostrar el encabezado principal.
// recibe titulo y subtitulo como props, y los pinta en pantalla pa' que se vea bonito.
function Encabezado({ titulo, subtitulo }) {
  return (
    <header className="encabezado-app">
      <p className="etiqueta-app">Alexander</p>
      <h1>{titulo}</h1>
      {/* si viene un subtitulo, lo muestra; si no, no lo dibuja, que eso es por si acaso. */}
      {subtitulo && <p className="subtitulo-app">{subtitulo}</p>}
    </header>
  )
}

export default Encabezado
