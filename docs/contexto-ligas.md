# Contexto React en la funcionalidad de ligas

## ¿Qué es un Context en React?

Un Context en React es un mecanismo para compartir datos entre componentes sin tener que pasar esos datos manualmente por props en cada nivel del árbol de componentes.

Normalmente, cuando un componente padre tiene un estado que necesitan varios componentes hijos, ese estado se pasa así:

```jsx
<LigaList listaLigas={listaLigas} seleccionarLiga={seleccionarLiga} />
<LigaForm
  ligaData={liga}
  actualizarData={actualizarLiga}
  guardarLiga={guardarLiga}
  doNuevo={doNuevo}
  modoEdicion={modoEdicion}
/>
```

Ese patrón funciona, pero empieza a ser incómodo cuando muchos componentes necesitan acceder a la misma información. En ese caso aparece el problema conocido como `prop drilling`: pasar props a través de componentes aunque algunos solo las reciban para entregarlas a otros.

React Context permite declarar un estado compartido en un `Provider` y consumirlo desde cualquier componente hijo usando un hook.

## ¿Qué cambios se hicieron?

Antes, `LigaPage.jsx` contenía todo el estado de la pantalla:

- `listaLigas`: la lista de ligas cargadas desde la API.
- `liga`: la liga actualmente seleccionada o en edición.
- `loading`: indicador usado para disparar la carga de datos.
- `modoEdicion`: indica si el formulario está en modo edición o creación.
- `actualizarLiga`: actualiza un campo de la liga actual.
- `doNuevo`: limpia la liga actual y cambia el modo del formulario.
- `seleccionarLiga`: carga una liga de la tabla en el formulario.
- `guardarLiga`: guarda la liga usando `POST` o `PUT`.

Después del cambio, esa lógica se movió a un contexto compartido dentro de la carpeta `src/context/ligas`.

Se agregaron estos archivos:

- `LigaContext.js`: crea el contexto con `createContext`.
- `LigaProvider.jsx`: contiene el estado compartido y las funciones principales.
- `useLigaContext.js`: expone un hook para consumir el contexto de forma simple y controlada.

También se modificaron estos componentes:

- `LigaPage.jsx`: ahora envuelve la pantalla con `LigaProvider`.
- `LigaForm.jsx`: ahora obtiene la liga actual, el modo edición y las acciones desde el contexto.
- `LigaList.jsx`: ahora obtiene la lista de ligas y la acción de selección desde el contexto.

La ubicación `src/context/ligas` permite reutilizar este contexto desde otras secciones de la aplicación, por ejemplo `equipos`, sin depender de la carpeta interna de la página de ligas.

## Significado de los cambios

El cambio principal es que `LigaPage.jsx` dejó de ser responsable de pasar manualmente todos los datos a sus hijos.

Antes, `LigaPage` tenía dos responsabilidades:

- Manejar el estado y la comunicación con la API.
- Renderizar la estructura visual de la página.

Ahora esas responsabilidades están más separadas:

- `LigaProvider` administra el estado y las operaciones de negocio de ligas.
- `LigaPage` se concentra en armar la pantalla.
- `LigaForm` y `LigaList` consumen directamente lo que necesitan desde el contexto.

Esto hace que la funcionalidad sea más fácil de extender. Por ejemplo, si en el futuro `LigaSearch` necesita acceder a `listaLigas`, `liga`, `loading` o alguna acción, no será necesario modificar `LigaPage` para pasarle más props. Solo tendrá que usar `useLigaContext`.

## ¿Cómo funciona el contexto de ligas?

El contexto se crea en `LigaContext.js`:

```jsx
import { createContext } from "react";

export const LigaContext = createContext(null);
```

Este objeto representa el canal por el cual React va a compartir datos entre el provider y los componentes consumidores.

El provider se define en `LigaProvider.jsx`. Allí viven los estados principales:

```jsx
const [listaLigas, setListaLigas] = useState([]);
const [liga, setLiga] = useState(ligaDefaultValue);
const [loading, setLoading] = useState(true);
const [modoEdicion, setModoEdicion] = useState(false);
```

También se definen las funciones que modifican esos estados:

```jsx
const actualizarLiga = useCallback((atributo, valor) => {
  setLiga((ligaActual) => ({ ...ligaActual, [atributo]: valor }));
}, []);
```

El provider arma un objeto `value` con todos los datos y acciones que quiere compartir:

```jsx
const value = useMemo(
  () => ({
    liga,
    listaLigas,
    loading,
    modoEdicion,
    actualizarLiga,
    doNuevo,
    seleccionarLiga,
    guardarLiga,
  }),
  [
    liga,
    listaLigas,
    loading,
    modoEdicion,
    actualizarLiga,
    doNuevo,
    seleccionarLiga,
    guardarLiga,
  ],
);
```

Ese `value` se entrega a React mediante `LigaContext.Provider`:

```jsx
return <LigaContext.Provider value={value}>{children}</LigaContext.Provider>;
```

Todo componente que esté dentro de ese provider puede acceder al estado compartido.

## ¿Por qué se usa `useMemo` en el Provider?

En `LigaProvider`, el objeto `value` contiene todos los datos y funciones que se exponen por contexto:

```jsx
const value = useMemo(
  () => ({
    liga,
    listaLigas,
    loading,
    modoEdicion,
    actualizarLiga,
    doNuevo,
    seleccionarLiga,
    guardarLiga,
  }),
  [
    liga,
    listaLigas,
    loading,
    modoEdicion,
    actualizarLiga,
    doNuevo,
    seleccionarLiga,
    guardarLiga,
  ],
);
```

Se usa `useMemo` para evitar crear un objeto nuevo en cada render del provider cuando sus dependencias no cambiaron.

Esto es importante porque React Context compara el `value` por referencia. Si el provider creara el objeto directamente en el JSX, por ejemplo:

```jsx
<LigaContext.Provider
  value={{
    liga,
    listaLigas,
    loading,
    modoEdicion,
    actualizarLiga,
    doNuevo,
    seleccionarLiga,
    guardarLiga,
  }}
>
  {children}
</LigaContext.Provider>
```

entonces se crearía una nueva referencia de objeto en cada render. Para React, eso significa que el `value` cambió, aunque los datos internos sean iguales. Como consecuencia, los componentes que consumen el contexto podrían volver a renderizarse más veces de las necesarias.

Con `useMemo`, React reutiliza el mismo objeto `value` mientras no cambien sus dependencias. Si cambia `liga`, `listaLigas`, `loading`, `modoEdicion` o alguna de las funciones incluidas, entonces sí se crea un nuevo `value` y los consumidores reciben la actualización.

En resumen:

- `useMemo` no cambia la lógica funcional del contexto.
- Ayuda a mantener estable la referencia del objeto `value`.
- Reduce renders innecesarios en componentes que consumen el contexto.
- Es especialmente útil cuando el contexto puede ser usado por varias secciones de la app.

En `LigaPage.jsx`, la pantalla queda envuelta por el provider:

```jsx
function LigaPage() {
  return (
    <LigaProvider>
      <LigaPageContent />
    </LigaProvider>
  );
}
```

Luego, cualquier componente hijo puede leer el contexto usando `useLigaContext`.

Por ejemplo, `LigaList.jsx` obtiene la lista y la función de selección:

```jsx
const { listaLigas, seleccionarLiga } = useLigaContext();
```

Y `LigaForm.jsx` obtiene la liga actual, el modo edición y las acciones necesarias:

```jsx
const { liga, actualizarLiga, guardarLiga, doNuevo, modoEdicion } = useLigaContext();
```

## ¿Por qué existe `useLigaContext`?

El archivo `useLigaContext.js` contiene un hook personalizado:

```jsx
export function useLigaContext() {
  const context = useContext(LigaContext);

  if (!context) {
    throw new Error("useLigaContext must be used within a LigaProvider");
  }

  return context;
}
```

Este hook cumple dos objetivos:

- Evita repetir `useContext(LigaContext)` en cada componente.
- Lanza un error claro si un componente intenta usar el contexto fuera de `LigaProvider`.

Esto ayuda a detectar errores de estructura rápidamente durante el desarrollo.

## Flujo actual de datos

El flujo actual queda así:

1. `LigaPage` renderiza `LigaProvider`.
2. `LigaProvider` carga las ligas desde la API.
3. `LigaProvider` guarda en su estado la lista de ligas y la liga actual.
4. `LigaList` lee `listaLigas` desde el contexto.
5. Cuando el usuario toca `Edit`, `LigaList` llama a `seleccionarLiga`.
6. `seleccionarLiga` actualiza la liga actual y activa `modoEdicion`.
7. `LigaForm` lee la liga actual desde el contexto y muestra sus datos.
8. Cuando el usuario edita campos, `LigaForm` llama a `actualizarLiga`.
9. Cuando el usuario guarda, `LigaForm` llama a `guardarLiga`.
10. `guardarLiga` envía los datos a la API y vuelve a cargar la lista.

## Beneficio práctico

El beneficio principal es que el estado de ligas queda centralizado en un solo lugar.

Esto mejora la mantenibilidad porque los componentes visuales ya no necesitan recibir muchas props desde `LigaPage`. Cada componente consume directamente lo que necesita y la lógica de estado queda agrupada en `LigaProvider`.

Este patrón es especialmente útil cuando una funcionalidad crece y varios componentes necesitan compartir la misma información.
