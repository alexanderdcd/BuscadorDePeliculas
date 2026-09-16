// esta tarjeta muestra una estadistica.
// le llega etiqueta y valor por props, y solo pinta esos dos datos pa' que quede simple.
function TarjetaEstadistica({ etiqueta, valor }) {
  return (
    <div className="tarjeta-estadistica">
      <span>{etiqueta}</span>
      <strong>{valor}</strong>
    </div>
  )
}

export default TarjetaEstadistica
