# Bienvenid@ al módulo de Entornos de Desarrollo (`0487`)

!!! info "Tu rol en AzaharTech"
    En **AzaharTech** (Castellón de la Plana) no basta con que el código «compile en mi ordenador». Junto a **Laia Claramunt** (*tech lead*) y tus compañeros **Alba Torres** y **Pau Ferrer**, aprenderás a trabajar como un equipo de ingeniería profesional.

    Mientras en **Programación** construyes la lógica y en **Proyecto Intermodular** defines qué necesita el cliente, en **Entornos de Desarrollo** nos centramos en **cómo se construye y mantiene el software con calidad**: configuración del ecosistema, viaje del código, depuración en vivo, Git y GitHub, Javadoc, pruebas unitarias con JUnit, refactorización, integración continua y modelado UML.

---

## Cómo funciona el curso (2026–2027)

1. **Arranque y asignación (`09/09 – 11/09`):** tras conocer la bolsa de proyectos, completarás el **formulario de preferencias**. El docente creará los **equipos de AzaharTech** y asignará un proyecto oficial a cada grupo.
2. **Primer trimestre (`sprints 1–4`, `14/09 – 04/12`) — Dominio personal de herramientas:** aplicarás cada práctica sobre tu propio repositorio del proyecto asignado (entorno, Maven, depuración en IntelliJ, ramas `feature/` personales, resolución visual de conflictos y Javadoc).
3. **Segundo trimestre (`sprints 5–8`, `07/01 – 16/04`) — Trabajo en equipo:** trabajarás en equipos de **3 o 4 miembros con roles definidos** (*Coordinador, Portavoz, Secretario* y *Responsable material* en equipos de 4), compartiendo repositorio con tablero Kanban, *pull requests*, revisión cruzada equitativa, batería JUnit 5 y *mocks*, SonarLint y flujos automáticos en GitHub Actions.
4. **Formación en empresa (`29/04 – 04/06`):** elaborarás e interpretarás diagramas UML estructurales y de comportamiento sobre sistemas reales en producción.

```mermaid
flowchart LR
    F0["09–11/09<br/>Preferencias y<br/>asignación"] --> T1["Sprints 1–4 (Individual)<br/>IDE → JVM/Maven →<br/>Depuración → Git + Javadoc"]
    T1 --> C1["07–18/12<br/>Consolidación y<br/>1.ª evaluación"]
    C1 --> T2["Sprints 5–8 (En equipo)<br/>Scrum/PRs → JUnit 5 →<br/>Refactor/SonarLint → CI"]
    T2 --> C2["19–28/04<br/>Consolidación y<br/>2.ª evaluación"]
    C2 --> FE["29/04–04/06<br/>Empresa (FE)<br/>Modelado UML"]
```

---

## Hoja de ruta de Entornos de Desarrollo

| Periodo | Fechas | Unidad y foco de ingeniería | Modalidad | RA y peso |
| :--- | :--- | :--- | :--- | :--- |
| **Sprint 1** | `14/09 – 02/10` | **UD 1.** Ecosistema: PSeInt, IntelliJ IDEA, complementos, actualizaciones, JDK 21 y GitHub | Individual | **RA1** (`40 %`) · **RA2** (`50 %`) · **RA4** (`10 %`) → `20 %` |
| **Sprint 2** | `05/10 – 23/10` | **UD 2.** El viaje del código: compilación, *bytecode*, JVM, Maven y varios lenguajes/entornos | Individual | **RA1** (`30 %`) · **RA2** (`50 %`) → `16 %` |
| **Sprint 3** | `26/10 – 13/11` | **UD 3.** Cazando errores en vuelo: depuración profesional e incidencias | Individual | **RA3** (`50 %`) → `10 %` |
| **Sprint 4** | `16/11 – 04/12` | **UD 4.** Ramas personales (`feature/`), resolución visual, Javadoc y `v0.4.0` | Individual | **RA4** (`30 %`) → `6 %` |
| **Consolidación T1** | `07/12 – 18/12` | Repaso práctico, revisión de portafolio y examen de la 1.ª evaluación | Individual | *52 % acumulado* |
| **Sprint 5** | `07/01 – 29/01` | **UD 5.** Ingeniería colaborativa: Scrum, Kanban, GitHub Flow y *pull requests* | En equipo | **RA1** (`30 %`) · **RA4** (`10 %`) → `8 %` |
| **Sprint 6** | `01/02 – 19/02` | **UD 6.** Red de seguridad: pruebas unitarias con JUnit 5 y dobles (*mocks*) | En equipo | **RA3** (`50 %`) → `10 %` |
| **Sprint 7** | `22/02 – 19/03` | **UD 7.** Optimización, refactorización asistida y SonarLint / Inspect Code | En equipo | **RA4** (`30 %`) → `6 %` |
| **Sprint 8** | `22/03 – 16/04` | **UD 8.** Fábrica automática: compilación con Maven y GitHub Actions (CI) | En equipo | **RA4** (`20 %`) → `4 %` |
| **Consolidación T2** | `19/04 – 28/04` | Verificación de repositorios/CI y examen de la 2.ª evaluación | En equipo / Ind. | *28 % acumulado (80 % aula)* |
| **Formación en empresa** | `29/04 – 04/06` | Diseño orientado a objetos frente a estructura de datos y modelado UML | Empresa (FE) | **RA5** (`10 %`) · **RA6** (`10 %`)* |

*\*Nota de la PD (p. 16): el alumnado que realice FE será calificado de RA1–RA5, redistribuyéndose el 10 % de RA6 proporcionalmente entre RA1–RA5 si procede según la particularización.*

---

## Criterios de calificación

!!! warning "Reglas de evaluación del módulo"
    * **Instrumentos por unidad:** `80 %` examen al final de cada evaluación y `20 %` prácticas entregadas en Aules durante el trimestre.
    * **Superación del módulo:** es necesario superar todos los resultados de aprendizaje asociados; para superar un RA deberás superar como mínimo el **50 %** de sus criterios de evaluación (ponderados equitativamente).
    * **Recuperación ordinaria:** entrega de las prácticas suspendidas durante el curso y realización de una prueba escrita.
    * **Convocatoria extraordinaria (`30/06 – 02/07`):** mediante prueba escrita final.

---

## Qué aporta ED a tu proyecto de la bolsa

Todas las áreas de la bolsa comparten el mismo estándar de calidad de AzaharTech. En cada sprint aplicarás estas herramientas **directamente sobre el código Java de tu proyecto**:

| Hito en el proyecto | Artefacto técnico que entregas en ED |
| :--- | :--- |
| **Sprint 1** | Estación PSeInt, IntelliJ IDEA y JDK 21 configurada (con complementos y actualizaciones) y repositorio personal en GitHub |
| **Sprint 2** | Estructura Maven (`pom.xml`, `src/main/java`), `.gitignore` y ejecutables probados en varios entornos |
| **Sprint 3** | Informe de depuración (`breakpoints`, variables en ejecución e incidencias corregidas) |
| **Sprint 4** | Flujo de ramas `feature/`, resolución de conflicto documentada, Javadoc HTML, `README.md` y etiqueta `v0.4.0` |
| **Sprint 5** | Repositorio unificado del equipo, tablero Kanban enlazado y *pull requests* revisadas entre pares |
| **Sprint 6** | Batería de pruebas unitarias JUnit 5 y *mocks* validando las colecciones y servicios del sprint 5 |
| **Sprint 7** | Informe de análisis estático (cero incidencias críticas) y código de interfaz y modelo refactorizado |
| **Sprint 8** | Flujo verde en GitHub Actions y lanzamiento automatizado de la versión `v1.0.0` |
| **Empresa (FE)** | Diagramas UML de clases, secuencia, casos de uso, actividad y estados sobre sistemas reales |

??? note "Ver catálogo completo de los 12 proyectos de la bolsa"
    1. **Ciberseguridad:** *Simulador de phishing* · *Bóveda de contraseñas*
    2. **Python y automatización:** *Calculadora paso a paso* · *Generador de datos de prueba*
    3. **Videojuegos y realidad virtual:** *Aventura conversacional* · *Simulador de físicas 2D*
    4. **Contenedores:** *Reparto de contenedores en nodos* · *Catálogo de servicios y generador de configuración*
    5. **IA y big data:** *Motor de recomendación* · *Analizador de reseñas*
    6. **Nube:** *Cotizador cloud* · *Panel de monitorización*