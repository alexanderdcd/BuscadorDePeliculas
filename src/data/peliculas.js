// este archivo guarda la data base de la app para que la use tanto la pagina de peliculas
// como la ruta dinamica de detalle asi evitamos duplicar la informacion.
export const peliculasIniciales = [
  { id: 1, titulo: 'Matrix', genero: 'Acción', año: 1999, calificacion: 8.7, color: '#7c3aed' },
  { id: 2, titulo: 'Shrek', genero: 'Comedia', año: 2001, calificacion: 8.1, color: '#f59e0b' },
  { id: 3, titulo: 'El Padrino', genero: 'Drama', año: 1972, calificacion: 9.2, color: '#ef4444' },
  { id: 4, titulo: 'Toy Story', genero: 'Animación', año: 1995, calificacion: 8.3, color: '#10b981' },
]

export const filtrosIniciales = [
  { id: 'todos', label: 'Todas', activo: true },
  { id: 'accion', label: 'Acción', activo: false },
  { id: 'comedia', label: 'Comedia', activo: false },
  { id: 'drama', label: 'Drama', activo: false },
  { id: 'animación', label: 'Animación', activo: false },
]

export const coloresDisponibles = ['#7c3aed', '#f59e0b', '#ef4444', '#10b981', '#0ea5e9', '#f97316']
