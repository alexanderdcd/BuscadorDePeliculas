import { useContext } from 'react'
import { TemaContext } from './temaContextBase'

// este hook permite leer el tema global desde cualquier componente.
// si se usa fuera del provider, avisamos de una vez pa' encontrar el error rzpido.
export function useTema() {
  const contexto = useContext(TemaContext)

  if (!contexto) {
    throw new Error('useTema debe usarse dentro de TemaProvider')
  }

  return contexto
}
