import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { useCallback, useEffect, useState } from 'react'
import './App.css'
import usePeliculasFiltradas from './hooks/usePeliculasFiltradas'
import { coloresDisponibles, filtrosIniciales, peliculasIniciales } from './data/peliculas'
import { useTema } from './context/useTema'
import Navbar from './components/Navbar'
import InicioPage from './pages/InicioPage'
import AcercaPage from './pages/AcercaPage'
import ContactoPage from './pages/ContactoPage'
import PeliculasPage from './pages/PeliculasPage'
import DetallePage from './pages/DetallePage'
import NoEncontradaPage from './pages/NoEncontradaPage'
import { buscarPeliculasEnOmdb, tieneClaveOmdb } from './utils/omdbApi'

// aquí los campos empiezan vacios pa' que el usuario los llene.
// el valor de genero se deja en 'Accion' como valor por defecto para que el campo ya venga preseleccionado.
const formularioInicial = {
  titulo: '',
  genero: 'Acción',
  año: '',
  calificacion: '',
}

function App() {
  // aqui traemos el tema global desde el contexto para que cualquier componente lo use.
  const { tema, alternarTema } = useTema()

  // useState guarda el arreglo principal de peliculas y lo deja cambiar en tiempo real.
  const [peliculas, setPeliculas] = useState([])

  // este valor va a cambiar cuando el usuario empiece a buscar.
  const [valorBusqueda, setValorBusqueda] = useState('')

  // este estado guarda cuál filtro esta activo ahora mismo.
  const [filtroActivo, setFiltroActivo] = useState('todos')

  // este estado guarda lo que el usuario escribe en el formulario de agregar pelicula.
  const [formulario, setFormulario] = useState(formularioInicial)

  // este estado indica si la app todavia esta cargando la data inicial.
  const [cargando, setCargando] = useState(true)

  // este estado guarda un posible error si algo falla al cargar la data.
  const [error, setError] = useState(null)

  // Este aviso le deja saber al usuario si la app esta usando OMDb o la data local.
  const [avisoBusqueda, setAvisoBusqueda] = useState('')

  // useEffect actua como el ciclo de vida del componente.
  // aqui simulamos que la app tarda un poquito en cargar la lista inicial desde un origen externo.
  useEffect(() => {
    let activo = true

    const cargarDatosIniciales = async () => {
      try {
        setCargando(true)
        setError(null)

        // espera un toque pa' simular una carga real, como si viniera de una API.
        await new Promise((resolver) => setTimeout(resolver, 700))

        if (!activo) return

        setPeliculas(peliculasIniciales)
        setCargando(false)
      } catch {
        if (activo) {
          setError('No se pudo cargar la lista de películas en este momento.')
          setCargando(false)
        }
      }
    }

    cargarDatosIniciales()

    return () => {
      activo = false
    }
  }, [])

  // aqui sacamos la logica pesada del calculo de estadisticas, filtros y resultado final
  // para que App.jsx se quede mas limpio y organizado.
  const { estadisticas, filtros, peliculasFiltradas } = usePeliculasFiltradas(
    peliculas,
    valorBusqueda,
    filtroActivo,
    filtrosIniciales
  )

  // useCallback guarda la funcion en memoria si sus dependencias no cambian.
  // esto ayuda cuando la funcion se pasa como prop a componentes hijos y se evita
  // que react vuelva a renderizar cosas innecesarias por una referencia nueva.
  const manejarBusqueda = useCallback((valor) => {
    setValorBusqueda(valor)
  }, [])

  // este evento se activa cuando el usuario pulsa buscar.
  // Si hay clave, consulta OMDb; si no hay, dejamos que el hook filtre la data local.
  const buscarEnApi = useCallback(async (valor) => {
    if (!tieneClaveOmdb()) {
      setAvisoBusqueda('Búsqueda local activa. Configura OMDb para buscar en la API.')
      return
    }

    try {
      setCargando(true)
      setError(null)

      const resultado = await buscarPeliculasEnOmdb(valor)
      setPeliculas(resultado.peliculas)
      setFiltroActivo('todos')
      setAvisoBusqueda(resultado.mensaje)
      setCargando(false)
    } catch (errorApi) {
      setError(errorApi.message)
      setCargando(false)
    }
  }, [])

  // esta funcion se activa cuando el usuario da clic en un filtro.
  const manejarCambioFiltro = useCallback((idFiltro) => {
    setFiltroActivo(idFiltro)
  }, [])

  // este evento se dispara cada vez que el usuario escribe en el formulario.
  const manejarCambioFormulario = useCallback((evento) => {
    const { name, value } = evento.target

    setFormulario((actual) => ({
      ...actual,
      [name]: value,
    }))
  }, [])

  // este evento se dispara cuando el usuario manda el formulario con enter o click.
  const manejarAgregarPelicula = useCallback(
    (evento) => {
      evento.preventDefault()

      const titulo = formulario.titulo.trim()
      const genero = formulario.genero.trim()
      const año = Number(formulario.año)
      const calificacion = Number(formulario.calificacion)

      // si faltan datos no agregamos nada, pa' evitar errores.
      if (!titulo || !genero || !año || !calificacion) {
        return
      }

      const nuevaPelicula = {
        id: Date.now(),
        titulo,
        genero,
        año,
        calificacion,
        color: coloresDisponibles[Math.floor(Math.random() * coloresDisponibles.length)],
      }

      // operacion sobre el arreglo en estado: agregar con setPeliculas.
      setPeliculas((actual) => [nuevaPelicula, ...actual])

      setFormulario(formularioInicial)
      setFiltroActivo('todos')
      setValorBusqueda('')
    },
    [formulario]
  )

  // Operación sobre el arreglo en estado: eliminar con filter().
  const manejarEliminarPelicula = useCallback((idPelicula) => {
    setPeliculas((actual) => actual.filter((pelicula) => pelicula.id !== idPelicula))
  }, [])

  return (
    <BrowserRouter>
      <div className={`envoltura-principal ${tema}`}>
        {/* navbar reutilizable para marcar la ruta activa visualmente. */}
        <Navbar tema={tema} alternarTema={alternarTema} />

        {/* aqui están las rutas configuradas con react router DOM v6. */}
        <Routes>
          <Route path="/" element={<InicioPage />} />
          <Route
            path="/peliculas"
            element={
              <PeliculasPage
                cargando={cargando}
                error={error}
                formulario={formulario}
                alEscribirBusqueda={manejarBusqueda}
                alBuscar={buscarEnApi}
                alCambiarFiltro={manejarCambioFiltro}
                alCambiarFormulario={manejarCambioFormulario}
                alAgregarPelicula={manejarAgregarPelicula}
                alEliminarPelicula={manejarEliminarPelicula}
                estadisticas={estadisticas}
                filtros={filtros}
                peliculasFiltradas={peliculasFiltradas}
                valorBusqueda={valorBusqueda}
                avisoBusqueda={avisoBusqueda}
              />
            }
          />
          <Route path="/peliculas/:id" element={<DetallePage peliculas={peliculas} />} />
          <Route path="/acerca" element={<AcercaPage />} />
          <Route path="/contacto" element={<ContactoPage />} />
          <Route path="*" element={<NoEncontradaPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App
