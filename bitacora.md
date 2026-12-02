# Bitácora de trabajo

Registro cronológico de todas las tareas, decisiones y cambios realizados en esta carpeta.

**Propósito:** mantener un historial consultable que permita saber qué se hizo, por qué y con qué resultado, sin depender de la memoria de una sesión de trabajo.

**Convenciones:**
- Una entrada por tarea o bloque de trabajo.
- Las entradas más recientes van arriba.
- Formato de fecha: `YYYY-MM-DD`.
- Si una tarea queda inconclusa, indicar el motivo y el siguiente paso.

---

## Plantilla de entrada

```markdown
### [YYYY-MM-DD] — Título breve de la tarea

- **Motivo:** por qué surgió este trabajo.
- **Acciones realizadas:** qué se hizo, de forma concreta.
- **Archivos afectados:** rutas de los archivos creados o modificados.
- **Resultado:** qué se consiguió (o qué quedó pendiente).
- **Siguiente paso:** si aplica, qué continúa después.
```

---

## Actividades de Alex

Registro de lo que Alex practica, aprende o intenta, separado del detalle técnico de cada tarea.

### Antecedentes

- HTML: nivel básico/intermedio declarado por Alex.
- JavaScript: nivel inicial declarado por Alex.
- Recurso disponible para practicar: `index.html` (playground de JavaScript de esta carpeta).

| Fecha | Actividad | Estado |
|---|---|---|
| 2026-11-30 | Ejercicio de DOM: `crearItem`, `llenarLista` y `tablaDeNotas` | En curso |
| 2026-12-01 | Publicación del proyecto en GitHub (`Progracion-2`) | Terminada |
| 2026-12-01 | Organización y publicación de las prácticas de JavaScript (carpetas 1, 3 y 4) | Terminada |
| 2026-12-01 | Ejercicio de funciones: tema, mostrar/ocultar y `data-*` | En curso |
| 2026-12-01 | Ejercicio de contador, tema y detalle (`ejercicio3.html` y `ejercicio3.js`) | Terminada |

Para añadir una actividad, copia esta línea y cambia los datos:
`| YYYY-MM-DD | Descripción breve | En curso / Terminada |`

---

## Registro

### [2026-12-01] — Creación de `ejercicio3.html`

- **Motivo:** Alex pidió el código del ejercicio de contador, tema y detalle.
- **Acciones realizadas:** se creó `ejercicio3.html` con un contador que no baja de 0, el botón de tema que reutiliza `alternarTema()` y el botón de detalle que reutiliza `mostrarOcultar(id)`.
- **Archivos afectados:** `ejercicio3.html`, `ejercicio3.js`, `bitacora.md`, `CLAUDE.md`.
- **Resultado:** archivo listo para abrir en el navegador y probar los tres botones.
- **Siguiente paso:** ninguna pendiente.

### [2026-12-01] — Creación de `ejercicio2.html`

- **Motivo:** Alex pidió el código del ejercicio de las tres funciones que cambian la página.
- **Acciones realizadas:** se creó `ejercicio2.html` con `alternarTema`, `mostrarOcultar` y `dato`, más botones y una salida para probarlas.
- **Archivos afectados:** `ejercicio2.html`, `bitacora.md`, `CLAUDE.md`.
- **Resultado:** archivo listo para abrir en el navegador y probar los tres casos.
- **Siguiente paso:** verificar en el navegador y ajustar el valor por defecto de `dato` si el ejercicio indica otro.

### [2026-12-01] — Carpeta 4 de prácticas agregada

- **Motivo:** Alex pidió subir las carpetas 4, 3 y 1.
- **Acciones realizadas:** se sincronizaron las carpetas `1`, `(3)` y `(4)`; las dos primeras ya estaban subidas y la carpeta `(4)` se añadió con sus tres archivos (commit `94fda2a`).
- **Archivos afectados:** `practicas-js/(4)/` (`4 semana.js`, `scripts5.js`, `viernes.js`).
- **Resultado:** las tres carpetas están publicadas en el repositorio.
- **Siguiente paso:** ninguna pendiente.

### [2026-12-01] — Prácticas de JavaScript añadidas al repositorio

- **Motivo:** Alex pidió buscar y subir la carpeta «Nueva carpeta» del escritorio, que contiene sus prácticas de JavaScript.
- **Acciones realizadas:** se copió el contenido a `practicas-js/` dentro del proyecto y se subió al repositorio `Progracion-2` (commit `69db1cf`).
- **Archivos afectados:** `practicas-js/` (6 archivos `.js` en las subcarpetas `1` y `(3)`).
- **Resultado:** prácticas publicadas en https://github.com/ag1429823-lgtm/progracion-2/tree/main/practicas-js.
- **Siguiente paso:** corregir los errores de sintaxis que tienen algunos archivos cuando Alex quiera practicar.

### [2026-12-01] — Publicación del proyecto en GitHub

- **Motivo:** Alex pidió subir los trabajos a GitHub.
- **Acciones realizadas:** se inicializó el repositorio local en `main`, se hizo el primer commit, se configuró el gestor de credenciales de GitHub Desktop y se subió el proyecto al repositorio público `Progracion-2`.
- **Archivos afectados:** todos los de la carpeta (commit `5e00199`).
- **Resultado:** proyecto publicado en https://github.com/ag1429823-lgtm/progracion-2; rama `main` sincronizada.
- **Siguiente paso:** para futuros cambios, usar `git add`, `git commit` y `git push` (ver comandos en `CLAUDE.md`).

### [2026-11-30] — Creación de `ejercicio.html` para probar el código

- **Motivo:** Alex pidió un archivo HTML para ejecutar el ejercicio de DOM en el navegador.
- **Acciones realizadas:** se creó `ejercicio.html` con las funciones `crearItem`, `llenarLista` y `tablaDeNotas`, una lista de ejemplo y una tabla de alumnos; se añadieron estilos mínimos para distinguir las filas reprobadas.
- **Archivos afectados:** `ejercicio.html`, `bitacora.md`, `CLAUDE.md`.
- **Resultado:** archivo listo para abrir con doble clic y ver el resultado.
- **Siguiente paso:** que Alex lo abra y practique modificando los datos.

### [2026-11-30] — Registro de antecedentes de Alex

- **Motivo:** Alex pidió incluir también lo trabajado antes de empezar el registro de actividades.
- **Acciones realizadas:** se añadió el apartado «Antecedentes» con su nivel declarado de HTML y JavaScript y el recurso disponible para practicar.
- **Archivos afectados:** `bitacora.md`.
- **Resultado:** la bitácora refleja el punto de partida de Alex, sin inventar fechas ni actividades no confirmadas.
- **Siguiente paso:** registrar cada actividad nueva en la tabla.

### [2026-11-30] — Corrección de la bitácora y nueva sección de actividades

- **Motivo:** Alex no veía registradas sus actividades; abría un `BITACORA.md` vacío que estaba en la carpeta antigua de Documentos.
- **Acciones realizadas:** se eliminó ese archivo vacío (0 bytes), se confirmó que la bitácora real está en el escritorio y se añadió la sección «Actividades de Alex» con la actividad de hoy.
- **Archivos afectados:** `bitacora.md`, `CLAUDE.md`.
- **Resultado:** una sola bitácora, con las tareas y las actividades de Alex visibles.
- **Siguiente paso:** registrar cada actividad nueva en la sección correspondiente.

### [2026-11-30] — Ayuda con ejercicio de DOM (tres funciones con `createElement`)

- **Motivo:** Alex pidió ayuda con una imagen que contiene un ejercicio de JavaScript y explicación línea por línea.
- **Acciones realizadas:** el modelo no puede ver imágenes directamente; se extrajo el texto con el OCR de Windows y se preparó una solución explicada línea por línea para `crearItem`, `llenarLista` y `tablaDeNotas`.
- **Archivos afectados:** ninguno dentro de la carpeta (solo el archivo temporal de OCR).
- **Resultado:** solución propuesta pendiente de confirmación del texto exacto del ejercicio, en especial la estructura de `alumnos`.
- **Siguiente paso:** ajustar el código si Alex confirma otros nombres de campos o requisitos.

### [2026-11-25] — Actualización del perfil del programador

- **Motivo:** Alex compartió su nombre, su nivel de experiencia y cómo prefiere que se le explique el código.
- **Acciones realizadas:** se actualizó `CLAUDE.md` con su nombre, nivel (HTML básico/intermedio, JavaScript inicial), preferencia de explicaciones línea por línea y la regla correspondiente en las instrucciones generales.
- **Archivos afectados:** `CLAUDE.md`, `bitacora.md`.
- **Resultado:** el perfil refleja ya quién es y cómo acompañarlo; sigue pendiente el stack concreto.
- **Siguiente paso:** aplicar este estilo de explicación en todo el trabajo posterior.

### [2026-11-25] — Traslado de `programacion 2` al escritorio

- **Motivo:** el programador pidió tener la carpeta en su escritorio para acceder directamente a ella.
- **Acciones realizadas:** se movió la carpeta completa desde `Documentos\Proyecto predeterminado` hasta `C:\Users\ag142\OneDrive\Desktop\programacion 2`.
- **Archivos afectados:** `programacion 2` (con `bitacora.md`, `CLAUDE.md` e `index.html`).
- **Resultado:** carpeta verificada en el escritorio con los tres archivos dentro.
- **Siguiente paso:** trabajar desde la nueva ubicación.

### [2026-11-25] — Traslado de todos los archivos a `programacion 2`

- **Motivo:** el programador pidió una carpeta nueva con ese nombre para guardar todo el trabajo.
- **Acciones realizadas:** se creó la carpeta `programacion 2` y se movieron los tres archivos de la carpeta anterior; las referencias relativas entre archivos siguen siendo válidas.
- **Archivos afectados:** `bitacora.md`, `CLAUDE.md`, `index.html`.
- **Resultado:** la carpeta contiene los tres archivos y la anterior queda vacía.
- **Siguiente paso:** continuar el trabajo dentro de `programacion 2`.

### [2026-11-25] — Renombrado de `BITACORA.md` a `bitacora.md`

- **Motivo:** el programador pidió el archivo con el nombre en minúsculas.
- **Acciones realizadas:** se renombró el archivo conservando íntegramente su contenido y se actualizaron las referencias en `CLAUDE.md`.
- **Archivos afectados:** `bitacora.md`, `CLAUDE.md`.
- **Resultado:** el archivo se llama `bitacora.md` y mantiene todo el historial previo.
- **Siguiente paso:** ninguno pendiente por esta tarea.

### [2026-11-25] — Revisión de `BITACORA.md` y `CLAUDE.md`

- **Motivo:** asegurar que ambos archivos de referencia estuvieran completos y listos antes de continuar el trabajo.
- **Acciones realizadas:** se verificó su contenido; se añadió en `CLAUDE.md` la sección de skills disponibles (`opencode`, `report`, `browser`) y su regla de uso, y se corrigieron erratas menores.
- **Archivos afectados:** `CLAUDE.md`, `BITACORA.md`.
- **Resultado:** archivos completos; siguen pendientes el stack, las preferencias y la identidad del programador.
- **Siguiente paso:** completar esos datos cuando el programador los confirme.

### [2026-11-25] — Playground de JavaScript en `index.html`

- **Motivo:** crear un entorno de prueba de código JS sin dependencias para experimentar de forma aislada.
- **Acciones realizadas:** se creó `index.html` con editor, ejecución por botón/Ctrl+Enter, captura de `console` y errores, y ejecución en `iframe sandbox` mediante `postMessage`.
- **Archivos afectados:** `index.html`.
- **Resultado:** archivo único creado; pendiente de validación en navegador.
- **Siguiente paso:** usar el playground y registrar cualquier ajuste que surja.

### [2026-11-25] — Creación de la bitácora y del archivo de instrucciones `CLAUDE.md`

- **Motivo:** preparar la carpeta antes de iniciar cualquier trabajo, dejando definidos el registro de actividades y las instrucciones, habilidades y recursos de referencia.
- **Acciones realizadas:**
  - Se revisó la carpeta: estaba vacía, sin proyecto previo.
  - Se creó `BITACORA.md` con las convenciones de registro y la primera entrada.
  - Se creó `CLAUDE.md` con instrucciones de trabajo, perfil del programador, habilidades, recursos y flujo previsto.
- **Archivos afectados:** `BITACORA.md`, `CLAUDE.md`.
- **Resultado:** carpeta lista para comenzar. Pendiente de completar en `CLAUDE.md`: stack tecnológico concreto, preferencias de documentación y nombre/identidad a usar.
- **Siguiente paso:** confirmar los datos pendientes del perfil y comenzar con la tarea que se defina.
