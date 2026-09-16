import { useMemo } from 'react'

// este custom hook guarda la logica de clculo de estadisticas, filtros y lista filtrada.
// aqui la la idea es separar la parte pensante de la app para que app.jsx quede mas limpio.
const usePeliculasFiltradas = (peliculas, valorBusqueda, filtroActivo, filtrosIniciales) => {
  // useMemo sirve pa' guardar resultados calculados y evitar volver a hacer cuentas
  // si las dependencias no cambiaron. Eso es util cuando la lista de peliculas es grande.
  const estadisticas = useMemo(() => {
    const totalPeliculas = peliculas.length
    const generosUnicos = new Set(peliculas.map((pelicula) => pelicula.genero)).size
    const favoritas = peliculas.filter((pelicula) => pelicula.calificacion >= 8.5).length

    return [
      { label: 'Películas', value: String(totalPeliculas) },
      { label: 'Géneros', value: String(generosUnicos) },
      { label: 'Favoritas', value: String(favoritas) },
    ]
  }, [peliculas])

  // aqui tambien se usa useMemo pa' crear la version visual de los filtros
  // y asi no recalcular el arreglo completo cada vez que renderiza el componente.
  const filtros = useMemo(
    () =>
      filtrosIniciales.map((filtro) => ({
        ...filtro,
        activo: filtro.id === filtroActivo,
      })),
    [filtrosIniciales, filtroActivo]
  )

  // este calculo es el mas importante porque aplica la busqueda y el filtro
  // sobre la lista de peliculas como depende de 3 estados, lo dejamos memoizado.
  const peliculasFiltradas = useMemo(() => {
    const valorBuscado = valorBusqueda.trim().toLowerCase()

    return peliculas.filter((pelicula) => {
      const titulo = pelicula.titulo.toLowerCase()

      const coincideBusqueda = valorBuscado === '' || titulo.includes(valorBuscado)
      const coincideFiltro =
        filtroActivo === 'todos' || pelicula.genero.toLowerCase() === filtroActivo

      return coincideBusqueda && coincideFiltro
    })
  }, [peliculas, valorBusqueda, filtroActivo])

  return { estadisticas, filtros, peliculasFiltradas }
}

export default usePeliculasFiltradas
