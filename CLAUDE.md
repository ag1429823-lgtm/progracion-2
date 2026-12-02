# CLAUDE.md — Instrucciones y memoria de trabajo

Este archivo concentra las instrucciones, habilidades, recursos y perfil necesarios para trabajar en esta carpeta. Debe leerse **antes** de empezar cualquier tarea y actualizarse cuando se aprenda algo nuevo o cambie una decisión.

---

## 1. Instrucciones generales de trabajo

1. **Leer primero:** revisar este archivo y `bitacora.md` antes de cualquier cambio.
2. **Registrar después:** toda tarea realizada y las actividades de Alex deben anotarse en `bitacora.md`: las tareas en el registro general y las actividades en la sección «Actividades de Alex».
3. **No asumir:** si falta información relevante (stack, requisitos, criterios de aceptación), preguntar antes de implementar.
4. **Cambios mínimos y localizados:** modificar solo lo necesario; no reescribir archivos existentes sin causa.
5. **Trabajo verificable:** al terminar, comprobar que lo creado o modificado funciona (ejecutar pruebas, compilar o validar según corresponda) y reportar el resultado en la bitácora.
6. **Decisiones documentadas:** las decisiones de diseño o arquitectura se escriben aquí, en la sección correspondiente, con su motivo.
7. **Idioma:** documentación y comunicaciones en español, salvo indicación contraria.
8. **Seguridad:** no guardar credenciales, tokens ni datos sensibles en esta carpeta; usar variables de entorno o gestores de secretos.
9. **Explicaciones:** al escribir o explicar código, desglosar línea por línea con lenguaje sencillo, sin dar por sabido JavaScript.

---

## 2. Perfil del programador

- **Nombre:** Alex.
- **Rol declarado:** desarrollador **backend** (meta a largo plazo).
- **Nivel actual:** HTML básico/intermedio; JavaScript inicial.
- **Enfoque de aprendizaje:** partir de lo que ya conoce en HTML y explicar JavaScript desde cero.
- **Preferencias:** explicaciones **línea por línea**, en lenguaje claro y con ejemplos pequeños que se puedan entender.
- **Pendiente de completar:** stack concreto (lenguajes, framework, base de datos) y herramientas de trabajo.

> Ajustar siempre el nivel de detalle a Alex: no dar por supuestos conceptos de JavaScript y confirmar la comprensión antes de avanzar.

---

## 3. Habilidades y conocimientos

- No domino mucho el tema y mi conosimiento es basico 

### Habilidades confirmadas
- HTML: nivel básico/intermedio (Alex lo domina "más o menos").
- Backend: rol declarado como objetivo, sin stack concreto todavía.

### Habilidades en aprendizaje o por validar
- JavaScript: nivel inicial; explicar cada línea y cada concepto nuevo.

### Cómo documentar un aprendizaje nuevo
Añadir una entrada con: **tema**, **qué se aprendió**, **cuándo se usó** y **enlace o ejemplo de referencia**.

### Skills disponibles en el entorno
- `opencode`: consultar para cualquier duda sobre OpenCode (configuración, agentes, comandos, MCP, modelos, plugins).
- `report`: usar para reportar incidencias de OpenCode recopilando diagnósticos y usando GitHub CLI.
- `browser`: usar para navegar, leer páginas, rellenar formularios, tomar capturas y revisar logs del navegador integrado.

**Regla:** cargar el skill con la herramienta `skill` antes de usar sus herramientas; en particular, cargar `browser` antes del primer tool call del navegador.

---

## 4. Recursos del trabajo

Lugares, comandos y material de consulta para esta carpeta.

### Estructura actual
| Ruta | Contenido |
|---|---|
| `bitacora.md` | Registro cronológico de tareas y decisiones. |
| `CLAUDE.md` | Este archivo: instrucciones, perfil, habilidades y recursos. |
| `index.html` | Playground de JavaScript aislado: editor, salida y ejecución en sandbox. |
| `ejercicio.html` | Ejercicio de DOM con `crearItem`, `llenarLista` y `tablaDeNotas`, con datos de ejemplo. |
| `practicas-js/` | Prácticas de JavaScript de Alex, organizadas en subcarpetas. |
| `ejercicio2.html` | Funciones `alternarTema`, `mostrarOcultar` y `dato`, con botones de prueba. |
| `ejercicio3.html` | Contador que no baja de 0, botón de tema y botón de detalle; reutiliza las funciones de `ejercicio2.html`. |
| `ejercicio3.js` | JavaScript del ejercicio 3, separado del HTML. |

### Enlaces y referencias
- *Pendiente: añadir documentación de APIs, repositorios, librerías o guías que se usen en el proyecto.*

### Comandos útiles
- Git incluido con GitHub Desktop: `C:\Users\ag142\AppData\Local\GitHubDesktop\app-3.6.10\resources\app\git\cmd\git.exe` (la ruta cambia si se actualiza la app).
- Repositorio remoto: https://github.com/ag1429823-lgtm/progracion-2
- Subir cambios:
  ```
  git add .
  git commit -m "descripción del cambio"
  git push
  ```

### Variables y configuración
- *Pendiente: listar variables de entorno necesarias (sin incluir sus valores sensibles).*

---

## 5. Convenciones previstas

- **Nombres de archivos:** en minúsculas y con guiones si son varias palabras (por ejemplo, `api-client.ts`).
- **Documentación:** en español, con ejemplos prácticos cuando sea útil.
- **Cambios:** siempre acompañados de su entrada en la bitácora.
- **Errores:** si algo falla, registrar el error, la causa y la solución aplicada en la sección de habilidades o en la bitácora.

---

## 6. Flujo de trabajo

1. Leer `CLAUDE.md` y la última entrada de `bitacora.md`.
2. Confirmar el alcance de la tarea con el programador si no está claro.
3. Implementar el cambio siguiendo las convenciones de esta carpeta.
4. Verificar el resultado.
5. Actualizar `CLAUDE.md` (aprendizajes, skills, recursos o decisiones) y escribir la entrada correspondiente en `bitacora.md`.

---

## 7. Historial de este archivo

| Fecha | Cambio |
|---|---|
| 2026-11-25 | Creación inicial con instrucciones, perfil (desarrollador backend), habilidades, recursos y flujo de trabajo. Campos pendientes de confirmación marcados explícitamente. |
| 2026-11-25 | Verificación del archivo: se añadió la sección de skills disponibles y se corrigieron erratas. |
| 2026-11-25 | Referencias actualizadas tras renombrar `BITACORA.md` a `bitacora.md`. |
| 2026-11-25 | Perfil actualizado con el nombre Alex, su nivel (HTML básico/intermedio, JS inicial) y su preferencia de explicaciones línea por línea. |
| 2026-11-30 | Se añadió la obligación de registrar las actividades de Alex en la sección «Actividades de Alex» de `bitacora.md`. |
| 2026-11-30 | Se añadió `ejercicio.html` a los recursos de la carpeta. |
| 2026-12-01 | Proyecto publicado en GitHub y comandos de Git documentados. |
| 2026-12-01 | Se añadieron las prácticas de JavaScript en `practicas-js/`. |
| 2026-12-01 | Se añadió `ejercicio2.html` con las tres funciones que cambian la página. |
| 2026-12-01 | Se añadió `ejercicio3.html` con contador, tema y detalle. |
| 2026-12-01 | El JavaScript de `ejercicio3` se separó en `ejercicio3.js`. |
