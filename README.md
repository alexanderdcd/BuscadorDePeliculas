# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

# Buscador de peliculas

Aplicacion web creada con React y Vite para descubrir, buscar y organizar peliculas favoritas.

## Funcionalidades

- Catalogo inicial de peliculas con busqueda local.
- Filtros por genero, ano y calificacion.
- Estadisticas del catalogo y tarjetas con detalle.
- Agregar y eliminar peliculas desde la interfaz.
- Rutas para inicio, peliculas, detalle, acerca y contacto.
- Tema claro y oscuro mediante Context API.
- Busqueda opcional con la API de OMDb.

## Instalacion

```bash
npm install
npm run dev
```

Para validar el proyecto:

```bash
npm run lint
npm run build
```

## Configuracion de OMDb

La aplicacion funciona con los datos locales sin una clave. Para activar la busqueda remota, crea `.env.local`:

```env
VITE_OMDB_API_KEY=tu_clave_de_OMDb
```

No publiques ese archivo porque contiene tu clave privada.
