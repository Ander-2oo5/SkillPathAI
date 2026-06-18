Rol: Diseñador UI/UX Senior y Experto en Sistemas de Diseño Escalables.
Proyecto: SkillPath AI – Plataforma de Orientación Profesional y Empleabilidad.
1. DEFINICIÓN DE LA IDEA DE NEGOCIO (Contexto para la IA)
SkillPath AI es una plataforma inteligente enfocada en orientación profesional y empleabilidad para estudiantes, egresados y jóvenes profesionales. Su objetivo es ayudar a los usuarios a identificar qué habilidades necesitan desarrollar para alcanzar sus metas laborales mediante Inteligencia Artificial. La plataforma analiza el perfil del usuario, sus intereses, objetivos, nivel actual y disponibilidad de aprendizaje para generar rutas de aprendizaje personalizadas y estratégicas basadas en las demandas reales del mercado laboral.
Enfoque Visual Obligatorio: La interfaz debe transmitir aprendizaje, innovación, crecimiento profesional, inteligencia artificial, modernidad y motivación. NO debe verse corporativa tradicional, ni institucional pesada, ni como un sistema administrativo rígido. Debe sentirse como un ecosistema educativo ágil, fresco y dinámico.
2. SISTEMA DE DISEÑO (METODOLOGÍA ATOMIC DESIGN)
Construye toda la interfaz utilizando un enfoque estrictamente modular basado en componentes reutilizables:
•	⚛️ ÁTOMOS (Elementos Mínimos):
o	Botones: Botón de acción principal (Azul #0052B4), botón secundario (Bordeado/Ghost), y botón de éxito/progreso (Verde Esmeralda #00C853).
o	Campos de Entrada (Inputs): Cuadros de texto con esquinas redondeadas (12px), iconos internos a la izquierda y texto de marcador de posición (placeholder) de alto contraste.
o	Etiquetas de Estado (Badges): Indicadores redondeados para estados (COMPLETADO, EN PROGRESO, BLOQUEADO).
o	Etiquetas de Prioridad de Mercado: Badges para alertar criticidad (CRÍTICA en rojo sutil con texto oscuro, MEDIA en amarillo sutil con texto oscuro).
o	Tipografía y Jerarquía: Usa fuentes sans-serif geométricas y legibles (ej. Inter o Poppins). Títulos en Bold (#1A1A1A) y párrafos limpios.
•	🧪 MOLÉCULAS (Combinaciones Simples):
o	Grupos de Formulario: Etiqueta de texto (Label) + Campo de entrada (Input Text).
o	Ítems de Lista: Icono de verificación circular (Check ✔️) + Texto de la tarea académica.
o	Tarjetas de Selección de Perfil: Tarjetas interactivas con icono, título en negrita y check de selección para el onboarding (Junior, Intermedio, Senior).
•	🧫 ORGANISMOS (Estructuras Complejas):
o	SIDEBAR MAESTRO MIGRABLE: Menú lateral izquierdo vertical que unifica el logotipo de la marca arriba, los botones con iconos lineales para la navegación al centro, y el avatar/perfil del usuario abajo. Este componente debe ser idéntico y reutilizarse en todas las vistas internas.
o	Medidor de Progreso Circular: Gráfico de anillo interactivo con el porcentaje central destacado.
o	Tarjeta de Habilidad del Mercado (Skill Card): Bloque modular que contiene un icono tecnológico, un badge de prioridad, descripción de la demanda laboral y un botón atómico de "AÑADIR".
3. REGLAS DE ACCESIBILIDAD Y COLOR (CERTIFICACIÓN WCAG 2.1 AAA)
Todos los elementos deben ser validados para superar un ratio de contraste mínimo de 7:1 (Triple A) en WebAIM.org para evitar la fatiga visual:
•	Texto Principal y Títulos: Negro Carbón #1A1A1A sobre fondos blancos.
•	Textos Secundarios y Leyendas: Gris Pizarra Oscuro #404040 sobre fondo blanco (Garantiza ratio 7.02:1). Aplicar en descripciones de módulos bloqueados y subtítulos.
•	Estado del Menú Activo: Si el contenedor seleccionado usa un fondo verde brillante (#00FF87), el texto y el icono internos deben cambiar obligatoriamente a Negro Absoluto #000000 o Azul Marino Profundo #0B192C para cumplir con el estándar AAA.
•	Fondos generales: Blanco Puro #FFFFFF para tarjetas y Gris Claro #F8F9FA para el fondo del lienzo.
4. IDENTIDAD DE MARCA Y NUEVO LOGOTIPO
•	Genera un logotipo moderno para "SkillPath AI".
•	Debe incluir un isotipo geométrico abstracto a la izquierda (que fusione un camino/flecha de crecimiento con un nodo de red neuronal).
•	A la derecha, el nombre de la marca usando la fuente Poppins: "SkillPath" en peso Medium/Semi-bold (Color #0052B4) y "AI" en peso Extra-Bold (Color #0B192C).
5. LAS 13 VISTAS MAESTRAS A GENERAR (CONECTADAS Y COHERENTES)
Utiliza los componentes, la iconografía lineal unificada y las reglas de contraste AAA para diseñar las siguientes 13 pantallas de alta fidelidad:
1.	Landing Page Principal: Presentación del producto, propuesta de valor orientada al crecimiento, beneficios de la IA y botones de llamada a la acción (CTA).
2.	Pantalla de Login / Inicio de Sesión: Contenedor blanco centrado sobre fondo gris, inputs con iconos limpios y botón principal azul.
3.	Pantalla de Registro (Sign Up): Estructura idéntica al Login pero añadiendo el componente atómico para el "Nombre Completo" y checkbox de términos.
4.	Dashboard / Resumen Académico: Panel principal con el organismo Sidebar, medidor circular de Progreso Global ($74\%$), consejos del Mentor IA Estratégico y lista de tareas diarias.
5.	Ruta de Aprendizaje Estructurada: Mapa secuencial de módulos educativos utilizando los badges de estado (COMPLETADO, EN PROGRESO, BLOQUEADO en gris #404040).
6.	Simulador de Trayectoria Profesional: Vista comparativa de roles (ej. Desarrollador Full-Stack vs Científico de Datos Jr.) con gráficos de barras de brechas de habilidades (Skill Gaps).
7.	Análisis de Empleabilidad y Brechas (Gap Analysis): Muestra el Índice de Empleabilidad ($84\%$) y un grid de tarjetas Skill Cards (ej. tecnología Rust Systems) con sus respectivos badges de prioridad en contraste AAA.
8.	Reproductor de Micro-Lecciones Inteligentes: Sidebar izquierdo + reproductor de video central + panel derecho de apuntes estructurados y una caja negra para bloques de código. El código debe usar resaltado de sintaxis con colores pastel brillantes o blanco puro (#FFFFFF) sobre el fondo negro para garantizar legibilidad AAA.
9.	Evaluación Técnica Interactiva: Interfaz limpia estilo test de opción múltiple con estados de selección claros (bordes definidos) para validar habilidades.
10.	Micro-Repasos (Daily Review): Pantalla de gamificación interactiva basada en tarjetas rápidas (Flashcards) con botones de éxito verde brillante para medir la retención.
11.	Diagnóstico Inteligente de Habilidades (Onboarding Inicial): Flujo paso a paso (sin sidebar) con una barra de progreso superior, donde el usuario selecciona mediante tarjetas interactivas su experiencia (Junior, Intermedio, Senior) y su disponibilidad de horas semanales.
12.	Verificación de Resultados (Onboarding Final): Vista previa de la ruta optimizada generada por la IA antes de ingresar al panel, con un resumen estratégico de metas.
13.	Generación de Proyectos Personalizados para Portafolio (Ajustes/Configuración): Panel modular dividido en pestañas (Perfil, Seguridad con interruptor 2FA, Preferencias de accesibilidad y Gestión de suscripción). Incluye el módulo donde la IA propone proyectos prácticos basados en el perfil del usuario.
Nota de Ejecución: Evita los bordes pesados y los diseños monótonos de sistemas administrativos viejos. Genera profundidad visual mediante espacios en blanco generosos, esquinas redondeadas suaves y sombras sutiles. La interfaz debe verse sumamente inteligente, estética, limpia y ultra-legible.
