# Sprint 5. Desarrollo ágil en equipo y resolución de conflictos

## Semana 13. Scrum, Kanban y ramas

---

### Día 25 - 2 sesiones

---

#### Primera sesión: teoría. De lobos solitarios a equipo de ingeniería: Scrum grupal, tableros Kanban, Story Points y flujo compartido en Git

#### 1. Caso guía en AzaharTech

Jueves 7 de enero de 2027. Son las tres de la tarde en la sede de **AzaharTech** en Castellón de la Plana. Tras las vacaciones de Navidad y el cierre de la primera evaluación, el estudio retoma la actividad con un cambio de escala decisivo: termina la fase individual y arranca oficialmente la **fase grupal** del curso.

**Laia Claramunt** reúne en la sala de operaciones a **Alba Torres**, **Pau Ferrer** y a los **ocho equipos** recién constituidos entre las divisiones **Aula Y** y **Aula L**. En la pizarra digital proyecta el organigrama oficial de proyectos para el segundo trimestre junto con la evolución del sistema de control de acceso del **IES El Caminàs**, que en este **Sprint 5** incorporará estructuras dinámicas en Java (`ArrayList` y `HashMap`):

| División | Equipo | Proyecto asignado | Tamaño | Roles constituidos |
| :---: | :---: | :--- | :---: | :--- |
| **Aula Y** | **Equipo 01** | **Aventura conversacional** | 4 miembros | Coordinador, Portavoz, Responsable material, Secretario |
| **Aula Y** | **Equipo 02** | **Motor de recomendación** | 3 miembros | Coordinador, Portavoz, Secretario |
| **Aula Y** | **Equipo 03** | **Cotizador cloud** | 3 miembros | Coordinador, Portavoz, Secretario |
| **Aula Y** | **Equipo 04** | **Bóveda de contraseñas** | 3 miembros | Coordinador, Portavoz, Secretario |
| **Aula L** | **Equipo 01** | **Cotizador cloud** | 3 miembros | Coordinador, Portavoz, Secretario |
| **Aula L** | **Equipo 02** | **Aventura conversacional** | 4 miembros | Coordinador, Portavoz, Responsable material, Secretario |
| **Aula L** | **Equipo 03** | **Motor de recomendación** | 4 miembros | Coordinador, Portavoz, Responsable material, Secretario |
| **Aula L** | **Equipo 04** | **Simulador de físicas 2D** | 3 miembros | Coordinador, Portavoz, Secretario |

Laia toma la palabra:

> *«Equipo, bienvenidos al Sprint 5. Durante el primer trimestre habéis aprendido a programar, depurar y gestionar ramas en Git trabajando de forma individual. Cada uno era dueño absoluto de su repositorio y nadie más tocaba vuestros archivos.*
>
> *A partir de hoy, en vuestro equipo de **3 o 4 personas**, vais a trabajar **simultáneamente sobre un único repositorio compartido en GitHub**.*
>
> *Si tres o cuatro desarrolladores modifican archivos sin saber qué tarea está atacando cada compañero, quién revisa qué o qué partes faltan por cerrar, el proyecto colapsará en menos de una tarde. Para evitar el choque del paso al trabajo grupal, en AzaharTech apoyamos la colaboración sobre tres pilares:*
> 
> 1. ***Tableros Kanban en GitHub Projects** para dar visibilidad total al avance y limitar el trabajo simultáneo.*  
> 2. ***Estimación relativa con Story Points** para repartir la carga de forma justa entre equipos de 3 y 4 miembros.*  
> 3. ***Flujo de ramas compartidas y Pull Requests** operado visualmente desde IntelliJ IDEA y GitHub para mantener siempre intacta la rama `main».*  

**Alba Torres** asiente: *«Tener roles definidos en el equipo no significa que solo programe uno: en Scrum y Git todos somos desarrolladores que escribimos código en nuestras ramas, pero cada rol aporta un liderazgo concreto para que la maquinaria no se atasque»*.

---

#### 2. El salto del trabajo individual al trabajo colaborativo y reparto de roles

Pasar de un repositorio personal a uno grupal introduce riesgos nuevos que requieren disciplina metodológica:

| Dimensión | Trabajo individual (1.º trimestre) | Trabajo en equipo (2.º trimestre) | Mecanismo ágil de solución |
| :--- | :--- | :--- | :--- |
| **Visibilidad del avance** | Cada estudiante sabe mentalmente qué ha hecho. | Nadie sabe qué está programando su compañero hoy. | **Tablero Kanban** (GitHub Projects) + revisión breve. |
| **Reparto de carga** | Todo el volumen recae sobre una persona. | Desequilibrio entre miembros (sobre todo al comparar equipos de 3 y 4 personas). | **Estimación con Story Points** (Planning Poker). |
| **Integración del código** | Commits y fusiones locales en un único equipo. | 3 o 4 personas editan el mismo proyecto Java a la vez. | **Ramas remotas compartidas** + **Pull Requests**. |
| **Estabilidad de `main`** | Un fallo solo detiene tu propia ejecución. | Un error en `main` bloquea la compilación de todo el equipo. | **`main` protegida**; prohibido desarrollar directo en ella. |

##### Cómo se integran vuestros roles en el flujo ágil y técnico

Todos los integrantes del equipo programan, hacen commits y revisan código. Adicionalmente, cada rol oficial asume una responsabilidad de coordinación en el tablero y el repositorio:

| Rol en el equipo | Equipos | Responsabilidad en Scrum / Kanban y GitHub |
| :--- | :---: | :--- |
| **Coordinador** | Todos (3 y 4 miembros) | Vigila el ritmo del sprint, controla el límite *WIP* del tablero Kanban, modera el *Planning Poker* y evita bloqueos entre tareas dependientes. |
| **Portavoz** | Todos (3 y 4 miembros) | Comunica el estado del equipo, expone las estimaciones en la puesta en común, gestiona dudas funcionales y coordina el turno de *Code Review* en las *Pull Requests*. |
| **Secretario** | Todos (3 y 4 miembros) | Mantiene al día la memoria técnica (`ed/docs/trabajo-equipo.md`), verifica que cada *Issue* tenga descripción clara y comprueba la trazabilidad *Issue ↔ Rama ↔ PR*. |
| **Responsable material** | Equipos de 4 miembros (`Y-01`, `L-02`, `L-03`) | Administra la higiene del repositorio (etiquetas, columnas del tablero Kanban, `.gitignore`, estructura de paquetes) y garantiza que los recursos compartidos estén operativos para los 4 integrantes. *(En equipos de 3 miembros esta función se reparte entre Coordinador y Secretario).* |

---

#### 3. Scrum en equipo y tableros Kanban con GitHub Projects

En Proyecto Intermodular estáis definiendo el **Product Backlog grupal** de vuestro proyecto. En Entornos de Desarrollo trasladamos ese trabajo a la ejecución diaria mediante un **tablero Kanban** alojado en **GitHub Projects**.

```mermaid
flowchart LR
    B["Backlog<br/>(Product Backlog grupal)"] --> T["To Do<br/>(Sprint 5 Backlog)"]
    T --> P["In Progress<br/>(Límite WIP: máx. 1 por miembro)"]
    P --> R["In Review<br/>(Pull Request abierta)"]
    R --> D["Done<br/>(Fusionada en main y verificada)"]
```

##### Reglas operativas del tablero en AzaharTech

1. **Una tarea = un *Issue* con responsable único:** Nada se hace «de palabra». Cada subtarea del Sprint 5 existe como *Issue* en GitHub con un único **Assignee** (aunque dos compañeros puedan ayudarse, uno responde de llevarla a `Done`).
2. **Límite de trabajo en curso (*WIP Limit*):** Máximo **1 tarjeta en `In Progress` por desarrollador** (es decir, máximo 3 en curso en un equipo de 3 miembros y máximo 4 en uno de 4 miembros). Si quieres coger otra tarea, primero termina y pasa a `In Review` la que ya tienes abierta.
3. **Trazabilidad total:** La tarjeta en `In Progress` debe enlazarse con una rama `feature/` concreta y cerrarse automáticamente al aprobarse su *Pull Request* hacia `main`.

---

#### 4. Estimación ágil con Story Points

Estimar tareas en «horas exactas» suele fallar porque cada desarrollador programa a un ritmo distinto. Además, en nuestras aulas conviven equipos de **3 miembros** y equipos de **4 miembros**: un equipo de 4 podrá asumir más **Story Points** totales por sprint que uno de 3, pero el tamaño de cada tarea individual se mide igual en ambos.

$$\text{Story Points} = \text{Complejidad técnica} + \text{Volumen de trabajo} + \text{Incertidumbre / Riesgo}$$

##### Escala de Fibonacci modificada (`1, 2, 3, 5, 8, 13`)

| Puntuación | Nivel de esfuerzo | Ejemplo técnico (caso guía *IES El Caminàs* / proyectos del aula) | Acción recomendada |
| :---: | :--- | :--- | :--- |
| **1 SP** | Trivial y muy conocido. | Crear una clase entidad básica (`Item`, `Usuario`, `RecursoCloud`) o actualizar el `README.md`. | Ejecutar en una sola sesión. |
| **2 SP** | Sencillo, sin incertidumbre. | Implementar una colección `ArrayList` con recorrido `for-each` para listar registros o movimientos. | Tarea ideal para una rama individual. |
| **3 SP** | Moderado, exige validaciones o lógica extra. | Indexar objetos en un `HashMap` por clave única con validación mediante expresión regular. | Asignar a un miembro con revisión cruzada. |
| **5 SP** | Complejo o con varias piezas conectadas. | Algoritmo de cálculo/simulación sobre colecciones dinámicas con control de excepciones y filtros. | Vigilar dependencias con otros miembros. |
| **8+ SP** | Demasiado grande o incierto. | Implementar de golpe toda la lógica central, menús y validaciones del proyecto. | **Dividir obligatoriamente** en subtareas de 2 o 3 SP. |

> **Técnica de *Planning Poker*:** Los 3 o 4 miembros del equipo eligen su puntuación en secreto y la muestran a la vez. Si hay discrepancias grandes (por ejemplo, el Coordinador vota `2` y el Secretario vota `5`), **no se hace la media**: se debate qué complejidad o caso borde ha visto quien votó más alto y se vuelve a votar hasta alcanzar consenso.

---

#### 5. Flujo de ramas compartidas en GitHub desde IntelliJ IDEA

En el Sprint 4 creabas ramas `feature/` locales en tu propio portátil. Ahora cada miembro publica su rama en el **repositorio remoto compartido (`origin`)** para que todo el equipo pueda verla, descargarla o revisarla sin romper `main`.

```mermaid
gitGraph
   commit id: "v0.4.0 Base equipo"
   branch "feature/modelo-base"
   branch "feature/coleccion-hashmap"
   checkout "feature/modelo-base"
   commit id: "feat: clase base (Miembro 1)"
   checkout "feature/coleccion-hashmap"
   commit id: "feat: gestor HashMap (Miembro 2)"
   checkout main
   merge "feature/modelo-base" id: "PR #1 aprobada"
   merge "feature/coleccion-hashmap" id: "PR #2 aprobada"
```

##### Protocolo de oro del equipo antes de tocar código

1. **Sincronizar `main` siempre antes de ramificar.** Ejecutar **Update Project (`Ctrl + T`)** desde `main` para bajar lo último que hayan fusionado tus compañeros.
2. **Una tarjeta = una rama.** Desde `main` al día, crear la rama `feature/nombre-corto` (siempre en minúsculas y con guiones).
3. **Commits atómicos y Push a tu rama.** Confirmar cambios locales (`Ctrl + K`) con Conventional Commits y subir **tu rama** al remoto (`Ctrl + Shift + K` $\rightarrow$ `origin/feature/nombre-corto`).
4. **Pull Request (PR) para entrar en `main`.** Nadie hace push directo a `main`. Se abre una PR en GitHub para que otro compañero revise el cambio antes de fusionar.

---

#### 6. Actividad activa interactiva: «Planning Poker por proyecto» en la pizarra (10 minutos)

Cada uno de los **4 equipos del aula** trabaja durante **10 minutos** sobre **su propio proyecto asignado** preparando la estimación inicial de sus primeras tareas técnicas del Sprint 5 (alineadas con las colecciones dinámicas `ArrayList`/`HashMap` y expresiones regulares de Programación):

| Proyecto del equipo | Tareas candidatas a estimar en el equipo |
| :--- | :--- |
| **Aventura conversacional** *(4 miembros: Y-01, L-02)* | **T1:** Clase `Sala` y `Objeto` base · **T2:** Inventario del jugador con `ArrayList` · **T3:** Mapa de salas conectadas con `HashMap` · **T4:** Motor completo de parser de comandos, combates, mapa y guardado. |
| **Motor de recomendación** *(3 miembros Y-02 / 4 miembros L-03)* | **T1:** Clase `Contenido` y `Usuario` · **T2:** Catálogo de ítems en `ArrayList` · **T3:** Historial de valoraciones por usuario en `HashMap` · **T4:** Sistema completo de filtrado, afinidad, ranking y estadísticas. |
| **Cotizador cloud** *(3 miembros Y-03, L-01)* | **T1:** Clase `ServicioCloud` (CPU, RAM, región) · **T2:** Catálogo de instancias en `ArrayList` · **T3:** Tarifas por proveedor indexadas en `HashMap` · **T4:** Cotizador completo con descuentos, comparativa multi-nube y exportación. |
| **Bóveda de contraseñas** *(3 miembros: Y-04)* | **T1:** Clase `EntradaCredencial` · **T2:** Validación de fortaleza con regex · **T3:** Almacén de credenciales por servicio en `HashMap` · **T4:** Bóveda completa con cifrado, auditoría, generador y respaldo. |
| **Simulador de físicas 2D** *(3 miembros: L-04)* | **T1:** Clase `Vector2D` y `Cuerpo` · **T2:** Lista activa de cuerpos en escena con `ArrayList` · **T3:** Registro de fuerzas/materiales por identificador en `HashMap` · **T4:** Motor completo de colisiones, gravedad, rozamiento y renderizado. |

*Dinámica cronometrada:*

1. **Planning Poker interno (5 min).** Moderados por el **Coordinador**, todos los miembros votan los Story Points (`1, 2, 3, 5, 8, 13`) de sus 4 tareas y detectan qué tarea (`T4`) debe dividirse por superar los 8 SP.
2. **Mapa de ramas y roles (2 min).** El **Secretario** anota qué miembro se queda cada una de las primeras tareas (`T1`..`T3`, o una subtarea dividida en equipos de 4) y qué nombre de rama `feature/...` le corresponde.
3. **Puesta en común (3 min).** El **Portavoz** de cada equipo sale a la pizarra para exponer su estimación más debatida y validar los nombres de rama con todo el aula.

---

#### Segunda sesión: dojo de herramientas y katas

> **Dinámica del dojo de entrenamiento:**
>
> * La **Kata 1 es obligatoria** para los 8 equipos: configura el tablero Kanban oficial de tu equipo en GitHub Projects, sincroniza el repositorio grupal en IntelliJ IDEA y publica una rama `feature/` por cada miembro en `origin`.
> * Las **Katas 2 y 3 son optativas y de ampliación**: entrenan el registro de Story Points, la auditoría de ramas remotas en *Git Log* y la apertura de *Pull Requests* con revisión cruzada entre compañeros.
>
> ```mermaid
> flowchart LR
>     GH["GitHub Projects<br/>(Tablero Equipo + Issues)"] --> IJ1["IntelliJ: Ctrl + T<br/>(Update main)"]
>     IJ1 --> IJ2["Widget Git: New Branch<br/>(feature/...)"]
>     IJ2 --> IJ3["Ctrl + K (Commit)<br/>Ctrl + Shift + K (Push rama)"]
>     IJ3 --> PR["GitHub: Pull Request<br/>(In Review)"]
> ```

---

##### Kata 1 · Obligatoria (cinturón blanco / nivel base). Tablero Kanban del equipo en GitHub Projects y primera rama compartida por integrante

* **Objetivo:** poner en marcha el repositorio compartido del equipo con trazabilidad desde GitHub Projects hasta IntelliJ IDEA usando únicamente herramientas gráficas.
* **Misión en equipo:**
    1. **Clonar y verificar `main`.** Todos los miembros clonan el repositorio grupal del equipo en IntelliJ IDEA (**File ➔ New ➔ Project from Version Control...**) y comprueban en el widget de Git que están en **`main`**.
    2. **Sincronización previa obligatoria.** Cada integrante pulsa **`Ctrl + T`** (*Git ➔ Update Project...*) para partir exactamente desde la misma base.
    3. **Crear el tablero Kanban del equipo.** En la pestaña **Projects** del repositorio en GitHub, cread un tablero con plantilla **Board** nombrado según vuestra aula y equipo (por ejemplo: `Aula Y - Equipo03 - Cotizador cloud` o `Aula L - Equipo02 - Aventura conversacional`) con 4 columnas: **`To Do`**, **`In Progress`**, **`In Review`** y **`Done`**. *(En equipos de 4 miembros, el **Responsable material** lidera la creación de la estructura; en los de 3, el **Coordinador**).*
    4. **Abrir 1 Issue por miembro.** Cread tantos *Issues* en `To Do` como integrantes tenga vuestro equipo (**3 Issues** en equipos de 3 miembros; **4 Issues** en `Y-01`, `L-02` y `L-03`), eligiendo tareas iniciales independientes para no pisaros desde el minuto 1 (por ejemplo: clase modelo base, colección `ArrayList`, mapa `HashMap`, validador con expresiones regulares). Cada miembro se autoasigna su *Issue* y mueve su tarjeta a **`In Progress`**.
    5. **Crear tu rama en IntelliJ IDEA.** Haz clic en el widget de Git ➔ **`main`** ➔ **New Branch...** ➔ escribe el nombre de tu rama (por ejemplo: `feature/catalogo-cloud`, `feature/boveda-hashmap`, `feature/inventario-arraylist`, `feature/motor-fisicas-cuerpos`, `feature/recomendador-historial`) ➔ marca **Checkout branch** ➔ **Create**.
    6. **Primer avance técnico.** Crea o edita la clase Java asignada a tu tarea en `src/main/java/...` (incluyendo un comentario Javadoc inicial que indique el propósito de la clase).
    7. **Commit y Push de tu rama.** Pulsa **`Ctrl + K`**, selecciona únicamente tu archivo, escribe un mensaje con Conventional Commits (por ejemplo: `feat(model): creada clase base ServicioCloud para cotizador`) y confirma con **Commit**. Después pulsa **`Ctrl + Shift + K`** (*Push*), verifica que el destino remoto es **`origin/feature/...`** (nunca `origin/main`) y pulsa **Push**.

| Verificación tras la Kata 1 | Equipos de 3 miembros (`Y-02, Y-03, Y-04, L-01, L-04`) | Equipos de 4 miembros (`Y-01, L-02, L-03`) |
| :--- | :--- | :--- |
| **Tablero Kanban** | 3 tarjetas asignadas en `In Progress` (1 por miembro). | 4 tarjetas asignadas en `In Progress` (1 por miembro). |
| **Ramas en `origin`** | 3 ramas `feature/...` distintas publicadas en GitHub. | 4 ramas `feature/...` distintas publicadas en GitHub. |
| **Rama `main`** | Intacta y compilable, sin commits directos de desarrollo. | Intacta y compilable, sin commits directos de desarrollo. |

---

##### Kata 2 · Optativa (cinturón marrón / nivel avanzado). Estimación en Story Points, vínculo Issue–Rama y auditoría remota en *Git Log*

* **Objetivo:** dar visibilidad cuantitativa al esfuerzo del sprint y comprobar en tiempo real qué están haciendo los demás miembros del equipo desde IntelliJ.
* **Misión:**
    1. En **GitHub Projects**, añadid un campo numérico llamado `Story Points` (o etiquetas `SP: 1`, `SP: 2`, `SP: 3`, `SP: 5`) y registrad la puntuación consensuada en la sesión teórica en cada *Issue* del equipo.
    2. Dentro de cada *Issue* en GitHub, utilizad el panel lateral **Development** para vincular manualmente su rama `origin/feature/...`.
    3. En IntelliJ IDEA, abre la herramienta **Git ➔ Log** (`Alt + 9`) y pulsa el icono **Fetch All Remotes** (flecha azul hacia abajo).
    4. Inspecciona el grafo visual: comprueba que aparecen las 3 o 4 ramas `origin/feature/...` de todo tu equipo partiendo del mismo punto de `origin/main` y haz clic sobre el commit de un compañero para revisar qué archivos ha añadido o modificado.

---

##### Kata 3 · Optativa (cinturón negro / «hacker AzaharTech»). Apertura de *Pull Request* y revisión visual cruzada

* **Objetivo:** preparar la integración segura hacia `main` aplicando revisión por pares (*Code Review*) antes de fusionar.
* **Misión:**
    1. Cuando tu tarea inicial esté lista para revisión, ve a GitHub ➔ **Pull requests** ➔ **New pull request** (`base: main` $\leftarrow$ `compare: feature/tu-rama`).
    2. En la descripción escribe `Closes #N` (siendo `N` el número de tu *Issue*) y resume brevemente los cambios realizados.
    3. Asigna como **Reviewer** a otro compañero de tu equipo (coordinado por el **Portavoz** para que nadie se quede sin revisor) y pulsa **Create pull request**.
    4. Mueve tu tarjeta del Kanban de `In Progress` a **`In Review`**.
    5. **Auditoría en IntelliJ:** Quien actúa como revisor despliega el widget de Git, selecciona la rama remota de su compañero (`origin/feature/...`) y pulsa **Compare with Current** para revisar línea a línea sus cambios en el *Diff Viewer* antes de aprobar la PR en GitHub.

---

#### Entregables de la sesión

Al finalizar el Día 25, cada equipo debe reflejar su organización en GitHub Projects y subir el primer apartado de la memoria técnica del Sprint 5 en **`ed/docs/trabajo-equipo.md`**:

```mermaid
flowchart TD
    subgraph Entregable["Entregables del Día 25"]
        E1["GitHub Projects: Tablero Kanban con 3 o 4 Issues y Story Points"]
        E2["Ramas remotas origin/feature/... publicadas por cada miembro"]
        E3["ed/docs/trabajo-equipo.md (Apartado 1)"]
        E4["Commit y Push visual hacia la rama de trabajo (Ctrl + K / Ctrl + Shift + K)"]
    end
    E1 --> E4
    E2 --> E4
    E3 --> E4
```

| Elemento en el proyecto | Contenido técnico aportado | Operación gráfica en IntelliJ IDEA / GitHub |
| :--- | :--- | :--- |
| **Tablero GitHub Projects** | Columnas Kanban configuradas, 1 *Issue* asignado por integrante (3 o 4 según equipo), Story Points y estado actualizado (`In Progress` / `In Review`). | Gestión visual en la pestaña **Projects** del repositorio compartido. |
| **Ramas en `origin`** | Una rama `feature/...` por miembro creada desde `main` actualizada, con avance inicial y `main` intacta. | `Ctrl + T` (Update) ➔ Widget Git (**New Branch...**) ➔ `Ctrl + K` ➔ `Ctrl + Shift + K`. |
| **`ed/docs/trabajo-equipo.md`** | **Apartado 1.** Identificación del aula, equipo, roles oficiales, reparto inicial en Kanban con Story Points y protocolo compartido. | Edición de Markdown (coordinada por el **Secretario**) ➔ `Ctrl + K` ➔ **Commit and Push...** |

##### Plantilla obligatoria a incorporar en `ed/docs/trabajo-equipo.md`:

> *Nota: El **Secretario** coordina la creación/actualización inicial de este documento en una rama dedicada (por ejemplo `feature/docs-organizacion-equipo`) o junto al acuerdo inicial del equipo, adaptando las filas a **3 o 4 miembros** según corresponda.*

```markdown
# Memoria Técnica - Sprint 5: Desarrollo ágil en equipo y resolución de conflictos

## Apartado 1: Organización ágil, roles, tablero Kanban, Story Points y flujo de ramas compartidas

### 1. Identificación del equipo y proyecto seleccionado
- **Aula y Equipo:** `[Aula Y / Aula L] - [Equipo 01 / 02 / 03 / 04]`
- **Proyecto asignado:** `[Aventura conversacional / Motor de recomendación / Cotizador cloud / Bóveda de contraseñas / Simulador de físicas 2D]`
- **Tamaño del equipo:** `[3 miembros / 4 miembros]`
- **Enlace al tablero Kanban (GitHub Projects):** `[URL del tablero del equipo]`

### 2. Estructura de roles del equipo
| Miembro | Rol oficial en el equipo | Usuario de GitHub | Responsabilidad en el flujo ágil y técnico |
| :--- | :--- | :--- | :--- |
| `[Nombre 1]` | **Coordinador** | `@usuario1` | Control de límites WIP, ritmo del sprint y moderación de Planning Poker. |
| `[Nombre 2]` | **Portavoz** | `@usuario2` | Comunicación del equipo y coordinación de turnos de Code Review en PRs. |
| `[Nombre 3]` | **Secretario** | `@usuario3` | Documentación en `ed/docs/trabajo-equipo.md` y trazabilidad Issue–Rama–PR. |
| `[Nombre 4 (si aplica)]` | **Responsable material** | `@usuario4` | Higiene del repositorio, etiquetas del tablero Kanban y recursos compartidos. |

### 3. Reparto inicial del Sprint 5 y estimación en Story Points
| ID Issue | Tarea / Historia técnica | Responsable | Story Points | Rama asignada (`feature/...`) | Estado Kanban |
| :---: | :--- | :--- | :---: | :--- | :--- |
| `#1` | `[Descripción de tarea inicial 1]` | `[Nombre 1]` | `[1/2/3/5]` | `feature/[nombre-tarea-1]` | `In Progress` |
| `#2` | `[Descripción de tarea inicial 2]` | `[Nombre 2]` | `[1/2/3/5]` | `feature/[nombre-tarea-2]` | `In Progress` |
| `#3` | `[Descripción de tarea inicial 3]` | `[Nombre 3]` | `[1/2/3/5]` | `feature/[nombre-tarea-3]` | `In Progress` |
| `#4` *(solo equipos de 4)* | `[Descripción de tarea inicial 4]` | `[Nombre 4]` | `[1/2/3/5]` | `feature/[nombre-tarea-4]` | `In Progress` |

### 4. Protocolo de trabajo colaborativo adoptado
- **Sincronización previa:** Uso obligatorio de *Update Project* (`Ctrl + T`) en `main` antes de abrir una nueva rama.
- **Límite WIP:** Máximo 1 tarjeta en `In Progress` de forma simultánea por cada integrante.
- **Protección de `main`:** Ningún integrante realiza commits o push directos sobre `main`; toda integración entra por *Pull Request* revisada por un compañero.
```

##### Pasos visuales paso a paso en IntelliJ IDEA para subir `ed/docs/trabajo-equipo.md`:

1. **Verificar la rama activa.** Comprueba en el widget de Git que estás en tu rama **`feature/...`** (nunca en `main`).
2. **Abrir el panel de confirmación.** Pulsa **`Ctrl + K`** (o pestaña lateral **Commit** / `Alt + 0`).
3. **Auditoría visual previa.** Marca `ed/docs/trabajo-equipo.md` y haz doble clic para verificar en el *Diff Viewer* que figuran el aula, el equipo, los roles reales y el enlace al tablero de GitHub Projects.
4. **Mensaje convencional.** Escribe:
   `docs(agile): creado trabajo-equipo.md con roles, kanban y story points`
5. **Confirmar y publicar en `origin`.** Pulsa la flecha junto a **Commit** ➔ **Commit and Push...** (`Ctrl + Alt + K`), confirma que el destino remoto es `origin/feature/...` y pulsa **Push**.

---

### Día 26 - 1 sesión

> **Formato de sesión única (55 minutos):** En esta sesión combinamos una píldora teórica ágil (**20 min**) con un taller práctico guiado en equipo (**30 min**) y el cierre documental (**5 min**) para completar por primera vez el circuito completo del tablero Kanban hasta **`Done`**.

---

#### 1. Caso guía en AzaharTech: «El código no existe hasta que está en `main`» (5 min)

Viernes por la mañana en **AzaharTech**. Ayer, en la sesión del Día 25, los **8 equipos** de **Aula Y** y **Aula L** crearon sus tableros Kanban y publicaron sus primeras ramas `feature/...` en GitHub. Sin embargo, al abrir la rama `main` de cualquiera de los proyectos (*Aventura conversacional*, *Motor de recomendación*, *Cotizador cloud*, *Bóveda de contraseñas* o *Simulador de físicas 2D*), ocurre algo curioso: **todavía no hay nada integrado**. Cada clase vive aislada en la rama de su autor.

**Pau Ferrer** proyecta el grafo de ramas de uno de los equipos y lanza la advertencia del día:

> *«En desarrollo profesional, un código que se queda en una rama `feature/` durante días es código invisible para el resto del equipo. Hoy vamos a cerrar el círculo por primera vez: haremos una **Daily Scrum** exprés mirando el tablero Kanban, aplicaremos **revisión cruzada (Code Review)** sobre las Pull Requests de vuestros compañeros, las integraremos de forma segura en **`main`** y sincronizaremos todos los ordenadores del equipo para comprobar que el proyecto compila unido».*

**Alba Torres** añade: *«Además, aprenderéis la regla de higiene más olvidada en los equipos novatos: qué hay que hacer **justo después** de pulsar el botón verde de Merge para no arrastrar ramas fantasma ni desactualizar vuestro IntelliJ».*

---

#### 2. Píldora teórica: Daily Scrum, Code Review y ciclo post-fusión (15 min)

##### 2.1. La *Daily Scrum* mirando el tablero de derecha a izquierda

En Scrum, la **Daily Scrum** es una reunión diaria breve (máximo 15 minutos en empresa; **5 minutos** en el aula) en la que el equipo sincroniza su trabajo respondiendo a tres preguntas:

1. **¿Qué avancé desde la última sesión?**
2. **¿Qué voy a hacer hoy?**
3. **¿Tengo algún bloqueo o dependencia con otro compañero?**

> **Regla de oro de Kanban (`Walk the Board`):** En lugar de hablar por turnos aleatorios, el **Coordinador** recorre el tablero **de derecha a izquierda**: primero **`In Review`** (para desatascar cuanto antes las Pull Requests pendientes de aprobar), luego **`In Progress`** y por último **`To Do`**. Priorizar terminar lo empezado vale más que empezar tareas nuevas.

##### 2.2. *Code Review* (revisión por pares): qué revisar antes de aprobar

Ningún desarrollador debe autoaprobar su propia *Pull Request*. En AzaharTech aplicamos una **rueda de revisión cruzada** adaptada al tamaño de cada equipo:

| Tamaño de equipo | Equipos | Rueda de revisión (*Code Review*) |
| :---: | :--- | :--- |
| **3 miembros** | `Y-02`, `Y-03`, `Y-04`, `L-01`, `L-04` | **Coordinador** ➔ revisa a **Portavoz** ➔ revisa a **Secretario** ➔ revisa a **Coordinador** |
| **4 miembros** | `Y-01`, `L-02`, `L-03` | **Coordinador** ➔ revisa a **Portavoz** ➔ revisa a **Resp. material** ➔ revisa a **Secretario** ➔ revisa a **Coordinador** |

Antes de pulsar **Approve** en GitHub, quien revisa comprueba cuatro puntos esenciales:

1. **Trazabilidad.** La PR incluye `Closes #N` en su descripción para cerrar automáticamente el *Issue* vinculado.
2. **Alcance limpio.** La PR modifica únicamente los archivos de su tarea (no hay ficheros temporales `.idea/` o cambios ajenos colados).
3. **Calidad y estilo.** Nombres de clases/métodos claros en Java, uso correcto de estructuras (`ArrayList`, `HashMap`, validaciones) y comentario Javadoc inicial.
4. **Compilación.** El código no introduce errores sintácticos evidentes ni rompe las firmas acordadas con el equipo.

##### 2.3. El ciclo completo *PR ➔ Merge ➔ Done ➔ Sync*

Integrar una rama en `main` no termina al pulsar **Merge** en el navegador. Todo el equipo debe completar la sincronización local en IntelliJ IDEA:

```mermaid
sequenceDiagram
    actor Autor as Autor (Rama feature)
    actor Rev as Revisor (Compañero)
    participant GH as GitHub (PR + Kanban)
    participant IJ as IntelliJ de todo el equipo

    Autor->>GH: Abre Pull Request (Closes #N) y mueve a "In Review"
    Rev->>GH: Revisa diff, deja comentario y pulsa "Approve"
    Autor->>GH: Pulsa "Merge pull request" y luego "Delete branch"
    GH-->>GH: Issue #N se cierra y tarjeta pasa a "Done"
    IJ->>IJ: Cambiar a rama main y pulsar Ctrl + T (Update Project)
    IJ->>IJ: Borrar rama local feature/... ya fusionada
    IJ->>IJ: Compilar/ejecutar para validar main integrada
```

> **¿Y si aparece un conflicto al intentar hacer Merge?**
> Si en el Día 25 cada integrante creó una clase independiente de su proyecto (por ejemplo, `Sala.java` y `Objeto.java`), GitHub mostrará **`Able to merge`** en verde. Si por casualidad dos compañeros editaron el mismo archivo (como `Main.java` o `README.md`) y GitHub avisa de conflicto, **no forcéis nada**: dejad esa PR marcada con un comentario como primer caso real para trabajar la **resolución visual de conflictos** en la **Semana 14**, y fusionad hoy las PRs limpias.

---

#### 3. Taller guiado en equipo: primera integración real en `main` (30 min)

Trabajad en vuestros equipos reales dentro del repositorio compartido siguiendo estas cuatro fases cronometradas:

##### Fase 1 · *Daily Scrum* frente al tablero (5 min)
1. Abrid la pestaña **Projects** en GitHub.
2. Moderados por el **Coordinador**, revisad las 3 o 4 tarjetas de **`In Progress`**: comprobad que cada miembro tiene su rama `feature/...` publicada en GitHub y decidid el orden en que pasarán a revisión.

##### Fase 2 · Apertura de *Pull Requests* y *Code Review* cruzado (12 min)
1. Cada integrante que haya completado su clase inicial abre su **Pull Request** en GitHub (`base: main` $\leftarrow$ `compare: feature/su-rama`), escribe `Closes #N` en la descripción, asigna a su **Reviewer** según la rueda de equipo y mueve la tarjeta a **`In Review`**.
2. El **Reviewer** abre la pestaña **Files changed** en GitHub (o usa **Compare with Current** desde el widget de Git en IntelliJ IDEA) y añade **al menos 1 comentario de revisión** constructivo (una mejora de Javadoc, legibilidad, o validación de tipos) antes de enviar su aprobación (**Review changes ➔ Approve**).

##### Fase 3 · Fusión en `main` y limpieza en GitHub (5 min)
1. El autor de cada PR aprobada pulsa **Merge pull request** ➔ **Confirm merge** (el **Portavoz** coordina el orden si varias PRs entran seguidas).
2. Inmediatamente después, pulsad el botón **Delete branch** en GitHub para eliminar la rama remota ya integrada.
3. Verificad en el tablero de **GitHub Projects** que el *Issue* se ha cerrado y la tarjeta ha pasado automáticamente a **`Done`**.

##### Fase 4 · Sincronización en IntelliJ IDEA y limpieza local (8 min)
Todos los miembros del equipo realizan estos pasos en sus portátiles:

1. En el widget inferior/superior de Git en IntelliJ IDEA, cambia a la rama **`main`** (**Checkout**).  
2. Pulsa **`Ctrl + T`** (*Git ➔ Update Project...* $\rightarrow$ *Merge incoming changes into the current branch*) para descargar a tu `main` local las clases que acaban de fusionar todos tus compañeros.  
3. Abre la carpeta `src/main/java/...` y comprueba que ya ves juntas las 3 o 4 clases creadas por todo el equipo. Pulsa **Build Project (`Ctrl + F9`)** para verificar que `main` compila limpia sin errores.  
4. Abre el widget de Git ➔ selecciona tu antigua rama local `feature/...` ya fusionada ➔ **Delete** (mantenemos el entorno limpio).  
5. Abre **Git ➔ Log (`Alt + 9`)** y observa cómo las líneas de colores de vuestras ramas convergen de nuevo en un único tronco **`main`**.  

---

#### 4. Cierre y entregable de la sesión (5 min)

Para dejar constancia del primer ciclo completo de integración, el **Secretario** (en una nueva rama corta `feature/docs-integracion-d26` creada desde `main` ya actualizada con `Ctrl + T`, que luego pasará por PR rápida) añade el **Apartado 2** al documento **`ed/docs/trabajo-equipo.md`**.

##### Plantilla a añadir en `ed/docs/trabajo-equipo.md` (Apartado 2):

```markdown
## Apartado 2: Daily Scrum, revisión cruzada (Code Review) e integración en main

### 1. Registro de Daily Scrum (Semana 13 - Día 26)
- **Moderador (Coordinador):** `[Nombre]`
- **Resumen del estado del tablero antes de integrar:** `[Ej.: 3/4 tarjetas listas en In Progress, sin bloqueos de compilación]`
- **Impedimentos detectados:** `[Ninguno / Detalle del bloqueo]`

### 2. Registro de Pull Requests revisadas y fusionadas en main
| ID PR | Issue cerrado (`Closes #N`) | Autor de la rama | Revisor asignado | Comentario clave de Code Review | Estado final |
| :---: | :---: | :--- | :--- | :--- | :---: |
| `#...` | `#1` | `[Nombre 1]` | `[Nombre 2]` | `[Ej.: Añadido Javadoc en constructor / OK]` | `Done` (Merge en `main`) |
| `#...` | `#2` | `[Nombre 2]` | `[Nombre 3]` | `[Ej.: Verificada firma de ArrayList / OK]` | `Done` (Merge en `main`) |
| `#...` | `#3` | `[Nombre 3]` | `[Nombre 1 o 4]` | `[Ej.: Limpieza de imports / OK]` | `Done` (Merge en `main`) |
| `#...` *(si 4)* | `#4` | `[Nombre 4]` | `[Nombre 1]` | `[Ej.: Validación regex revisada / OK]` | `Done` (Merge en `main`) |

### 3. Verificación post-fusión en IntelliJ IDEA
- [ ] Todos los miembros han actualizado `main` mediante **Update Project (`Ctrl + T`)**.
- [ ] Las ramas remotas y locales ya integradas han sido eliminadas.
- [ ] El proyecto compila (`Ctrl + F9`) en `main` con todas las aportaciones del equipo unidas.
```

##### Subida visual en IntelliJ IDEA (para el Secretario y el equipo):
1. Desde `main` actualizada (`Ctrl + T`), crea `feature/docs-integracion-d26`.
2. Edita `ed/docs/trabajo-equipo.md` añadiendo el Apartado 2.
3. Pulsa **`Ctrl + K`**, escribe `docs(agile): registrado code review y primer merge en main` y pulsa **Commit and Push...** (`Ctrl + Alt + K`).
4. Abre la PR en GitHub, pide aprobación rápida al **Coordinador** o **Portavoz** y fusiona en `main`.

> **Avance para la Semana 14:** Ahora que todas las clases base conviven en `main`, en la próxima sesión varios compañeros trabajaréis sobre archivos compartidos (como el menú principal o el gestor central de colecciones) y aprenderéis a **detectar y resolver conflictos de fusión** de forma visual con la herramienta *3-Way Merge* de IntelliJ IDEA.

---

## Semana 14. Conflictos de fusión

---

### Día 27 - 2 sesiones

---

#### Primera sesión: teoría. Cuando dos ramas chocan: anatomía de un conflicto y fusión visual a tres vías (*3-Way Merge*)

#### 1. Caso guía en AzaharTech

Miércoles 13 de enero de 2027. En **AzaharTech** avanza la segunda semana del Sprint 5. Los equipos de **Aula Y** y **Aula L** ya tienen sus primeras clases base integradas en `main`, y ahora varios desarrolladores necesitan conectar sus módulos dentro de los mismos archivos centrales del proyecto.

En el proyecto piloto del **IES El Caminàs**, **Pau Ferrer** y **Alba Torres** han trabajado durante la mañana en dos tareas distintas pero conectadas al mismo archivo `GestorAccesos.java` (el gestor que almacena los pases diarios en un `HashMap<String, PaseQR>`):

* **Pau** (`feature/registro-entradas`) ha modificado el método `registrarMovimiento()` para validar el formato del código QR con una expresión regular y guardarlo en el mapa.
* **Alba** (`feature/filtro-aforo`) ha modificado **exactamente las mismas líneas** del método `registrarMovimiento()` para comprobar primero si el aula ha superado el aforo máximo antes de insertar en el mapa.

Pau abre su *Pull Request* primero y la fusiona en `main` sin problemas. Cinco minutos después, Alba abre su *Pull Request* en GitHub y salta una franja de advertencia que detiene el botón verde:

> **`This branch has conflicts that must be resolved`**

Alba frunce el ceño: *«¿Me he cargado el repositorio?»*. **Laia Claramunt** sonríe y proyecta la pantalla de Alba para toda la sala:

> *«Tranquila, Alba: un conflicto en Git **no es un error ni un fallo tuyo**. Es el mecanismo de seguridad más valioso del control de versiones. Git ha detectado que dos personas habéis cambiado las mismas líneas de un archivo por caminos distintos y, en lugar de machacar silenciosamente el trabajo de Pau o el tuyo, se detiene para pedir **criterio de ingeniería humano**.*
>
> *Hoy aprenderéis exactamente por qué ocurren los conflictos, cómo resolverlos con precisión quirúrgica usando el **3-Way Merge visual de IntelliJ IDEA** (sin tocar la consola) y cómo diseñar vuestras clases para reducirlos al mínimo».*

---

#### 2. ¿Cuándo ocurre un conflicto y cuándo Git fusiona solo?

Git es capaz de fusionar automáticamente casi todo el trabajo paralelo de un equipo mediante **auto-merge**, siempre que los cambios no se pisen entre sí:

| Situación entre Rama A (`main`) y Rama B (`feature/...`) | Resultado en Git | Explicación |
| :--- | :---: | :--- |
| Modifican **archivos distintos** (ej. `Sala.java` y `Objeto.java`). | **Auto-merge** | No existe solapamiento; Git combina ambos archivos automáticamente. |
| Modifican el **mismo archivo en zonas separadas** (ej. línea 15 y línea 80). | **Auto-merge** | Git aplica cada cambio en su bloque correspondiente sin preguntar. |
| Modifican **la misma línea o líneas contiguas** del mismo archivo. | **CONFLICTO** | Git no sabe qué versión debe prevalecer ni si deben combinarse ambas. |
| Una rama **modifica** un archivo y la otra lo **elimina** o renombra. | **CONFLICTO** | Git pregunta si conservar el archivo editado o confirmar su borrado. |

##### ¿Qué ocurre «bajo el capó»? El ancestro común

Para entender cómo resuelve Git una fusión, no basta con mirar tu archivo y el de tu compañero. Git compara **tres puntos en el tiempo** (por eso se llama **fusión a tres vías** o ***3-Way Merge***):

```mermaid
gitGraph
   commit id: "Ancestro común (Base)"
   branch "feature/filtro-aforo"
   checkout main
   commit id: "Rama main (Pau: añade regex)"
   checkout "feature/filtro-aforo"
   commit id: "Rama feature (Alba: añade aforo)"
```

Si en el disco llegaras a abrir un archivo en conflicto con un editor de texto plano, verías unas marcas especiales (`<<<<<<<`, `=======`, `>>>>>>>`). **En IntelliJ IDEA nunca tendrás que editar esas marcas a mano**: el IDE las interpreta y te abre una interfaz gráfica comparativa de tres paneles.

---

#### 3. La herramienta visual *3-Way Merge* de IntelliJ IDEA

Cuando se produce un conflicto durante una fusión en IntelliJ IDEA, aparece el cuadro **Conflicts** con la lista de archivos afectados. Al seleccionar un archivo y pulsar **Merge...**, se abre la ventana más importante de este sprint:

```text
+---------------------------+---------------------------+---------------------------+
|   Your version (Local)    |          Result           | Changes from server (main)|
|  (Tu rama feature/...)    |   (Resultado unificado)   |  (Lo que ya hay en main)  |
+---------------------------+---------------------------+---------------------------+
|                           |                           |                           |
|  Tu código nuevo    [>>]  |  Aquí construyes el       |  [<<]  Código de tu       |
|  resaltado en azul        |  código definitivo que    |        compañero en       |
|  o rojo (conflicto)       |  quedará tras el merge    |        verde o rojo       |
|                           |                           |                           |
+---------------------------+---------------------------+---------------------------+
```

##### Controles clave del panel *3-Way Merge*

| Elemento en pantalla | Qué hace | Cuándo usarlo |
| :--- | :--- | :--- |
| **Flecha `>>` (Accept Left)** | Copia tu bloque izquierdo al panel central `Result`. | Cuando tu cambio debe ir antes o sustituir al del compañero. |
| **Flecha `<<` (Accept Right)** | Copia el bloque derecho (`main`) al panel central `Result`. | Cuando el código que ya entró en `main` es el correcto o debe ir primero. |
| **Ambos (`>>` y luego `<<`)** | Añade **los dos bloques** uno tras otro en el panel central. | **El caso más habitual en equipo:** ambos compañeros añadisteis un método, una constante, un caso de `switch` o una entrada de `HashMap` y necesitáis conservar los dos. |
| **Botón `×` (Ignore)** | Descarta ese bloque de cambios. | Cuando un cambio era de prueba o quedó obsoleto. |
| **Edición directa en `Result`** | Permite escribir/ajustar sintaxis directamente en el centro. | Cuando al combinar ambos bloques sobra una llave `}`, falta un punto y coma o hay que fusionar dos condiciones `if` en una sola. |
| **Apply Non-Conflicting Changes** | Botón superior (dos flechas hacia el centro) que aplica automáticamente todas las líneas verdes/azules que **no** chocan. | Siempre al abrir archivos largos para limpiar ruido visual y centrarse solo en las franjas rojas. |

> **Regla de oro:** Si pulsas los botones globales **Accept Yours** o **Accept Theirs** en la ventana inicial de *Conflicts*, **borrarás por completo** todo el trabajo del otro compañero en ese archivo. En desarrollo colaborativo, casi siempre debes pulsar **Merge...** y combinar ambos cambios con criterio.

---

#### 4. Flujo seguro para desbloquear una *Pull Request* con conflictos

Cuando GitHub avisa de que una *Pull Request* tiene conflictos (`This branch has conflicts that must be resolved`), **nunca intentes resolver código Java complejo directamente en la web de GitHub** sin poder compilar. El flujo profesional desde IntelliJ IDEA es el siguiente:

```mermaid
flowchart LR
    A["1. En GitHub:<br/>PR bloqueada por conflicto"] --> B["2. En IntelliJ (tu rama feature):<br/>Git ➔ Log ➔ Fetch All Remotes"]
    B --> C["3. Widget Git ➔ origin/main:<br/>Merge 'origin/main' into 'feature/...'"]
    C --> D["4. Ventana Conflicts ➔ Merge...<br/>Combinar cambios en 3-Way Merge"]
    D --> E["5. Compilar (Ctrl + F9) y probar<br/>que el código conjunto funciona"]
    E --> F["6. Commit (Ctrl + K) y Push (Ctrl + Shift + K)<br/>a origin/feature/..."]
    F --> G["7. En GitHub:<br/>La PR pasa a verde (Able to merge)"]
```

Observa la gran ventaja de este método: **el conflicto se resuelve dentro de tu propia rama `feature/...`**, no en `main`. Puedes compilar (`Ctrl + F9`), ejecutar pruebas o pedir ayuda a tu compañero antes de subir la solución, manteniendo `main` completamente a salvo.

---

#### 5. Cómo prevenir conflictos antes de que aparezcan

La mejor resolución de conflictos es evitar los innecesarios mediante buena ingeniería:

1. **Modularidad real (separar clases y responsabilidades):** Si todo el equipo programa dentro de `Main.java`, habrá conflictos cada hora. Separad el modelo, las colecciones (`ArrayList`/`HashMap`), la lógica de negocio y la interfaz de consola en clases distintas.
2. **PRs pequeñas y frecuentes:** No acumules 4 días de código sin fusionar. Cuanto más tarda una rama en volver a `main`, más diverge del resto del equipo.
3. **Sincronización antes de empezar (`Ctrl + T`):** Nunca abras una nueva `feature/` sin actualizar `main`.
4. **Comunicación en el Kanban:** Si dos tareas del Sprint 5 tocan inevitablemente el mismo archivo (por ejemplo, registrar comandos o ítems en un mapa común), el **Coordinador** avisa en la *Daily* para coordinar el orden de fusión.

---

#### 6. Actividad activa interactiva: «¿Qué panel gana?» en la pizarra (10 minutos)

Se proyectan en la pizarra **3 casos reales de conflicto** adaptados a los proyectos de **Aula Y** y **Aula L**. Cada equipo dispone de **6 minutos** para decidir qué botones o edición usaría en el panel central `Result` del *3-Way Merge*, y en los últimos **4 minutos** salen los portavoces a justificar la solución:

* **Caso A (*Aventura conversacional* / *Simulador de físicas 2D* — Colisión de inserción en colección):**
  * *Panel izquierdo (`feature`):* `salas.put("cueva", new Sala("Cueva oscura"));` (o `cuerpos.add(new Cuerpo("Bola", 2.5));`)
  * *Panel derecho (`main`):* `salas.put("torre", new Sala("Torre norte"));` (o `cuerpos.add(new Cuerpo("Muro", 0.0));`)
  * *Pregunta:* ¿Sirve `Accept Left`? ¿Por qué? $\rightarrow$ *(Respuesta esperada: No, perderíamos la sala/cuerpo del compañero. Hay que pulsar `>>` y luego `<<` para conservar ambas líneas en `Result`).*
* **Caso B (*Cotizador cloud* / *Motor de recomendación* — Colisión de lógica en el mismo método):**
  * *Panel izquierdo (`feature`):* Cambia `calcularCoste()` para aplicar un descuento del 10 % si `meses >= 12`.
  * *Panel derecho (`main`):* Cambia el mismo `calcularCoste()` para validar con `IllegalArgumentException` si `meses <= 0`.
  * *Pregunta:* Si aceptamos ambos bloques seguidos sin pensar, ¿qué pasa? $\rightarrow$ *(Respuesta esperada: Tendríamos dos métodos repetidos o retorno doble; hay que usar `<<` y `>>` combinando primero la validación de `main` y luego el cálculo con descuento de `feature` dentro de un único método limpio en `Result`).*
* **Caso C (*Bóveda de contraseñas* — Firma vs Javadoc):**
  * *Panel izquierdo (`feature`):* Mantiene `public boolean validar(String pass)` y añade un Javadoc completo arriba.
  * *Panel derecho (`main`):* Renombra el parámetro a `public boolean validar(String claveUsuario)` sin Javadoc.
  * *Pregunta:* ¿Cómo quedarían ambos aportes unidos en `Result`? $\rightarrow$ *(Respuesta esperada: Conservar el Javadoc de la izquierda, actualizar `@param claveUsuario` manualmente en el panel central y tomar la firma renombrada de la derecha).*

---

#### Segunda sesión: dojo de herramientas y katas

> **Dinámica del dojo de entrenamiento:**
>
> * La **Kata 1 es obligatoria** para todos los equipos: provoca un conflicto controlado real en un archivo Java compartido de vuestro proyecto, resuélvelo con el **3-Way Merge** de IntelliJ IDEA, verifica la compilación conjunta y desbloquea la *Pull Request* en GitHub.
> * Las **Katas 2 y 3 son optativas y de ampliación**: entrenan el uso de *Apply Non-Conflicting Changes* en archivos largos y las herramientas de recuperación segura (`Abort Merge` y recuperación desde *Git Log*) si te equivocas durante una fusión.
>
> ```mermaid
> flowchart LR
>     P1["Pareja A y B:<br/>Editan misma línea en ramas distintas"] --> P2["A fusiona PR #1 en main<br/>(PR #2 entra en conflicto)"]
>     P2 --> P3["B en IntelliJ: Fetch<br/>Merge 'origin/main' into 'feature/B'"]
>     P3 --> P4["3-Way Merge Tool<br/>(>> y << en Result) + Apply"]
>     P4 --> P5["Ctrl + F9 (Compilar)<br/>Ctrl + K / Ctrl + Shift + K"]
>     P5 --> P6["GitHub: PR #2 en verde<br/>➔ Merge en main"]
> ```

---

##### Kata 1 · Obligatoria (cinturón blanco / nivel base). Provocar y resolver un conflicto real con *3-Way Merge*

* **Organización dentro del equipo:**
  * **Equipos de 4 miembros (`Y-01`, `L-02`, `L-03`):** Dividíos en **2 parejas** (por ejemplo: *Coordinador + Portavoz* en un archivo compartido y *Resp. material + Secretario* en otro archivo compartido, o dos turnos secuenciales en un mismo archivo).
  * **Equipos de 3 miembros (`Y-02`, `Y-03`, `Y-04`, `L-01`, `L-04`):** Trabajad en **cadena de 3** o **pareja + revisor** (*Miembro 1* y *Miembro 2* provocan el conflicto mientras *Miembro 3* actúa de observador/revisor; después *Miembro 3* repite el ciclo contra la nueva `main` para que nadie se quede sin resolver al menos un conflicto).
* **Archivo compartido sugerido por proyecto:**
  * *Aventura conversacional:* `GestorMapa.java` o método de carga inicial de salas/objetos (`HashMap`).
  * *Motor de recomendación:* `CatalogoContenidos.java` o método de alta en `ArrayList`/`HashMap`.
  * *Cotizador cloud:* `TarifarioCloud.java` o método de registro de servicios/regiones en `HashMap`.
  * *Bóveda de contraseñas:* `ValidadorCredenciales.java` o registro de reglas/categorías en `HashMap`.
  * *Simulador de físicas 2D:* `EscenaFisica.java` o método de inicialización de cuerpos/materiales.
* **Misión paso a paso:**
  1. **Base común:** Todos los miembros sincronizan `main` en IntelliJ IDEA con **`Ctrl + T`**.
  2. **Ramas paralelas:** Cread dos *Issues* en el Kanban (en `In Progress`) y abrid dos ramas desde `main`: `feature/conflicto-parte1` (Compañero A) y `feature/conflicto-parte2` (Compañero B).
  3. **Edición colisionante intencionada:** En **la misma línea exacta** del método de carga inicial o registro del archivo elegido (por ejemplo, la línea donde se añade un primer elemento al `ArrayList` o `HashMap`), el Compañero A inserta un elemento/regla (ej. instancia AWS) y el Compañero B inserta otro distinto (ej. instancia Azure).
  4. **Commit y Push:** Cada uno hace **Commit (`Ctrl + K`)** y **Push (`Ctrl + Shift + K`)** hacia su respectiva rama `origin/feature/...` y abre su *Pull Request* en GitHub (`Closes #N`).
  5. **Primera fusión:** El Compañero A fusiona su PR en `main` (**Merge pull request**).
  6. **Detección del conflicto:** El Compañero B recarga su PR en GitHub y comprueba el mensaje: **`This branch has conflicts that must be resolved`**.
  7. **Resolución visual en IntelliJ IDEA (en el portátil del Compañero B):**
    * Abre **Git ➔ Log (`Alt + 9`)** y pulsa **Fetch All Remotes** (flecha azul) para traer los cambios recientes de `origin/main`.
    * Verifica en el widget de Git que estás en **`feature/conflicto-parte2`**.
    * Haz clic en el widget de Git ➔ busca **`origin/main`** en *Remote* ➔ pulsa **Merge 'origin/main' into 'feature/conflicto-parte2'**.
    * Aparece la ventana **Conflicts** ➔ selecciona el archivo rojo y pulsa **Merge...**.
    * En la vista **3-Way Merge**, utiliza **`>>`** y **`<<`** para conservar **ambos elementos** en el panel central `Result`, limpia cualquier línea en blanco sobrante y pulsa **Apply**.
  8. **Compilación y desbloqueo de la PR:**
    * Pulsa **`Ctrl + F9`** (*Build Project*) y ejecuta la clase de prueba o `Main` para comprobar que las dos aportaciones conviven sin errores.
    * Pulsa **`Ctrl + K`** (IntelliJ ya prepara el mensaje de merge; añade si quieres una línea explicando qué se combinó) y luego **Commit and Push (`Ctrl + Alt + K`)** hacia `origin/feature/conflicto-parte2`.
    * Vuelve a GitHub: comprueba que la PR del Compañero B ha cambiado automáticamente a **`Able to merge`** en verde, pide aprobación al revisor y fusiónala en `main` (moviendo la tarjeta a `Done` y sincronizando todos con `Ctrl + T`).

---

##### Kata 2 · Optativa (cinturón marrón / nivel avanzado). *Apply Non-Conflicting Changes* en conflictos mixtos

* **Objetivo:** agilizar la resolución en archivos largos diferenciando cambios seguros de colisiones reales.
* **Misión:**
  1. En un archivo Java con al menos 40 líneas, el Compañero A añade un `import` y un método auxiliar al final del archivo, mientras cambia una constante en la línea 10.
  2. El Compañero B cambia esa misma constante en la línea 10 con otro valor y añade un Javadoc en un método distinto (línea 25).
  3. Al abrir el **3-Way Merge** en IntelliJ IDEA, en lugar de ir flecha a flecha por todo el archivo, pulsa primero el botón superior **Apply Non-Conflicting Changes** (icono de flechas convergentes): observa cómo IntelliJ resuelve al instante el `import`, el método auxiliar y el Javadoc, dejándote únicamente la línea 10 en rojo para decidir el valor definitivo.

---

##### Kata 3 · Optativa (cinturón negro / «hacker AzaharTech»). Botón de pánico: *Abort Merge* y recuperación visual

* **Objetivo:** perder el miedo a equivocarse durante la resolución de un conflicto.
* **Misión:**
  1. Inicia una fusión conflictiva (`Merge 'origin/main' into ...`) y cierra la ventana *Conflicts* o resuelve mal el archivo a propósito (sin hacer todavía `Ctrl + K`).
  2. Observa en el widget de Git de IntelliJ el estado **`MERGING`** (en rojo o amarillo).
  3. Despliega el menú superior **Git ➔ Abort Merge** (o desde el widget de Git): comprueba cómo IntelliJ devuelve tu rama al estado exacto anterior al intento de fusión sin perder ni una sola línea de tu código original.
  4. *Bonus de auditoría:* Abre **Git ➔ Log (`Alt + 9`)**, haz clic derecho sobre el commit de merge resuelto en la Kata 1 y selecciona **Show Diff** para inspeccionar cómo IntelliJ representa un *merge commit* con dos padres.

---

#### Entregables de la sesión

Al finalizar el Día 27, cada equipo debe haber desbloqueado y fusionado la PR conflictiva en `main` y documentar la incidencia técnica en el **Apartado 3** de **`ed/docs/trabajo-equipo.md`**:

```mermaid
flowchart TD
    subgraph Entregable["Entregables del Día 27"]
        E1["PR conflictiva resuelta en rama feature/ y fusionada en main (Able to merge)"]
        E2["Proyecto compilando (Ctrl + F9) con ambas aportaciones integradas"]
        E3["ed/docs/trabajo-equipo.md (Apartado 3: Registro de conflicto 3-Way Merge)"]
        E4["Commit y Push visual (Ctrl + K / Ctrl + Shift + K)"]
    end
    E1 --> E2 --> E4
    E3 --> E4
```

| Elemento en el proyecto | Contenido técnico aportado | Operación gráfica en IntelliJ IDEA / GitHub |
| :--- | :--- | :--- |
| **Código en `main`** | Clases compartidas integradas tras resolver al menos un conflicto real sin pérdida de código de ningún miembro. | `Fetch` ➔ `Merge 'origin/main' into ...` ➔ **3-Way Merge** ➔ `Ctrl + F9` ➔ `Ctrl + K` / `Push` ➔ PR Merge. |
| **Tablero Kanban** | *Issues* del Día 27 cerrados automáticamente en **`Done`** y ramas fusionadas eliminadas. | Verificación en **GitHub Projects** + **Delete branch**. |
| **`ed/docs/trabajo-equipo.md`** | **Apartado 3.** Ficha técnica del conflicto resuelto (archivo, ramas, criterio aplicado en `Result` y verificación). | Edición coordinada por el **Secretario** ➔ `Ctrl + K` ➔ **Commit and Push...** |

##### Plantilla a añadir en `ed/docs/trabajo-equipo.md` (Apartado 3):

```markdown
## Apartado 3: Resolución de conflictos de fusión con 3-Way Merge (Semana 14)

### 1. Registro de conflictos resueltos
| ID PR afectada | Archivo en conflicto | Ramas implicadas | Causa del conflicto | Decisión tomada en el panel `Result` (3-Way Merge) | Verificado (`Ctrl + F9`) |
| :---: | :--- | :--- | :--- | :--- | :---: |
| `#...` | `[Ej.: src/.../Gestor.java]` | `main` vs `feature/...` | `[Ej.: Dos inserciones en la misma línea del HashMap]` | `[Ej.: Combinados ambos bloques con >> y << manteniendo orden]` | `[Sí / No]` |
| `#...` *(si hubo 2.º conflicto)* | `[Archivo]` | `main` vs `feature/...` | `[Causa]` | `[Decisión]` | `[Sí / No]` |

### 2. Medidas preventivas acordadas por el equipo para evitar colisiones
1. `[Ej.: Separar la lógica de validación en una clase independiente de Main.java]`
2. `[Ej.: Ejecutar Update Project (Ctrl + T) antes de crear cualquier rama nueva]`
3. `[Ej.: Avisar en la Daily cuando dos tarjetas toquen el mismo archivo]`
```

##### Pasos visuales en IntelliJ IDEA para subir el Apartado 3:
1. Desde `main` actualizada (`Ctrl + T`), crea `feature/docs-conflictos-d27`.
2. El **Secretario** (con los datos aportados por quienes resolvieron el conflicto) añade el **Apartado 3** en `ed/docs/trabajo-equipo.md`.
3. Pulsa **`Ctrl + K`**, escribe `docs(agile): documentada resolucion de conflictos con 3-way merge` y pulsa **Commit and Push...** (`Ctrl + Alt + K`).
4. Abre la PR en GitHub, aprueba con el equipo y fusiona en `main`.

---

### Día 28 - 1 sesión

> **Formato de sesión única (55 minutos):** Cerramos la Semana 14 consolidando el trabajo sin sobresaltos: píldora teórica sobre **Merge vs. Rebase**, conflictos especiales y blindaje de `main` (**20 min**), taller práctico de mitad de sprint en equipo (**30 min**) y registro documental (**5 min**).

---

#### 1. Caso guía en AzaharTech: «¿Por qué me ha rechazado el Push?» (5 min)

Viernes de la segunda semana del Sprint 5 en **AzaharTech**. Los equipos de **Aula Y** y **Aula L** ya saben resolver conflictos de líneas con el *3-Way Merge* de IntelliJ IDEA, pero al trabajar a buen ritmo durante la semana aparecen dos incidentes nuevos muy habituales en los equipos reales:

1. **Pau Ferrer** quiere actualizar su rama `feature/exportar-pases` (que ya había subido a GitHub ayer) con los últimos cambios de `main`. Al hacer clic en `origin/main` en IntelliJ IDEA, en lugar de pulsar *Merge*, pulsa sin querer **`Rebase 'feature/exportar-pases' onto 'origin/main'`**. Cuando intenta hacer *Push* (`Ctrl + Shift + K`), GitHub le bloquea la subida con un aviso rojo: **`Push Rejected`**.
2. Al mismo tiempo, otro compañero despistado olvida comprobar el widget de Git, escribe código estando en **`main`** y hace *Commit and Push* directo saltándose la *Pull Request*.

**Laia Claramunt** reúne a los equipos para resolver ambos problemas de raíz:

> *«Hoy vamos a cerrar la semana poniendo un cinturón de seguridad al repositorio. Veréis en un minuto por qué **Merge** y **Rebase** no hacen lo mismo en IntelliJ, cómo evitar que un compañero empuje código directo a `main` por accidente y haremos un chequeo de mitad de Sprint 5 en vuestros tableros Kanban para asegurar que llegáis a la Semana 15 con el trabajo repartido y compilando».*

---

#### 2. Píldora teórica: Merge vs. Rebase, conflictos especiales y blindaje de `main` (15 min)

##### 2.1. *Merge* vs. *Rebase* en el menú de IntelliJ IDEA

Cuando haces clic derecho o seleccionas `origin/main` en el widget de Git de IntelliJ IDEA estando en tu rama `feature/...`, aparecen dos opciones muy parecidas. Elegir mal cuando la rama ya está en GitHub provoca el error `Push Rejected`:

| Criterio | `Merge 'origin/main' into 'feature/...'` | `Rebase 'feature/...' onto 'origin/main'` |
| :--- | :--- | :--- |
| **Qué hace en el historial** | Crea un nuevo *merge commit* que une `origin/main` y tu rama manteniendo la historia real. | Desengancha tus commits y los «re-escribe» uno a uno encima del último commit de `main` (historia lineal). |
| **¿Cambia tus commits previos?** | **No.** Respeta todos los commits que ya subiste a GitHub. | **Sí.** Genera commits nuevos con distinto identificador (hash). |
| **Si la rama YA está en `origin`** | **100 % seguro.** El siguiente `Push` (`Ctrl + Shift + K`) entra limpio. | **Peligroso.** GitHub rechaza el *Push* normal (`Push Rejected`) porque tu historial local diverge del remoto. |
| **Regla en AzaharTech** | **Usar siempre** cuando la rama ya se haya subido a GitHub o la compartas con otro compañero. | Reservar **solo** para actualizar commits locales *antes* de haber hecho el primer *Push* a GitHub. |

```mermaid
gitGraph
   commit id: "Base"
   branch "feature/A (Merge)"
   checkout main
   commit id: "Cambio compañero"
   checkout "feature/A (Merge)"
   commit id: "Mi commit"
   merge main id: "Merge seguro (Push normal)"
```

> **¿Qué hacer si pulsaste *Rebase* por error y GitHub te da `Push Rejected`?**
> Nunca pulses *Force Push* sobre una rama compartida con otros compañeros sin avisar. Si aún estás resolviendo el rebase, usa **Git ➔ Abort Rebase**; si el rebase terminó en tu rama personal (`feature/...` donde solo trabajas tú) y el historial remoto quedó desfasado, verifica en **Git ➔ Log** que no pierdes ningún commit y coordínate antes de re-subir o crear una rama nueva limpia.

##### 2.2. Conflictos especiales: archivos movidos (`Modify/Delete`) y archivos basura

Además de chocar en la misma línea de Java, existen otros dos conflictos típicos en equipos de 3 y 4 personas:

1. **Conflicto `Modify / Delete` (renombrar o mover clases):** Si el **Responsable material** o un compañero mueve una clase de paquete en IntelliJ (**Refactor ➔ Move**) mientras tú editabas ese mismo archivo en otra rama, Git detectará un conflicto entre «archivo borrado/movido en `main`» y «archivo modificado en `feature`».
  * *Solución:* Comunicadlo en la *Daily* antes de reorganizar carpetas y fusionad primero las PRs abiertas antes de mover paquetes.
2. **Conflictos basura en `.idea/` o `target/`:** Si dos compañeros suben archivos de configuración local de IntelliJ (`workspace.xml`) o compilados (`target/`), habrá conflictos constantes sin relación con Java.
  * *Solución:* Verificar que `.gitignore` excluye `.idea/`, `*.iml` y `target/` desde el inicio.

##### 2.3. Blindaje de la rama `main` en GitHub

Para que ningún descuido permita un *Commit and Push* directo sobre `main`, los equipos configuran la protección de rama en GitHub:

* **Ruta en GitHub:** **Settings ➔ Rules ➔ Rulesets** (o **Settings ➔ Branches ➔ Add branch protection rule**).
* **Regla recomendada:** Aplicar sobre la rama por defecto (`main`) y activar **`Require a pull request before merging`** (con al menos **1 aprobación** si el plan del repositorio lo permite).

> **Nota sobre repositorios privados en GitHub Free:** En repositorios públicos (o con GitHub Education/Pro), GitHub bloquea el push directo a `main` automáticamente. Si vuestro repositorio es privado bajo el plan gratuito estándar y la opción aparece bloqueada por licencia, dejad el **acuerdo explícito del equipo** en el tablero y revisad en **Git ➔ Log** al final de cada sesión que no existen commits directos sin PR.

---

#### 3. Taller práctico guiado: blindaje, integración de mitad de Sprint 5 y control de ritmo (30 min)

Trabajad en vuestros equipos reales de **Aula Y** (`Y-01`..`Y-04`) y **Aula L** (`L-01`..`L-04`) completando tres bloques rápidos:

##### Bloque 1 · Blindaje de `main` e higiene del repositorio (8 min)
1. El **Responsable material** (en `Y-01`, `L-02`, `L-03`) o el **Coordinador** (en los equipos de 3 miembros) entra en **Settings ➔ Branches / Rulesets** en GitHub para activar la protección de `main` mediante *Pull Request* (o verifica la disponibilidad según visibilidad del repo).
2. En IntelliJ IDEA, todos revisan el panel **Commit (`Ctrl + K`)** y la vista de archivos del repositorio en GitHub para confirmar que no hay ficheros de `target/`, `.class` o `.idea/workspace.xml` subidos por error.

##### Bloque 2 · Avance del Sprint 5 con sincronización por *Merge* (15 min)
1. Cada miembro sincroniza **`main`** con **`Ctrl + T`**, toma su siguiente *Issue* del **Sprint 5** en **`To Do`** (alineado con `ArrayList`, `HashMap` o expresiones regulares de su proyecto: *Aventura conversacional*, *Motor de recomendación*, *Cotizador cloud*, *Bóveda de contraseñas* o *Simulador de físicas 2D*) y lo mueve a **`In Progress`**.
2. Abre una rama `feature/...` limpia y realiza un avance funcional verificable (por ejemplo, un método de búsqueda, filtrado o validación).
3. Mientras trabajáis, si un compañero fusiona una PR en `main`, actualizad vuestra rama abierta usando **únicamente `Merge 'origin/main' into 'feature/...'`** (nunca *Rebase*), compilad con **`Ctrl + F9`** y confirmad en **Git ➔ Log (`Alt + 9`)** que el grafo permanece limpio y sin errores.

##### Bloque 3 · Chequeo de mitad de Sprint (*Mid-Sprint Check*, 7 min)
Moderados por el **Coordinador** y con el **Portavoz** anotando conclusiones:
1. Abrid el tablero en **GitHub Projects** y contad los **Story Points en `Done`** frente a los pendientes en **`To Do` / `In Progress`**.
2. Comprobad si algún miembro tiene más de 1 tarjeta en `In Progress` (violación de WIP) o si una tarea de `5 SP` necesita dividirse para poder cerrarse en la **Semana 15**.

---

#### 4. Cierre y entregable de la sesión (5 min)

El **Secretario** registra el cierre de la Semana 14 añadiendo el **Apartado 4** a **`ed/docs/trabajo-equipo.md`** (siguiendo el flujo habitual: `Ctrl + T` en `main` ➔ rama `feature/docs-cierre-s14` ➔ PR rápida).

##### Plantilla a añadir en `ed/docs/trabajo-equipo.md` (Apartado 4):

```markdown
## Apartado 4: Blindaje de main, política Merge vs. Rebase y balance de mitad de Sprint 5

### 1. Higiene y protección del repositorio
- **Estado de protección de `main` en GitHub:** `[Activada regla Require PR / Acuerdo estricto en repo privado Free]`
- **Verificación de `.gitignore`:** `[Comprobado: sin archivos target/, .class ni .idea/ rastreados]`
- **Política acordada para actualizar ramas publicadas:** Uso obligatorio de `Merge 'origin/main' into 'feature/...'` (prohibido *Rebase* sobre ramas ya subidas a `origin`).

### 2. Balance de mitad de Sprint 5 (fin de Semana 14)
- **Story Points totales comprometidos en Sprint 5:** `[Ej.: 18 SP]`
- **Story Points completados en `Done` hasta hoy:** `[Ej.: 9 SP]`
- **Story Points en curso / pendientes para Semana 15:** `[Ej.: 9 SP]`
- **Ajustes de reparto o re-priorización:** `[Ej.: Dividida tarea #5 de 5 SP en dos subtareas para agilizar revisión en Semana 15]`
```

##### Subida visual en IntelliJ IDEA:
1. Desde `main` actualizada (`Ctrl + T`), crea `feature/docs-cierre-s14`.
2. Añade el **Apartado 4** en `ed/docs/trabajo-equipo.md`.
3. Pulsa **`Ctrl + K`**, escribe `docs(agile): politica merge-rebase, proteccion main y balance s14` y pulsa **Commit and Push...** (`Ctrl + Alt + K`).
4. Abre la PR en GitHub, aprueba con un compañero y fusiona en `main`.

> **Avance para la Semana 15:** En la última semana del Sprint 5 integraremos las funcionalidades finales del sprint, realizaremos la **Sprint Review** (demostración funcional), la **Sprint Retrospective** (métrica real de Story Points quemados), etiquetaremos la versión del equipo (`tag v0.5.0`) y cerraremos la memoria del sprint.

---

## Semana 15. Revisión y cierre

---

### Día 29 - 2 sesiones

---

#### Primera sesión: teoría. Cerrar un sprint como equipo profesional: Definition of Done, métricas ágiles, Retrospectiva y versionado (`v0.5.0`)

#### 1. Caso guía en AzaharTech

Miércoles de la última semana del Sprint 5 en **AzaharTech**. En apenas unos días termina enero y los **8 equipos** de **Aula Y** y **Aula L** deben entregar su primer incremento funcional construido en equipo.

En la sala de reuniones, **Pau Ferrer** entra entusiasmado: *«¡Laia, hemos acabado el Sprint 5! Todas nuestras clases del control QR ya están en Git»*. **Laia Claramunt** abre el repositorio de prueba del **IES El Caminàs** y encuentra dos *Pull Requests* todavía sin revisar, un `Main.java` que ni siquiera imprime los resultados de las nuevas colecciones `HashMap`, y un `README.md` que sigue describiendo el prototipo individual del mes de diciembre.

Laia frena la celebración con calma:

> *«Tener código escrito en ramas sueltas no significa haber terminado el sprint. En Scrum, una tarea solo cuenta como **Done** cuando cumple la **Definition of Done** acordada por el equipo y el producto resultante en `main` se puede ejecutar delante del cliente.*
>
> *Hoy aprenderéis a medir la **velocidad real** de vuestro equipo (adaptada a equipos de 3 y de 4 personas), a conducir una **Sprint Retrospective** útil para mejorar en el Sprint 6 y a congelar vuestro primer hito grupal con **versionado semántico (`v0.5.0`)** y **GitHub Releases»*.

---

#### 2. *Definition of Done (DoD)*: el filtro de calidad antes de cerrar

En el trabajo individual de diciembre bastaba con que «en mi portátil funcionara». En un equipo de 3 o 4 personas, para evitar entregar software roto el último día, toda tarjeta que pase a la columna **`Done`** debe superar la **Definition of Done (DoD)** común del equipo:

| Criterio DoD de AzaharTech | Qué verifica | Quién lo vigila especialmente |
| :--- | :--- | :--- |
| **1. Integrada en `main` vía PR** | La rama `feature/...` pasó por *Pull Request* aprobada por un compañero (sin push directo). | **Portavoz** / Revisor asignado |
| **2. Cero conflictos y compilación limpia** | Tras sincronizar (`Ctrl + T`), `main` compila (`Ctrl + F9`) y se ejecuta sin excepciones no controladas. | Todo el equipo |
| **3. Código limpio y documentado** | Clases nuevas con Javadoc básico, sin archivos basura (`.idea/`, `.class`) y ramas obsoletas borradas. | **Responsable material** *(o Coordinador)* |
| **4. Trazabilidad y memoria al día** | *Issue* cerrado (`Closes #N`) y reflejado en `ed/docs/trabajo-equipo.md` y `README.md`. | **Secretario** |

---

#### 3. Métricas de cierre: Velocidad del equipo y gráfico *Burndown*

Al terminar el Sprint 5 medimos cuántos **Story Points (SP)** ha completado realmente el equipo. Esta métrica no sirve para «poner notas entre compañeros», sino para **planificar con realismo el Sprint 6**:

$$\text{Velocidad del equipo (Sprint 5)} = \sum \text{Story Points de los Issues en \texttt{Done}}$$

* **Importante en nuestras aulas (3 vs. 4 miembros):** Un equipo de **4 miembros** (`Y-01`, `L-02`, `L-03`) tendrá normalmente una velocidad total mayor que un equipo de **3 miembros** (`Y-02`, `Y-03`, `Y-04`, `L-01`, `L-04`). Nunca se compara la velocidad absoluta entre equipos de distinto tamaño; cada equipo compara su propia velocidad respecto a lo que comprometió al inicio del sprint.

##### Cómo leer un gráfico *Burndown* del sprint

El **Burndown Chart** muestra cuántos Story Points quedan pendientes (`To Do + In Progress + In Review`) día a día desde el inicio hasta el cierre del sprint:

```mermaid
flowchart LR
    A["Inicio Sprint 5<br/>(Ej.: 18 SP pendientes)"] --> B["Semana 13<br/>(Primeras PRs ➔ 12 SP)"]
    B --> C["Semana 14<br/>(Conflictos resueltos ➔ 6 SP)"]
    C --> D["Semana 15<br/>(Cierre y tag v0.5.0 ➔ 0 SP)"]
```

| Patrón en el *Burndown* | Qué ha ocurrido en el equipo | Diagnóstico para el Sprint 6 |
| :--- | :--- | :--- |
| **Escalera descendente suave** | El equipo ha integrado PRs pequeñas cada 2–3 días. | Ritmo sano y sostenible. Mantener estimación. |
| **Meseta plana y caída brusca al final** | Se acumularon ramas sin fusionar hasta el último día (alto riesgo de conflictos masivos). | Reducir el tamaño de las tareas y aplicar *Code Review* antes. |
| **Sobran puntos sin cerrar (`> 0 SP`)** | Se subestimó la complejidad o hubo bloqueos sin resolver a tiempo. | Comprometer menos SP totales al arrancar el Sprint 6. |

---

#### 4. *Sprint Review* y *Sprint Retrospective*: qué pasa al terminar el sprint

Al final de cada sprint Scrum celebra dos ceremonias complementarias con objetivos muy distintos:

| Ceremonia | Foco principal | Quién participa | Resultado esperado |
| :--- | :--- | :--- | :--- |
| **Sprint Review** *(Revisión del producto)* | El **software construido** (`qué` se ha hecho). | Todo el equipo + cliente/docente (lidera la demo el **Portavoz**). | Demostración en vivo del programa ejecutándose desde `main` (nada de enseñar solo diapositivas). |
| **Sprint Retrospective** *(Mejora del proceso)* | La **forma de trabajar** (`cómo` hemos colaborado). | Solo el equipo interno (modera el **Coordinador**, anota el **Secretario**). | Plan de mejora concreto para el Sprint 6 sin buscar culpables personales. |

##### Dinámica simple de Retrospectiva: *Start · Stop · Continue*

1. **Start (Empezar a hacer):** Qué hábito nuevo adoptaremos en el Sprint 6 (ej. *«hacer Fetch cada mañana antes de tocar código»*).
2. **Stop (Dejar de hacer):** Qué práctica nos generó fricción o conflictos (ej. *«dejar PRs abiertas más de tres días»*).
3. **Continue (Seguir haciendo):** Qué funcionó muy bien en el equipo (ej. *«los comentarios constructivos en Code Review»*).

---

#### 5. Versionado semántico (`SemVer`) y etiquetado `v0.5.0` en equipo

En el **Sprint 4** etiquetasteis vuestro prototipo individual como **`v0.1.0`**. Ahora que el equipo completo ha integrado su primer incremento colaborativo en `main`, toca congelar un punto estable mediante **Versionado Semántico (`MAJOR.MINOR.PATCH`)**:

$$\underbrace{0}_{\text{MAJOR}}.\underbrace{5}_{\text{MINOR}}.\underbrace{0}_{\text{PATCH}}$$

* **`MAJOR = 0`:** Producto todavía en fase de desarrollo inicial previo a entrega final de curso (`1.0.0`).
* **`MINOR = 5`:** Incremento funcional significativo correspondiente al **Sprint 5** (colecciones dinámicas y arquitectura grupal).
* **`PATCH = 0`:** Primera compilación estable etiquetada de esta versión (si tras la demo hubiera que corregir un bug menor, pasaríamos a `v0.5.1`).

##### Cómo crear y publicar un Tag desde IntelliJ IDEA (sin consola)

1. Todos sincronizan **`main`** (`Ctrl + T`) y comprueban que el código compila y ejecuta.
2. Un único responsable designado (**Responsable material** en equipos de 4; **Coordinador** en equipos de 3) abre **Git ➔ Log (`Alt + 9`)**, hace clic derecho sobre el **último commit de `main`** y selecciona **New Tag...** $\rightarrow$ escribe **`v0.5.0`** (alternativamente, menú superior **Git ➔ New Tag...**).
3. Abre **Git ➔ Push... (`Ctrl + Shift + K`)**, marca en la parte inferior la casilla **`Push Tags`** (`Current Branch` o `All`) y pulsa **Push**.

---

#### 6. Actividad activa interactiva: «Auditoría DoD y Mini-Retrospectiva» (10 minutos)

Durante **10 minutos**, los **4 equipos del aula** trabajan con su tablero en **GitHub Projects**:

1. **Auditoría rápida DoD (5 min):** Revisad qué tarjetas están todavía en `To Do` o `In Progress`. Decidid cuáles podéis cerrar hoy en la segunda sesión y cuáles deben moverse al inicio del Sprint 6 (ninguna tarjeta a medias entra en `Done`).
2. **Pizarra Start / Stop / Continue (5 min):** Cada equipo redacta en una hoja o nota **1 punto de Start, 1 de Stop y 1 de Continue** sobre cómo vivió el paso al trabajo en equipo y los conflictos de fusión. El **Portavoz** de cada equipo comparte en voz alta su acción **Start** más útil para todo el aula.

---

#### Segunda sesión: dojo de herramientas y katas

> **Dinámica del dojo de entrenamiento:**
>
> * La **Kata 1 es obligatoria** para todos los equipos: cierra las últimas *Pull Requests* del Sprint 5 en `main`, actualiza el `README.md` grupal, valida que el incremento compila unido y publica el **`tag v0.5.0`** desde IntelliJ IDEA.
> * Las **Katas 2 y 3 son optativas y de ampliación**: publican una **GitHub Release** oficial con notas de versión y realizan una auditoría completa de contribuciones en el repositorio del equipo.
>
> ```mermaid
> flowchart LR
>     K1["Últimas PRs del Sprint 5<br/>➔ Merge en main"] --> K2["Todos: Ctrl + T en main<br/>+ Ctrl + F9 + Ejecutar demo"]
>     K2 --> K3["Actualizar README.md<br/>y trabajo-equipo.md (Ap. 5)"]
>     K3 --> K4["IntelliJ: New Tag v0.5.0<br/>+ Push (Push Tags marcado)"]
>     K4 --> K5["GitHub Release v0.5.0<br/>(Optativa)"]
> ```

---

##### Kata 1 · Obligatoria (cinturón blanco / nivel base). Cierre técnico en `main` y publicación del tag `v0.5.0`

* **Objetivo:** dejar la rama `main` de vuestro proyecto (*Aventura conversacional*, *Motor de recomendación*, *Cotizador cloud*, *Bóveda de contraseñas* o *Simulador de físicas 2D*) en estado **potencialmente entregable** para la *Sprint Review* del Día 30 y etiquetada como **`v0.5.0`**.
* **Misión en equipo:**
  1. **Integración de últimos avances:** Quienes tengan ramas `feature/...` listas del Sprint 5 realizan la actualización con `Merge 'origin/main' into 'feature/...'`, resuelven cualquier conflicto con *3-Way Merge*, abren/revisan su PR y la fusionan en `main` (moviendo las tarjetas a **`Done`** y borrando las ramas sobrantes).
  2. **Actualización del `README.md` del proyecto:** En una rama corta (`feature/docs-readme-v05`), actualizad el `README.md` de la raíz del repositorio incluyendo:
    * Nombre del proyecto, aula y número de equipo (`Aula Y / L - Equipo 0X`).
    * Integrantes del equipo y su rol oficial.
    * Funcionalidades incluidas en la versión **`v0.5.0`** y cómo ejecutar la clase principal.
    * Fusionad esta rama por PR en `main`.
  3. **Sincronización y prueba de humo en todos los portátiles:** Todos los miembros cambian a **`main`**, pulsan **`Ctrl + T`**, ejecutan **Build Project (`Ctrl + F9`)** y lanzan `Main.java` para comprobar que las funcionalidades de los 3 o 4 integrantes corren juntas sin errores.
  4. **Etiquetado colaborativo `v0.5.0` en IntelliJ IDEA:**
    * El **Responsable material** (en `Y-01`, `L-02`, `L-03`) o el **Coordinador** (en los equipos de 3 miembros) abre **Git ➔ Log (`Alt + 9`)**, hace clic derecho sobre el último commit en `origin/main` y pulsa **New Tag...** $\rightarrow$ escribe **`v0.5.0`**.
    * Pulsa **`Ctrl + Shift + K`** (*Push*), activa la casilla inferior **`Push Tags`** (`All` o `Current Branch`) y pulsa **Push**.
    * El resto del equipo pulsa **`Ctrl + T`** y verifica en **Git ➔ Log** que la etiqueta **`v0.5.0`** aparece fijada sobre `main` en todos los ordenadores.

---

##### Kata 2 · Optativa (cinturón marrón / nivel avanzado). Publicar una *GitHub Release* oficial `v0.5.0`

* **Objetivo:** convertir el tag técnico en una entrega oficial documentada dentro de GitHub.
* **Misión:**
  1. En GitHub, entra en la barra lateral derecha ➔ **Releases** ➔ **Draft a new release**.
  2. En **Choose a tag**, selecciona **`v0.5.0`** (ya publicada desde IntelliJ en la Kata 1).
  3. Como título de la release escribe: `v0.5.0 - Primer Incremento Grupal (Sprint 5)`.
  4. En la descripción, utiliza el botón **Generate release notes** (GitHub listará automáticamente todas las *Pull Requests* fusionadas y sus autores) y organiza un breve resumen de lo implementado (`Added`, `Changed`, `Fixed`).
  5. Pulsa **Publish release**.

---

##### Kata 3 · Optativa (cinturón negro / «hacker AzaharTech»). Auditoría de contribución y limpieza en *Git Log* e *Insights*

* **Objetivo:** verificar la salud histórica del repositorio antes de dar por cerrado el Sprint 5.
* **Misión:**
  1. En IntelliJ IDEA, abre **Git ➔ Log (`Alt + 9`)** y utiliza el filtro superior **User** para revisar los commits aportados por cada miembro del equipo y confirmar que todos usaron Conventional Commits claros.
  2. En GitHub, abre **Branches** y comprueba que **no quedan ramas `feature/...` antiguas sin borrar** tras su fusión (solo debe permanecer `main` limpia, o en todo caso una rama documentada que pase explícitamente al Sprint 6).
  3. Abre en GitHub **Insights ➔ Network** para visualizar el grafo completo de colaboración paralela del equipo desde el Día 25 hasta el tag `v0.5.0`.

---

#### Entregables de la sesión

Al finalizar el Día 29, el repositorio grupal debe tener `main` compilando, el tag **`v0.5.0`** publicado y el **Apartado 5** añadido a **`ed/docs/trabajo-equipo.md`** (preparando la exposición en vivo del Día 30):

```mermaid
flowchart TD
    subgraph Entregable["Entregables del Día 29"]
        E1["main compilable con el incremento integrado del Sprint 5"]
        E2["Tag v0.5.0 visible en GitHub (Push Tags desde IntelliJ)"]
        E3["README.md raíz actualizado con equipo, roles y versión v0.5.0"]
        E4["ed/docs/trabajo-equipo.md (Apartado 5: Métricas, DoD y Retrospectiva)"]
    end
    E1 --> E2
    E3 --> E2
    E4 --> E2
```

| Elemento en el proyecto | Contenido técnico aportado | Operación gráfica en IntelliJ IDEA / GitHub |
| :--- | :--- | :--- |
| **`main` + `tag v0.5.0`** | Código grupal consolidado que supera la *Definition of Done* y queda congelado con etiqueta semántica `v0.5.0`. | PRs cerradas ➔ `Ctrl + T` ➔ `Ctrl + F9` ➔ **New Tag...** ➔ `Ctrl + Shift + K` (**Push Tags**). |
| **`README.md` raíz** | Ficha de proyecto, integrantes/roles reales, funcionalidades de `v0.5.0` e instrucciones de ejecución. | Rama corta ➔ `Ctrl + K` ➔ **Commit and Push** ➔ PR a `main`. |
| **`ed/docs/trabajo-equipo.md`** | **Apartado 5.** Velocidad real (SP completados vs. comprometidos), checklist DoD y tabla de *Sprint Retrospective*. | Edición por el **Secretario** (antes de fijar o actualizando el tag final) ➔ PR a `main`. |

> **Consejo práctico sobre el orden del `tag v0.5.0`:** Fusionad primero la PR del `README.md` y la PR del **Apartado 5** de `ed/docs/trabajo-equipo.md` en `main`, y cread el **`tag v0.5.0`** sobre ese último commit ya completo (si ya lo habíais creado antes de subir la documentación, en la Kata 1 del Día 30 os bastará con moverlo o lanzar `v0.5.1`).

##### Plantilla a añadir en `ed/docs/trabajo-equipo.md` (Apartado 5):

```markdown
## Apartado 5: Cierre del Sprint 5: Velocidad, DoD, Retrospectiva y Tag v0.5.0

### 1. Métricas de cierre y Definition of Done (DoD)
- **Versión etiquetada:** `v0.5.0` (sobre el último commit estable de `main`)
- **Story Points comprometidos inicialmente:** `[Ej.: 18 SP]`
- **Story Points completados en `Done`:** `[Ej.: 16 SP]` (Velocidad real del equipo en Sprint 5)
- **Tarjetas movidas al Sprint 6 (si aplica):** `[Ninguna / #ID y motivo]`
- **Verificación DoD en `main`:**
  - [ ] Todas las funcionalidades del sprint entraron mediante *Pull Request* revisada.
  - [ ] El proyecto compila (`Ctrl + F9`) y ejecuta sin errores tras sincronizar (`Ctrl + T`).
  - [ ] `README.md` actualizado y ramas obsoletas eliminadas en local y en `origin`.

### 2. Sprint Retrospective (Start · Stop · Continue)
| Categoría | Reflexión acordada por el equipo | Acción concreta para aplicar en el Sprint 6 |
| :--- | :--- | :--- |
| **Start** *(Empezar)* | `[Ej.: Hacer Fetch y revisar tablero al arranque de cada sesión]` | `[Ej.: El Coordinador dedica los primeros 3 min a Walk the Board]` |
| **Stop** *(Dejar de hacer)* | `[Ej.: Acumular 3 días de código sin abrir PR]` | `[Ej.: Abrir PRs más pequeñas cada 1–2 sesiones]` |
| **Continue** *(Seguir)* | `[Ej.: Revisión cruzada constructiva antes de Merge]` | `[Ej.: Mantener la rueda de Code Review por roles]` |
```

> **Avance para el Día 30 (1 sesión):** En la próxima sesión celebraremos la **Sprint Review** en directo en el aula: el **Portavoz** y el equipo ejecutarán la versión **`v0.5.0`** delante de toda la clase en una demostración de 4 minutos, cerraremos la auditoría final del Sprint 5 y veremos cómo blindaremos estas clases con **pruebas unitarias automatizadas (JUnit 5)** en el **Sprint 6**.

---

### Día 30 - 1 sesión

> **Formato de sesión única (55 minutos):** Celebramos la **Sprint Review** oficial del Sprint 5 en vivo (**25 min** de demos por equipos), completamos la **auditoría final del repositorio y cierre documental** (**15 min**) y tendemos el **puente técnico hacia el Sprint 6** (**10 min**), tras un breve arranque de protocolo (**5 min**).

---

#### 1. Caso guía en AzaharTech: «Hoy habla el código en `main`» (5 min)

Viernes 29 de enero de 2027. Última sesión del Sprint 5 en **AzaharTech**. En la sala esperan los representantes del **IES El Caminàs** y el resto de compañeros para asistir a la primera **Sprint Review** grupal de **Aula Y** y **Aula L**.

**Laia Claramunt** abre la sesión recordando las reglas del juego:

> *«En una **Sprint Review** real no venimos a leer una presentación bonita sobre lo que queríamos programar. Venimos a ejecutar el **incremento real** que habéis integrado en **`main`** bajo la etiqueta **`v0.5.0`**, enseñar cómo ha fluido vuestro tablero **Kanban** y escuchar el feedback de quien va a usar el producto.*
>
> *Si durante la demostración salta un bug pequeño o alguien sugiere una mejora, no se oculta ni se improvisa código en `main`: el Secretario lo registra como nuevo **Issue** candidato para el **Sprint 6**».*

---

#### 2. *Sprint Review* en vivo por equipos (25 min)

Los **4 equipos de cada aula** (`Equipo 01` a `Equipo 04`, ya sea en **Aula Y** o en **Aula L**) exponen por orden su incremento **`v0.5.0`** en turnos cronometrados de **6 minutos por equipo** (**4 min** de demostración + **2 min** de preguntas y feedback):

| Tiempo | Quién interviene | Qué muestra en el proyector |
| :---: | :--- | :--- |
| **0:00 – 1:00** | **Portavoz** | Presenta el proyecto asignado (*Aventura conversacional*, *Motor de recomendación*, *Cotizador cloud*, *Bóveda de contraseñas* o *Simulador de físicas 2D*), los roles del equipo, el tablero en **GitHub Projects** (tarjetas en `Done` y velocidad real en Story Points) y la etiqueta/release **`v0.5.0`**. |
| **1:00 – 3:15** | **Coordinador** / **Resp. material** *(y equipo)* | Abre IntelliJ IDEA en **`main`** actualizada (`Ctrl + T`), enseña brevemente en **Git ➔ Log (`Alt + 9`)** la convergencia de ramas compartidas hasta **`v0.5.0`**, y **ejecuta la aplicación en consola** probando las funcionalidades de colecciones (`ArrayList`, `HashMap`) y validaciones regex del sprint. |
| **3:15 – 4:00** | **Secretario** | Expone en 30 segundos la acción **Start** acordada en su *Retrospectiva* para mejorar en el Sprint 6. |
| **4:00 – 6:00** | **Resto del aula + Docente** | Feedback constructivo: un equipo compañero y el docente formulan una pregunta técnica o sugerencia funcional (que el Secretario anota como *Issue* de mejora). |

##### Guía de observación activa para los equipos que escuchan

Mientras un equipo expone, los otros tres equipos verifican cuatro indicadores objetivos:
* ¿Arranca y se ejecuta desde la rama **`main`** (`v0.5.0`) sin cambiar a ramas locales?
* ¿Se aprecia trabajo paralelo real de los **3 o 4 miembros** en **GitHub Projects** y **Git Log**?
* ¿Se han resuelto e integrado las clases de colecciones sin errores de compilación?
* ¿Qué buena idea de diseño o de flujo ágil podemos copiar para nuestro equipo en el Sprint 6?

---

#### 3. Auditoría final del Sprint 5 y cierre de `ed/docs/trabajo-equipo.md` (15 min)

Terminadas las cuatro demostraciones, cada equipo realiza la limpieza y el cierre definitivo del Sprint 5 en **GitHub** e **IntelliJ IDEA**:

```mermaid
flowchart LR
    A["1. Feedback de la Review<br/>➔ Nuevos Issues en Backlog"] --> B["2. Tareas no cerradas<br/>➔ Movidas a Backlog Sprint 6"]
    B --> C["3. Verificar ramas limpias<br/>(solo main en origin)"]
    C --> D["4. Añadir Apartado 6 en<br/>ed/docs/trabajo-equipo.md"]
    D --> E["5. PR final ➔ Merge en main<br/>(v0.5.0 / v0.5.1 si hubo parche)"]
```

1. **Registrar el feedback en GitHub:** El **Secretario** (o **Portavoz**) crea en el repositorio al menos **1 o 2 *Issues* nuevos** en la columna `Backlog` con las mejoras o incidencias detectadas durante la *Sprint Review*.
2. **Limpiar el tablero Kanban:** Ninguna tarjeta a medias debe quedarse atascada en `In Progress` al cambiar de sprint. Lo que no superó la *Definition of Done* vuelve a `Backlog` / `To Do` para priorizarse en el Sprint 6.
3. **Comprobar higiene de ramas:** Verificad en GitHub (**Branches**) que las ramas temporales del Sprint 5 están borradas y en IntelliJ pulsad **`Ctrl + T`** sobre `main`.
4. **Completar el Apartado 6 en `ed/docs/trabajo-equipo.md`:** Añadid el acta de cierre de la *Sprint Review* mediante una rama corta (`feature/docs-review-d30`) y su PR correspondiente. *(Nota: si ya habíais fijado `v0.5.0` en el Día 29 antes de este acta final, dejad `v0.5.0` como etiqueta de cierre técnico del código o publicad **`v0.5.1`** tras integrar este último documento si queréis que la Release incluya también el acta).*

##### Plantilla a añadir en `ed/docs/trabajo-equipo.md` (Apartado 6 — Cierre definitivo):

```markdown
## Apartado 6: Acta de Sprint Review y auditoría final del Sprint 5

### 1. Resultado de la Sprint Review (Día 30)
- **Fecha de demostración:** `29/01/2027`
- **Versión demostrada en vivo desde `main`:** `v0.5.0`
- **Funcionalidades demostradas en consola:** `[Ej.: Alta, consulta en HashMap, listado con ArrayList y validación regex]`
- **Feedback / sugerencias recibidas del aula y docente:**
  - `[Ej.: Validar duplicados al insertar sin distinguir mayúsculas/minúsculas -> Issue #...]`
  - `[Ej.: Extraer mensajes de menú para preparar pruebas automáticas -> Issue #...]`

### 2. Checklist final de auditoría del Sprint 5 (Apartados 1 a 6)
- [x] **Ap. 1:** Identificación del equipo (`Aula Y/L - Eq 0X`), roles oficiales, Kanban inicial y Story Points.
- [x] **Ap. 2:** Registro de *Daily Scrum*, *Code Review* cruzado y primer ciclo completo hasta `Done`.
- [x] **Ap. 3:** Resolución visual de conflictos mediante *3-Way Merge* en IntelliJ IDEA.
- [x] **Ap. 4:** Política *Merge vs. Rebase*, higiene `.gitignore` y protección/acuerdo sobre `main`.
- [x] **Ap. 5:** Velocidad final medida, verificación DoD, *Retrospectiva* (`Start/Stop/Continue`) y tag `v0.5.0`.
- [x] **Ap. 6:** Demostración en *Sprint Review*, registro de feedback en *Issues* y ramas limpias para el Sprint 6.
```

---

#### 4. Puente al Sprint 6: «¿Por qué probar a mano en consola ya no basta?» (10 min)

Con todos los repositorios cerrados y sincronizados, **Pau Ferrer** y **Alba Torres** proyectan un último reto antes de despedir enero:

> *«Durante los últimos 25 minutos habéis demostrado vuestro programa probándolo a mano en la consola: tecleando datos, viendo si la lista o el `HashMap` respondían bien. Eso funciona cuando tienes 3 clases pequeñas.*
>
> *Pero la semana que viene arranca el **Sprint 6**, y en Programación vais a dar el mayor salto conceptual del curso: **POO avanzada (herencia, clases abstractas, interfaces y polimorfismo)**.*
>
> *Cuando empecéis a refactorizar y extender vuestras clases actuales, ¿cómo estaréis seguros en **1 segundo** —cada vez que alguien abra una Pull Request— de que un cambio en una subclase no ha roto los métodos de `ArrayList` y `HashMap` que hoy sí funcionaban?»*

**Laia Claramunt** desvela la respuesta con la que arrancaremos la **Semana 16 (Sprint 6)**:

* **En el Sprint 6 no probaremos con herencia compleja a ciegas:** usaremos **JUnit 5** en Entornos de Desarrollo para escribir **pruebas unitarias automatizadas** (`assertEquals`, `assertTrue`, *dobles de prueba / mocks*) precisamente sobre estas colecciones y métodos del **Sprint 5** que ya conocéis y tenéis funcionando.
* Así, a partir del próximo sprint, antes de pulsar **Approve** en cualquier *Pull Request*, un solo clic en **Run Tests** en IntelliJ IDEA os garantizará que todo el equipo sigue teniendo el código blindado.

---

#### Resumen de entrega completa del Sprint 5

| Elemento evaluable en GitHub / Aules | Evidencia esperada al cierre del Día 30 |
| :--- | :--- |
| **Tablero GitHub Projects** | Tareas del Sprint 5 cerradas en `Done` con *Story Points*, y feedback del Día 30 registrado en `Backlog`. |
| **Rama `main` y Tag `v0.5.0`** | Proyecto Java compilable y ejecutable, historial colaborativo vía PRs con conflictos resueltos y tag **`v0.5.0`** publicado. |
| **`ed/docs/trabajo-equipo.md`** | Memoria técnica grupal completa (**Apartados 1 al 6**) integrada en `main` mediante commits convencionales y PRs. |