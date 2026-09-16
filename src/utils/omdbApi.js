import { coloresDisponibles } from '../data/peliculas'

const claveOmdb = import.meta.env.VITE_OMDB_API_KEY
const urlOmdb = 'https://www.omdbapi.com/'

// esto detecta si dejaron el texto de ejemplo en vez de una clave real.
const claveDeEjemplo = !claveOmdb || /tu_clave|pon_tu|aqui/i.test(claveOmdb)

// esta funcion le habla a OMDb y trae peliculas por el título que escribió el usuario.
// la dejamos en utils pa' que App.jsx no tenga que cargar con detalles de URLs y fetch.
export async function buscarPeliculasEnOmdb(titulo) {
  const busquedaLimpia = titulo.trim()

  if (claveDeEjemplo) {
    return {
      peliculas: [],
      usandoApi: false,
      mensaje: 'La clave de OMDb todavia es de ejemplo; se usará la búsqueda local.',
    }
  }

  if (busquedaLimpia.length < 2) {
    return {
      peliculas: [],
      usandoApi: true,
      mensaje: 'Escribe por lo menos dos letras pa\' buscar una película.',
    }
  }

  const parametros = new URLSearchParams({
    apikey: claveOmdb,
    s: busquedaLimpia,
    type: 'movie',
    page: '1',
  })

  let respuesta

  try {
    respuesta = await fetch(`${urlOmdb}?${parametros}`)
  } catch {
    throw new Error(
      'No se pudo conectar con OMDb. Revisa tu conexion a internet o prueba de nuevo.'
    )
  }

  let datos

  try {
    datos = await respuesta.json()
  } catch {
    throw new Error(`OMDb respondio con un formato inesperado (HTTP ${respuesta.status}).`)
  }

  if (datos.Response === 'False') {
    if (datos.Error === 'Invalid API key!') {
      throw new Error('La API key de OMDb no es válida o todavía no está activada.')
    }

    return {
      peliculas: [],
      usandoApi: true,
      mensaje: datos.Error || 'OMDb no encontró películas con ese nombre.',
    }
  }

  if (!respuesta.ok) {
    throw new Error(
      `OMDb rechazó la solicitud (HTTP ${respuesta.status}). Revisa que tu API key este activa.`
    )
  }

  return {
    peliculas: datos.Search.map((pelicula, indice) => ({
      id: pelicula.imdbID,
      titulo: pelicula.Title,
      genero: 'Película',
      año: pelicula.Year,
      calificacion: 'N/D',
      color: coloresDisponibles[indice % coloresDisponibles.length],
      poster: pelicula.Poster !== 'N/A' ? pelicula.Poster : '',
    })),
    usandoApi: true,
    mensaje: '',
  }
}

export function tieneClaveOmdb() {
  return !claveDeEjemplo
}
