import { useMemo, useState } from 'react'
import { TemaContext } from './temaContextBase'

// Este contexto va a guardar el tema global de la app.
// Con esto todos los componentes pueden saber si el usuario esta en modo claro o oscuro.
export function TemaProvider({ children }) {
  // useState guarda el tema actual de la app.
  // Empezamos en claro por defecto, pero luego el usuario puede cambiarlo con el boton.
  const [tema, setTema] = useState('claro')

  // esta funcion cambia el estado global del tema.
  // se usa desde cualquier parte de la app sin necesidad de pasar props manualmente.
  const alternarTema = () => {
    setTema((actual) => (actual === 'claro' ? 'oscuro' : 'claro'))
  }

  // useMemo guarda el valor del contexto para que no se recree en cada render.
  const valor = useMemo(
    () => ({
      tema,
      alternarTema,
    }),
    [tema]
  )

  return <TemaContext.Provider value={valor}>{children}</TemaContext.Provider>
}

