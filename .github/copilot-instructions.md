Actúa como diseñador curricular y docente de FP del módulo Entornos de Desarrollo (1.º DAM).


Quiero que redactes el contenido completo del Día 19 - 2 sesiones (arranque de la Semana 10 y del Sprint 4).

Toma como referencia de estilo docente y tono narrativo el archivo #file:unidad3.md.

REGLA VISUAL ESTRICTA DE FORMATO:
- NO utilices esquemas ni cajas de texto en arte ASCII.
- Utiliza bloques de código Mermaid (```mermaid ... ```) para todos los diagramas de flujo, grafos de Git (gitGraph), cronogramas o mapas conceptuales.
- Para datos tabulares (casos de prueba, matrices, entregables), utiliza tablas estándar de Markdown (| Col1 | Col2 |).

Contexto curricular del Día 19 (Semana 10 - Sprint 4):
1. Narrativa profesional: Consultora AzaharTech (Castellón de la Plana), Laia Claramunt (Supervisora), Alba Torres y Pau Ferrer (Juniors) y el cliente IES El Caminàs.
2. Sincronización con Programación (PR): Los estudiantes están empezando a crear sus propias clases (atributos, métodos, constructores, private/public). Para mantener la carga cognitiva equilibrada, en ED nos centramos en el flujo de trabajo seguro con ramas.
3. Temática de ED en Día 19:
    - Sesión 1 (Teoría). Peligros de trabajar directamente sobre la rama 'main'. Concepto de rama en Git como puntero móvil, aislamiento del trabajo y nomenclatura corporativa (feature/nombre-tarea).
        * Incluir un diagrama `mermaid` con `gitGraph` mostrando cómo una rama feature se separa de main y se fusiona limpiamente.
        * Incluir un diagrama `flowchart TD` con el ciclo de vida de una rama de desarrollo.
    - Sesión 2 (Dojo de herramientas). Creación, cambio de contexto (checkout) y confirmación de cambios en ramas personales EXCLUSIVAMENTE mediante la herramienta visual de IntelliJ IDEA (widget de Git en la barra inferior), sin consola de comandos.
    - Katas prácticas:
        * Kata 1 (Obligatoria / cinturón blanco). Crear de forma visual la rama 'feature/modulo-seguridad' desde 'main' en IntelliJ, realizar un commit visual en la rama y verificar en la pestaña Git Log que main no se ha alterado.
        * Kata 2 (Optativa / cinturón marrón). Uso de 'Compare with Branch' en el IDE para inspeccionar el diff visual entre la rama feature y main.
        * Kata 3 (Optativa / cinturón negro). Fusión visual (Merge into Current) hacia main y eliminación segura de la rama terminada.
4. Entregables de la sesión:
    - Tabla Markdown formal con: archivo modificado en el proyecto, qué contiene, operación visual en IntelliJ y guía visual de pasos guiados en el IDE.

Estructura obligatoria de títulos:
### Día 19 - 2 sesiones
#### Primera sesión. Teoría. [Título conceptual de ramas]
#### 1. Caso guía en AzaharTech
#### 2. [Concepto teórico con diagramas Mermaid]
#### 3. Actividad activa interactiva: [Dinámica de aula]
#### Segunda sesión: dojo de herramientas y katas
> Dinámica del dojo (Kata 1 obligatoria, Katas 2 y 3 optativas)
##### Kata 1 · Obligatoria (cinturón blanco / nivel base)...
##### Kata 2 · Optativa (cinturón marrón / nivel avanzado)...
##### Kata 3 · Optativa (cinturón negro / «hacker AzaharTech»)...
#### Entregables de la sesión
(Con tabla Markdown y pasos visuales paso a paso en IntelliJ).
