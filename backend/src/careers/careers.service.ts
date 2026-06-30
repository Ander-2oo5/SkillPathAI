import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class CareersService {
  constructor(private prisma: PrismaService) {}

  async getCategories() {
    return this.prisma.careerCategory.findMany({
      include: { careers: true },
    });
  }

  async getCareersByCategory(categoryId: string) {
    const category = await this.prisma.careerCategory.findUnique({
      where: { id: categoryId },
      include: { careers: true },
    });
    return category?.careers || [];
  }

  async getSpecializations(careerId: string) {
    return this.prisma.specialization.findMany({
      where: { careerId },
    });
  }

  async getQuestions(categoryId: string) {
    return this.prisma.assessmentQuestion.findMany({
      where: { careerCategoryId: categoryId },
    });
  }

  async getModules(categoryId: string) {
    const raw: Record<string, any[]> = {
      tech: [
        { id: '1', title: 'Fundamentos de Programación', status: 'blocked', description: 'Variables, funciones, estructuras de control' },
        { id: '2', title: 'Estructuras de Datos', status: 'blocked', description: 'Arrays, listas, árboles, grafos' },
        { id: '3', title: 'Desarrollo Web Frontend', status: 'blocked', description: 'HTML, CSS, JavaScript moderno' },
        { id: '4', title: 'Frameworks Modernos', status: 'blocked', description: 'React, Vue o Angular' },
        { id: '5', title: 'Backend y APIs', status: 'blocked', description: 'Node.js, Express, REST APIs' },
        { id: '6', title: 'Bases de Datos', status: 'blocked', description: 'SQL, NoSQL, diseño de esquemas' },
        { id: '7', title: 'DevOps Básico', status: 'blocked', description: 'Git, CI/CD, Docker' },
        { id: '8', title: 'Testing y Calidad', status: 'blocked', description: 'Unit tests, integration tests' },
      ],
      education: [
        { id: '1', title: 'Fundamentos de Pedagogía', status: 'blocked', description: 'Teorías del aprendizaje, constructivismo' },
        { id: '2', title: 'Psicología del Desarrollo Infantil', status: 'blocked', description: 'Etapas del desarrollo cognitivo' },
        { id: '3', title: 'Didáctica General', status: 'blocked', description: 'Métodos y técnicas de enseñanza' },
        { id: '4', title: 'Planificación Curricular', status: 'blocked', description: 'Diseño de planes de clase y unidades' },
        { id: '5', title: 'Evaluación Educativa', status: 'blocked', description: 'Técnicas de evaluación formativa y sumativa' },
        { id: '6', title: 'Manejo de Aula', status: 'blocked', description: 'Disciplina positiva, gestión del comportamiento' },
        { id: '7', title: 'Tecnología en Educación', status: 'blocked', description: 'Herramientas digitales para el aula' },
        { id: '8', title: 'Educación Inclusiva', status: 'blocked', description: 'Adaptaciones curriculares, NEE' },
      ],
      health: [
        { id: '1', title: 'Anatomía Básica', status: 'blocked', description: 'Sistemas del cuerpo humano' },
        { id: '2', title: 'Fisiología Fundamental', status: 'blocked', description: 'Funcionamiento de órganos y sistemas' },
        { id: '3', title: 'Bioseguridad y Asepsia', status: 'blocked', description: 'Protocolos de higiene y seguridad' },
        { id: '4', title: 'Farmacología Básica', status: 'blocked', description: 'Clasificación y administración de medicamentos' },
        { id: '5', title: 'Primeros Auxilios', status: 'blocked', description: 'RCP, atención de emergencias' },
        { id: '6', title: 'Semiología Clínica', status: 'blocked', description: 'Signos, síntomas, exploración física' },
        { id: '7', title: 'Ética Médica', status: 'blocked', description: 'Bioética, consentimiento informado' },
        { id: '8', title: 'Práctica Clínica', status: 'blocked', description: 'Atención al paciente, historia clínica' },
      ],
      engineering: [
        { id: '1', title: 'Cálculo Diferencial', status: 'blocked', description: 'Derivadas, límites, continuidad' },
        { id: '2', title: 'Física Mecánica', status: 'blocked', description: 'Cinemática, dinámica, energía' },
        { id: '3', title: 'Resistencia de Materiales', status: 'blocked', description: 'Esfuerzos, deformaciones, flexión' },
        { id: '4', title: 'CAD y Dibujo Técnico', status: 'blocked', description: 'AutoCAD, SolidWorks, planos' },
        { id: '5', title: 'Circuitos Eléctricos', status: 'blocked', description: 'Ley de Ohm, análisis de circuitos' },
        { id: '6', title: 'Termodinámica', status: 'blocked', description: 'Leyes, ciclos, máquinas térmicas' },
        { id: '7', title: 'Gestión de Proyectos', status: 'blocked', description: 'Planeación, cronogramas, costos' },
        { id: '8', title: 'Metodología de Investigación', status: 'blocked', description: 'Diseño experimental, análisis de datos' },
      ],
      business: [
        { id: '1', title: 'Contabilidad Básica', status: 'blocked', description: 'Asientos contables, balance general' },
        { id: '2', title: 'Matemáticas Financieras', status: 'blocked', description: 'Interés, valor del dinero en el tiempo' },
        { id: '3', title: 'Marketing Estratégico', status: 'blocked', description: 'Las 4 Ps, segmentación de mercado' },
        { id: '4', title: 'Análisis Financiero', status: 'blocked', description: 'Ratios, estados financieros' },
        { id: '5', title: 'Gestión de Proyectos', status: 'blocked', description: 'Metodologías ágiles, Gantt, Scrum' },
        { id: '6', title: 'Recursos Humanos', status: 'blocked', description: 'Reclutamiento, capacitación, clima laboral' },
        { id: '7', title: 'Excel Avanzado', status: 'blocked', description: 'Tablas dinámicas, macros, dashboards' },
        { id: '8', title: 'Estrategia Empresarial', status: 'blocked', description: 'FODA, Porter, ventaja competitiva' },
      ],
      design: [
        { id: '1', title: 'Fundamentos del Diseño', status: 'blocked', description: 'Color, composición, tipografía' },
        { id: '2', title: 'Herramientas Digitales', status: 'blocked', description: 'Photoshop, Illustrator, Figma' },
        { id: '3', title: 'Teoría del Color', status: 'blocked', description: 'Psicología del color, armonías' },
        { id: '4', title: 'Tipografía', status: 'blocked', description: 'Clasificación, legibilidad, jerarquía' },
        { id: '5', title: 'Diseño de Marca', status: 'blocked', description: 'Branding, identidad visual' },
        { id: '6', title: 'Diseño Editorial', status: 'blocked', description: 'Maquetación, retícula' },
        { id: '7', title: 'UX/UI', status: 'blocked', description: 'Experiencia de usuario, interfaces' },
        { id: '8', title: 'Portafolio Profesional', status: 'blocked', description: 'Presentación de proyectos' },
      ],
      law: [
        { id: '1', title: 'Introducción al Derecho', status: 'blocked', description: 'Conceptos jurídicos fundamentales' },
        { id: '2', title: 'Derecho Constitucional', status: 'blocked', description: 'Constitución, garantías' },
        { id: '3', title: 'Derecho Civil', status: 'blocked', description: 'Personas, contratos, obligaciones' },
        { id: '4', title: 'Derecho Penal', status: 'blocked', description: 'Teoría del delito, penas' },
        { id: '5', title: 'Derecho Laboral', status: 'blocked', description: 'Contratos, seguridad social' },
        { id: '6', title: 'Derecho Comercial', status: 'blocked', description: 'Sociedades, títulos valores' },
        { id: '7', title: 'Litigación', status: 'blocked', description: 'Técnicas de juicio' },
        { id: '8', title: 'Deontología Jurídica', status: 'blocked', description: 'Ética profesional' },
      ],
      communication: [
        { id: '1', title: 'Teoría de la Comunicación', status: 'blocked', description: 'Modelos y procesos comunicativos' },
        { id: '2', title: 'Redacción Periodística', status: 'blocked', description: 'Géneros informativos' },
        { id: '3', title: 'Comunicación Digital', status: 'blocked', description: 'Redes sociales, contenido digital' },
        { id: '4', title: 'Producción Audiovisual', status: 'blocked', description: 'Video, edición, guión' },
        { id: '5', title: 'Publicidad y Marketing', status: 'blocked', description: 'Estrategias publicitarias' },
        { id: '6', title: 'Relaciones Públicas', status: 'blocked', description: 'Gestión de imagen corporativa' },
        { id: '7', title: 'Investigación en Comunicación', status: 'blocked', description: 'Métodos y técnicas' },
        { id: '8', title: 'Ética y Deontología', status: 'blocked', description: 'Responsabilidad profesional' },
      ],
      sciences: [
        { id: '1', title: 'Método Científico', status: 'blocked', description: 'Investigación y experimentación' },
        { id: '2', title: 'Matemáticas Aplicadas', status: 'blocked', description: 'Cálculo, estadística' },
        { id: '3', title: 'Laboratorio', status: 'blocked', description: 'Técnicas de laboratorio' },
        { id: '4', title: 'Análisis de Datos', status: 'blocked', description: 'Estadística, gráficos' },
        { id: '5', title: 'Comunicación Científica', status: 'blocked', description: 'Artículos, presentaciones' },
        { id: '6', title: 'Especialización', status: 'blocked', description: 'Área de profundización' },
        { id: '7', title: 'Proyecto de Investigación', status: 'blocked', description: 'Tesis o proyecto final' },
        { id: '8', title: 'Ética en Ciencias', status: 'blocked', description: 'Bioética, integridad científica' },
      ],
      agriculture: [
        { id: '1', title: 'Ciencias del Suelo', status: 'blocked', description: 'Composición, fertilidad' },
        { id: '2', title: 'Fitotecnia', status: 'blocked', description: 'Producción de cultivos' },
        { id: '3', title: 'Sanidad Vegetal', status: 'blocked', description: 'Plagas, enfermedades' },
        { id: '4', title: 'Manejo de Recursos', status: 'blocked', description: 'Agua, suelo' },
        { id: '5', title: 'Agroindustria', status: 'blocked', description: 'Procesamiento de productos' },
        { id: '6', title: 'Economía Agraria', status: 'blocked', description: 'Mercados, costos' },
        { id: '7', title: 'Agricultura Sostenible', status: 'blocked', description: 'Prácticas ecológicas' },
        { id: '8', title: 'Innovación Agrícola', status: 'blocked', description: 'Tecnología en el campo' },
      ],
      hospitality: [
        { id: '1', title: 'Introducción al Turismo', status: 'blocked', description: 'Conceptos fundamentales' },
        { id: '2', title: 'Gestión Hotelera', status: 'blocked', description: 'Operaciones hoteleras' },
        { id: '3', title: 'Servicio al Cliente', status: 'blocked', description: 'Excelencia en servicio' },
        { id: '4', title: 'Gastronomía Básica', status: 'blocked', description: 'Cocina, técnicas' },
        { id: '5', title: 'Planificación Turística', status: 'blocked', description: 'Destinos, rutas' },
        { id: '6', title: 'Marketing Turístico', status: 'blocked', description: 'Promoción de destinos' },
        { id: '7', title: 'Gestión de Eventos', status: 'blocked', description: 'Organización, logística' },
        { id: '8', title: 'Turismo Sostenible', status: 'blocked', description: 'Responsabilidad ambiental' },
      ],
      trades: [
        { id: '1', title: 'Seguridad en el Trabajo', status: 'blocked', description: 'Normas, prevención' },
        { id: '2', title: 'Herramientas Básicas', status: 'blocked', description: 'Uso y mantenimiento' },
        { id: '3', title: 'Materiales', status: 'blocked', description: 'Tipos y aplicaciones' },
        { id: '4', title: 'Técnicas Avanzadas', status: 'blocked', description: 'Especialización' },
        { id: '5', title: 'Planificación de Obra', status: 'blocked', description: 'Presupuestos, cronogramas' },
        { id: '6', title: 'Normatividad', status: 'blocked', description: 'Reglamentos, códigos' },
        { id: '7', title: 'Supervisión', status: 'blocked', description: 'Liderazgo de equipos' },
        { id: '8', title: 'Emprendimiento', status: 'blocked', description: 'Creación de negocio propio' },
      ],
    };

    const result = raw[categoryId] || raw['tech'];
    return result.map((m, i) => i === 0 ? { ...m, status: 'in-progress' } : m);
  }

  async getRoles(categoryId: string) {
    const roles: Record<string, any[]> = {
      tech: [
        { id: 'frontend-dev', title: 'Desarrollador Frontend', skills: [{ name: 'JavaScript', current: 60, required: 85 }, { name: 'React', current: 40, required: 80 }, { name: 'CSS/Tailwind', current: 70, required: 85 }] },
        { id: 'backend-dev', title: 'Desarrollador Backend', skills: [{ name: 'Node.js', current: 50, required: 85 }, { name: 'Bases de Datos', current: 40, required: 75 }, { name: 'APIs REST', current: 55, required: 80 }] },
        { id: 'fullstack-dev', title: 'Desarrollador Full-Stack', skills: [{ name: 'Frontend', current: 50, required: 80 }, { name: 'Backend', current: 45, required: 80 }, { name: 'DevOps', current: 30, required: 60 }] },
        { id: 'data-analyst', title: 'Analista de Datos', skills: [{ name: 'SQL', current: 40, required: 85 }, { name: 'Python', current: 30, required: 75 }, { name: 'Visualización', current: 50, required: 70 }] },
      ],
      health: [
        { id: 'clinical-md', title: 'Médico Clínico', skills: [{ name: 'Diagnóstico', current: 50, required: 85 }, { name: 'Farmacología', current: 40, required: 80 }, { name: 'Comunicación', current: 70, required: 85 }] },
        { id: 'surgeon', title: 'Cirujano', skills: [{ name: 'Técnica Quirúrgica', current: 30, required: 85 }, { name: 'Anatomía', current: 60, required: 90 }, { name: 'Cuidados Intensivos', current: 40, required: 75 }] },
        { id: 'nurse', title: 'Enfermero/a', skills: [{ name: 'Cuidados Básicos', current: 60, required: 85 }, { name: 'Farmacología', current: 40, required: 75 }, { name: 'Bioseguridad', current: 70, required: 90 }] },
      ],
      engineering: [
        { id: 'civil-engineer', title: 'Ingeniero Civil', skills: [{ name: 'Cálculo Estructural', current: 40, required: 85 }, { name: 'CAD', current: 60, required: 80 }, { name: 'Gestión de Proyectos', current: 30, required: 70 }] },
        { id: 'mechanical-engineer', title: 'Ingeniero Mecánico', skills: [{ name: 'Termodinámica', current: 50, required: 85 }, { name: 'Diseño Mecánico', current: 40, required: 80 }, { name: 'Materiales', current: 60, required: 75 }] },
      ],
      business: [
        { id: 'financial-analyst', title: 'Analista Financiero', skills: [{ name: 'Análisis Financiero', current: 50, required: 85 }, { name: 'Excel Avanzado', current: 60, required: 80 }, { name: 'Contabilidad', current: 40, required: 75 }] },
        { id: 'marketing-manager', title: 'Gerente de Marketing', skills: [{ name: 'Marketing Digital', current: 50, required: 85 }, { name: 'Analítica', current: 40, required: 75 }, { name: 'Estrategia', current: 60, required: 80 }] },
      ],
      design: [
        { id: 'ui-designer', title: 'Diseñador UI', skills: [{ name: 'Figma', current: 60, required: 85 }, { name: 'Sistemas de Diseño', current: 40, required: 80 }, { name: 'Prototipado', current: 50, required: 75 }] },
        { id: 'graphic-designer', title: 'Diseñador Gráfico', skills: [{ name: 'Adobe Suite', current: 60, required: 85 }, { name: 'Branding', current: 40, required: 75 }, { name: 'Tipografía', current: 50, required: 70 }] },
      ],
      education: [
        { id: 'teacher', title: 'Docente', skills: [{ name: 'Didáctica', current: 50, required: 85 }, { name: 'Evaluación', current: 40, required: 75 }, { name: 'Manejo de Aula', current: 60, required: 80 }] },
        { id: 'edu-coordinator', title: 'Coordinador Educativo', skills: [{ name: 'Gestión Curricular', current: 40, required: 85 }, { name: 'Liderazgo', current: 50, required: 80 }, { name: 'Planificación', current: 60, required: 75 }] },
      ],
      law: [
        { id: 'lawyer', title: 'Abogado', skills: [{ name: 'Argumentación', current: 50, required: 85 }, { name: 'Redacción Jurídica', current: 60, required: 85 }, { name: 'Investigación Legal', current: 40, required: 75 }] },
        { id: 'legal-advisor', title: 'Asesor Legal', skills: [{ name: 'Derecho Corporativo', current: 40, required: 80 }, { name: 'Negociación', current: 60, required: 75 }, { name: 'Análisis Contractual', current: 50, required: 85 }] },
      ],
      communication: [
        { id: 'journalist', title: 'Periodista', skills: [{ name: 'Redacción', current: 60, required: 85 }, { name: 'Investigación', current: 40, required: 80 }, { name: 'Producción Multimedia', current: 30, required: 70 }] },
        { id: 'content-manager', title: 'Content Manager', skills: [{ name: 'Estrategia de Contenido', current: 50, required: 85 }, { name: 'SEO', current: 40, required: 75 }, { name: 'Analítica', current: 30, required: 70 }] },
      ],
      sciences: [
        { id: 'research-scientist', title: 'Científico de Investigación', skills: [{ name: 'Método Científico', current: 60, required: 90 }, { name: 'Análisis de Datos', current: 50, required: 85 }, { name: 'Redacción Científica', current: 40, required: 80 }] },
        { id: 'lab-technician', title: 'Técnico de Laboratorio', skills: [{ name: 'Técnicas de Laboratorio', current: 60, required: 85 }, { name: 'Bioseguridad', current: 70, required: 90 }, { name: 'Instrumentación', current: 50, required: 80 }] },
      ],
      agriculture: [
        { id: 'agronomist', title: 'Ingeniero Agrónomo', skills: [{ name: 'Manejo de Cultivos', current: 50, required: 85 }, { name: 'Suelos', current: 40, required: 80 }, { name: 'Riego', current: 60, required: 75 }] },
        { id: 'vet-assistant', title: 'Asistente Veterinario', skills: [{ name: 'Cuidado Animal', current: 60, required: 85 }, { name: 'Primeros Auxilios', current: 40, required: 75 }, { name: 'Bioseguridad', current: 50, required: 80 }] },
      ],
      hospitality: [
        { id: 'hotel-manager', title: 'Gerente Hotelero', skills: [{ name: 'Gestión Hotelera', current: 50, required: 85 }, { name: 'Atención al Cliente', current: 60, required: 90 }, { name: 'Costos', current: 40, required: 75 }] },
        { id: 'tour-guide', title: 'Guía Turístico', skills: [{ name: 'Idiomas', current: 50, required: 80 }, { name: 'Historia/Cultura', current: 60, required: 75 }, { name: 'Servicio al Cliente', current: 70, required: 85 }] },
      ],
      trades: [
        { id: 'electrician', title: 'Electricista', skills: [{ name: 'Instalaciones Eléctricas', current: 50, required: 85 }, { name: 'Lectura de Planos', current: 40, required: 75 }, { name: 'Seguridad', current: 60, required: 90 }] },
        { id: 'construction-tech', title: 'Técnico en Construcción', skills: [{ name: 'Albañilería', current: 60, required: 85 }, { name: 'Lectura de Planos', current: 40, required: 75 }, { name: 'Presupuestos', current: 30, required: 70 }] },
      ],
    };
    return roles[categoryId] || [];
  }

  async getSkills(categoryId: string) {
    const skillsMap: Record<string, any[]> = {
      tech: [
        { icon: '💻', title: 'Programación', description: 'Dominio de al menos un lenguaje de programación moderno', priority: 'critical' },
        { icon: '🗄️', title: 'Bases de Datos', description: 'SQL y modelado de datos relacionales', priority: 'critical' },
        { icon: '📊', title: 'Estructuras de Datos', description: 'Conocimiento fundamental para algoritmos eficientes', priority: 'high' },
        { icon: '🔧', title: 'Control de Versiones', description: 'Git y flujos de trabajo colaborativos', priority: 'critical' },
        { icon: '☁️', title: 'Cloud Computing', description: 'AWS, Azure o GCP básico', priority: 'medium' },
        { icon: '🔄', title: 'CI/CD', description: 'Integración y despliegue continuo', priority: 'medium' },
        { icon: '🧪', title: 'Testing', description: 'Pruebas unitarias y de integración', priority: 'high' },
      ],
      health: [
        { icon: '🩺', title: 'Diagnóstico Clínico', description: 'Evaluación y diagnóstico de pacientes basado en evidencia', priority: 'critical' },
        { icon: '💊', title: 'Farmacología', description: 'Conocimiento de medicamentos e interacciones', priority: 'critical' },
        { icon: '🧬', title: 'Anatomía y Fisiología', description: 'Comprensión del cuerpo humano y sus sistemas', priority: 'critical' },
        { icon: '🫀', title: 'Soporte Vital Básico', description: 'RCP, manejo de emergencias y primeros auxilios', priority: 'high' },
        { icon: '📋', title: 'Historia Clínica', description: 'Registro sistemático de información del paciente', priority: 'high' },
        { icon: '🤝', title: 'Comunicación con Pacientes', description: 'Empatía, escucha activa y comunicación clara', priority: 'high' },
        { icon: '🧼', title: 'Bioseguridad', description: 'Protocolos de asepsia y control de infecciones', priority: 'critical' },
      ],
      engineering: [
        { icon: '📐', title: 'Diseño Técnico', description: 'CAD, planos y modelado 3D', priority: 'critical' },
        { icon: '⚡', title: 'Análisis de Sistemas', description: 'Evaluación de sistemas mecánicos, eléctricos o estructurales', priority: 'critical' },
        { icon: '📏', title: 'Matemáticas Aplicadas', description: 'Cálculo, álgebra lineal y estadística para ingeniería', priority: 'critical' },
        { icon: '🛠️', title: 'Gestión de Proyectos', description: 'Planeación, ejecución y control de proyectos', priority: 'high' },
        { icon: '🔬', title: 'Control de Calidad', description: 'Aseguramiento y estándares de calidad', priority: 'high' },
        { icon: '🌱', title: 'Sostenibilidad', description: 'Prácticas sostenibles en proyectos de ingeniería', priority: 'medium' },
      ],
      business: [
        { icon: '📊', title: 'Análisis Financiero', description: 'Interpretación de estados financieros y ratios', priority: 'critical' },
        { icon: '📈', title: 'Planificación Estratégica', description: 'FODA, análisis de mercado y definición de objetivos', priority: 'critical' },
        { icon: '👥', title: 'Liderazgo de Equipos', description: 'Gestión de personas, motivación y resolución de conflictos', priority: 'high' },
        { icon: '💼', title: 'Negociación', description: 'Técnicas de negociación y cierre de acuerdos', priority: 'high' },
        { icon: '📱', title: 'Marketing Digital', description: 'SEO, SEM, redes sociales y content marketing', priority: 'medium' },
        { icon: '📋', title: 'Gestión de Proyectos', description: 'Metodologías ágiles, Scrum, Kanban', priority: 'high' },
      ],
      design: [
        { icon: '🎨', title: 'Diseño Visual', description: 'Composición, color, tipografía y jerarquía visual', priority: 'critical' },
        { icon: '✏️', title: 'Herramientas de Diseño', description: 'Figma, Adobe Creative Suite, Sketch', priority: 'critical' },
        { icon: '🧭', title: 'UX Research', description: 'Investigación de usuarios, pruebas de usabilidad', priority: 'high' },
        { icon: '🖥️', title: 'Prototipado', description: 'Wireframes, mockups y prototipos interactivos', priority: 'high' },
        { icon: '🎯', title: 'Branding', description: 'Identidad de marca, logotipos y guías de estilo', priority: 'high' },
        { icon: '📱', title: 'Diseño Responsive', description: 'Adaptación a múltiples dispositivos y tamaños', priority: 'medium' },
      ],
      education: [
        { icon: '📚', title: 'Planificación Curricular', description: 'Diseño de planes de estudio y unidades didácticas', priority: 'critical' },
        { icon: '🧠', title: 'Psicología Educativa', description: 'Teorías del aprendizaje y desarrollo cognitivo', priority: 'critical' },
        { icon: '📝', title: 'Evaluación', description: 'Técnicas de evaluación formativa y sumativa', priority: 'high' },
        { icon: '💻', title: 'Tecnología Educativa', description: 'Herramientas digitales para el aula virtual', priority: 'high' },
        { icon: '🤝', title: 'Manejo de Aula', description: 'Disciplina positiva y gestión del comportamiento', priority: 'high' },
        { icon: '🌈', title: 'Educación Inclusiva', description: 'Adaptaciones curriculares para NEE', priority: 'medium' },
      ],
      law: [
        { icon: '⚖️', title: 'Argumentación Jurídica', description: 'Construcción de argumentos legales sólidos', priority: 'critical' },
        { icon: '📜', title: 'Interpretación Legal', description: 'Análisis e interpretación de normativas', priority: 'critical' },
        { icon: '✍️', title: 'Redacción Jurídica', description: 'Documentos legales, contratos y dictámenes', priority: 'critical' },
        { icon: '🔍', title: 'Investigación Jurídica', description: 'Búsqueda de jurisprudencia y doctrina', priority: 'high' },
        { icon: '🎤', title: 'Litigación Oral', description: 'Técnicas de juicio y argumentación oral', priority: 'high' },
        { icon: '🤝', title: 'Mediación', description: 'Resolución alternativa de conflictos', priority: 'medium' },
      ],
      communication: [
        { icon: '✍️', title: 'Redacción', description: 'Escritura clara, persuasiva y adaptada al medio', priority: 'critical' },
        { icon: '🎬', title: 'Producción Audiovisual', description: 'Video, edición y postproducción', priority: 'high' },
        { icon: '📱', title: 'Gestión de Redes Sociales', description: 'Estrategia, contenido y analítica en redes', priority: 'high' },
        { icon: '📊', title: 'Analítica de Medios', description: 'Métricas, KPIs y reporting de audiencias', priority: 'high' },
        { icon: '🗣️', title: 'Comunicación Corporativa', description: 'Crisis, relaciones públicas e imagen', priority: 'medium' },
        { icon: '🎯', title: 'Storytelling', description: 'Narrativa digital y creación de contenido', priority: 'high' },
      ],
      sciences: [
        { icon: '🔬', title: 'Método Científico', description: 'Diseño experimental y metodología de investigación', priority: 'critical' },
        { icon: '📊', title: 'Análisis de Datos', description: 'Estadística, interpretación y visualización', priority: 'critical' },
        { icon: '🧪', title: 'Técnicas de Laboratorio', description: 'Procedimientos experimentales y seguridad', priority: 'critical' },
        { icon: '📝', title: 'Redacción Científica', description: 'Artículos, informes y papers académicos', priority: 'high' },
        { icon: '💻', title: 'Programación Científica', description: 'Python, R o MATLAB para análisis', priority: 'medium' },
        { icon: '🤝', title: 'Colaboración', description: 'Trabajo en equipos interdisciplinarios', priority: 'medium' },
      ],
      agriculture: [
        { icon: '🌱', title: 'Manejo de Cultivos', description: 'Técnicas de siembra, fertilización y cosecha', priority: 'critical' },
        { icon: '🧪', title: 'Análisis de Suelos', description: 'Composición, fertilidad y enmiendas', priority: 'critical' },
        { icon: '🐄', title: 'Producción Pecuaria', description: 'Manejo de ganado y sanidad animal', priority: 'high' },
        { icon: '💧', title: 'Riego y Recursos Hídricos', description: 'Sistemas de riego y gestión del agua', priority: 'high' },
        { icon: '🌿', title: 'Sostenibilidad', description: 'Agricultura orgánica y prácticas sostenibles', priority: 'medium' },
        { icon: '📈', title: 'Gestión Agroindustrial', description: 'Cadenas de valor y comercialización', priority: 'medium' },
      ],
      hospitality: [
        { icon: '🌟', title: 'Servicio al Cliente', description: 'Excelencia en atención al cliente y anticipación de necesidades', priority: 'critical' },
        { icon: '🍽️', title: 'Gestión de Operaciones', description: 'Administración de restaurantes, hoteles y eventos', priority: 'critical' },
        { icon: '📋', title: 'Planificación Turística', description: 'Diseño de rutas, paquetes y experiencias', priority: 'high' },
        { icon: '💰', title: 'Gestión de Costos', description: 'Control presupuestario y rentabilidad', priority: 'high' },
        { icon: '🌐', title: 'Idiomas', description: 'Inglés y otros idiomas para la hospitalidad', priority: 'high' },
        { icon: '📱', title: 'Marketing Turístico', description: 'Promoción digital de destinos y servicios', priority: 'medium' },
      ],
      trades: [
        { icon: '🔧', title: 'Habilidad Técnica', description: 'Dominio de herramientas y técnicas del oficio', priority: 'critical' },
        { icon: '📏', title: 'Lectura de Planos', description: 'Interpretación de planos y especificaciones técnicas', priority: 'critical' },
        { icon: '🦺', title: 'Seguridad Laboral', description: 'Normas de seguridad, EPP y prevención de riesgos', priority: 'critical' },
        { icon: '📐', title: 'Cálculo Técnico', description: 'Mediciones, presupuestos y estimaciones', priority: 'high' },
        { icon: '👥', title: 'Trabajo en Equipo', description: 'Coordinación en obra y comunicación efectiva', priority: 'high' },
        { icon: '💼', title: 'Emprendimiento', description: 'Gestión de negocio propio y atención al cliente', priority: 'medium' },
      ],
    };
    return skillsMap[categoryId] || [];
  }

  async getFlashcards(categoryId: string) {
    const flashcards: Record<string, any[]> = {
      tech: [
        { id: 1, question: '¿Qué es una variable?', answer: 'Espacio en memoria para almacenar datos' },
        { id: 2, question: '¿Qué es un bucle?', answer: 'Estructura que repite un bloque de código' },
        { id: 3, question: '¿Qué es una función?', answer: 'Bloque de código reutilizable que realiza una tarea específica' },
        { id: 4, question: '¿Qué es un array?', answer: 'Colección ordenada de elementos' },
        { id: 5, question: '¿Qué es un objeto?', answer: 'Estructura que agrupa datos y funciones relacionadas' },
      ],
      health: [
        { id: 1, question: '¿Cuál es la función principal del corazón?', answer: 'Bombear sangre oxigenada a todo el cuerpo' },
        { id: 2, question: '¿Qué es la presión arterial?', answer: 'La fuerza que ejerce la sangre contra las paredes de las arterias' },
        { id: 3, question: '¿Cuántos huesos tiene el cuerpo humano adulto?', answer: '206 huesos' },
        { id: 4, question: '¿Qué es un antibiótico?', answer: 'Medicamento que combate infecciones bacterianas' },
        { id: 5, question: '¿Qué significa RCP?', answer: 'Reanimación Cardiopulmonar' },
      ],
      engineering: [
        { id: 1, question: '¿Qué es la Ley de Ohm?', answer: 'V = I × R: Voltaje es igual a corriente por resistencia' },
        { id: 2, question: '¿Qué es un momento flector?', answer: 'Fuerza interna que causa flexión en un elemento estructural' },
        { id: 3, question: '¿Qué significa CAD?', answer: 'Computer-Aided Design (Diseño Asistido por Computadora)' },
        { id: 4, question: '¿Qué es la entropía?', answer: 'Medida del desorden en un sistema termodinámico' },
        { id: 5, question: '¿Qué es un diagrama de Gantt?', answer: 'Herramienta visual para planificar y programar proyectos' },
      ],
      business: [
        { id: 1, question: '¿Qué es un estado financiero?', answer: 'Documento que muestra la situación económica de una empresa' },
        { id: 2, question: '¿Qué significa FODA?', answer: 'Fortalezas, Oportunidades, Debilidades y Amenazas' },
        { id: 3, question: '¿Qué es el ROI?', answer: 'Retorno de Inversión, mide la rentabilidad de una inversión' },
        { id: 4, question: '¿Qué es el marketing mix?', answer: 'Las 4 Ps: Producto, Precio, Plaza y Promoción' },
        { id: 5, question: '¿Qué es un KPI?', answer: 'Indicador Clave de Rendimiento para medir éxito' },
      ],
      design: [
        { id: 1, question: '¿Qué es la teoría del color?', answer: 'Estudio de cómo los colores se combinan y su efecto visual' },
        { id: 2, question: '¿Qué significa UX?', answer: 'User Experience (Experiencia de Usuario)' },
        { id: 3, question: '¿Qué es un wireframe?', answer: 'Esqueleto visual de una interfaz sin diseño detallado' },
        { id: 4, question: '¿Qué es la tipografía?', answer: 'Arte y técnica del diseño de letras y caracteres' },
        { id: 5, question: '¿Qué es Figma?', answer: 'Herramienta de diseño colaborativo basada en la nube' },
      ],
      education: [
        { id: 1, question: '¿Qué es la pedagogía?', answer: 'Ciencia que estudia los métodos de enseñanza' },
        { id: 2, question: '¿Qué es el constructivismo?', answer: 'Teoría donde el estudiante construye su propio conocimiento' },
        { id: 3, question: '¿Qué es la evaluación formativa?', answer: 'Evaluación continua para mejorar el proceso de aprendizaje' },
        { id: 4, question: '¿Qué son las NEE?', answer: 'Necesidades Educativas Especiales' },
        { id: 5, question: '¿Qué es un plan de clase?', answer: 'Guía estructurada para impartir una sesión educativa' },
      ],
      law: [
        { id: 1, question: '¿Qué es la Constitución?', answer: 'Norma suprema que rige un Estado' },
        { id: 2, question: '¿Qué es un contrato?', answer: 'Acuerdo de voluntades que genera derechos y obligaciones' },
        { id: 3, question: '¿Qué es la jurisprudencia?', answer: 'Conjunto de decisiones judiciales que interpretan la ley' },
        { id: 4, question: '¿Qué es el debido proceso?', answer: 'Garantía de un juicio justo con todas las formalidades legales' },
        { id: 5, question: '¿Qué es una demanda?', answer: 'Acto procesal que inicia una acción judicial' },
      ],
      communication: [
        { id: 1, question: '¿Qué son las 5 W?', answer: 'Who, What, When, Where, Why (preguntas base del periodismo)' },
        { id: 2, question: '¿Qué es un lead periodístico?', answer: 'Primer párrafo que resume lo más importante de la noticia' },
        { id: 3, question: '¿Qué es SEO?', answer: 'Optimización para motores de búsqueda (Search Engine Optimization)' },
        { id: 4, question: '¿Qué es un media kit?', answer: 'Documento que resume información comercial de un medio' },
        { id: 5, question: '¿Qué es el engagement?', answer: 'Nivel de interacción de una audiencia con el contenido' },
      ],
      sciences: [
        { id: 1, question: '¿Qué es el método científico?', answer: 'Proceso sistemático para adquirir conocimiento mediante observación y experimentación' },
        { id: 2, question: '¿Qué es una hipótesis?', answer: 'Suposición verificable que guía una investigación' },
        { id: 3, question: '¿Qué es la variable independiente?', answer: 'Factor que el investigador manipula en un experimento' },
        { id: 4, question: '¿Qué es un paper científico?', answer: 'Artículo académico que reporta resultados de investigación' },
        { id: 5, question: '¿Qué es el peer review?', answer: 'Revisión por pares para validar investigación científica' },
      ],
      agriculture: [
        { id: 1, question: '¿Qué es el pH del suelo?', answer: 'Medida de acidez o alcalinidad que afecta la disponibilidad de nutrientes' },
        { id: 2, question: '¿Qué es la rotación de cultivos?', answer: 'Alternar especies vegetales para mantener la fertilidad del suelo' },
        { id: 3, question: '¿Qué es un fertilizante?', answer: 'Sustancia que aporta nutrientes al suelo para mejorar el crecimiento' },
        { id: 4, question: '¿Qué es el compostaje?', answer: 'Proceso de descomposición de materia orgánica para crear abono natural' },
        { id: 5, question: '¿Qué es un sistema de riego por goteo?', answer: 'Método que suministra agua directamente a la raíz gota a gota' },
      ],
      hospitality: [
        { id: 1, question: '¿Qué es el turismo sostenible?', answer: 'Turismo que minimiza el impacto ambiental y beneficia a comunidades locales' },
        { id: 2, question: '¿Qué es un all-inclusive?', answer: 'Régimen hotelero que incluye todos los servicios en un solo precio' },
        { id: 3, question: '¿Qué es la tasa de ocupación?', answer: 'Porcentaje de habitaciones ocupadas en un hotel' },
        { id: 4, question: '¿Qué es el revenue management?', answer: 'Gestión de ingresos mediante precios dinámicos' },
        { id: 5, question: '¿Qué significa OTA?', answer: 'Online Travel Agency (agencia de viajes en línea)' },
      ],
      trades: [
        { id: 1, question: '¿Qué es un cortocircuito?', answer: 'Conexión directa entre fase y neutro que genera sobrecorriente' },
        { id: 2, question: '¿Qué es la carga viva en construcción?', answer: 'Carga temporal como personas, muebles o equipos' },
        { id: 3, question: '¿Qué es un disyuntor?', answer: 'Dispositivo de seguridad que interrumpe el flujo eléctrico ante sobrecarga' },
        { id: 4, question: '¿Qué es una soldadura MIG?', answer: 'Soldadura con gas protector y electrodo consumible continuo' },
        { id: 5, question: '¿Qué son los EPP?', answer: 'Equipos de Protección Personal (casco, guantes, lentes)' },
      ],
    };
    return flashcards[categoryId] || [];
  }

  async getLessons(categoryId: string) {
    const lessons: Record<string, any> = {
      tech: {
        title: 'Fundamentos de Programación',
        content: 'La programación es el proceso de crear instrucciones que una computadora puede ejecutar para resolver problemas. En esta lección aprenderás los conceptos fundamentales que todo programador debe dominar.',
        sections: [
          { title: 'Variables y Tipos de Datos', content: 'Las variables almacenan datos en memoria. Los tipos principales son: number, string, boolean, array y object. Cada tipo tiene operaciones específicas que permiten manipular los datos de forma eficiente.' },
          { title: 'Estructuras de Control', content: 'Los condicionales (if/else) y bucles (for, while) permiten controlar el flujo de ejecución del programa. Toman decisiones basadas en condiciones y repiten bloques de código según sea necesario.' },
          { title: 'Funciones', content: 'Las funciones encapsulan lógica reutilizable. Reciben parámetros de entrada, procesan datos y devuelven resultados. Son la base del código modular y mantenible.' },
        ],
        duration: '45 min',
        level: 'Básico',
      },
      health: {
        title: 'Anatomía y Fisiología Básica',
        content: 'El cuerpo humano es un sistema complejo de órganos y tejidos que trabajan en conjunto. Esta lección cubre los fundamentos de anatomía y fisiología esenciales para cualquier profesional de la salud.',
        sections: [
          { title: 'Sistemas del Cuerpo', content: 'El cuerpo humano tiene 11 sistemas principales: circulatorio, respiratorio, digestivo, nervioso, muscular, esquelético, endocrino, linfático, urinario, reproductor e integumentario.' },
          { title: 'Homeostasis', content: 'La homeostasis es la capacidad del cuerpo de mantener un ambiente interno estable. Regula temperatura, pH, glucosa y otras variables mediante mecanismos de retroalimentación.' },
          { title: 'Planos Anatómicos', content: 'Los planos anatómicos (sagital, coronal y transversal) son referencias espaciales para describir la ubicación de estructuras del cuerpo humano.' },
        ],
        duration: '40 min',
        level: 'Básico',
      },
      engineering: {
        title: 'Principios de Ingeniería',
        content: 'La ingeniería aplica principios científicos y matemáticos para diseñar, construir y mantener estructuras, máquinas y sistemas. Esta lección introduce los fundamentos comunes a todas las ramas de la ingeniería.',
        sections: [
          { title: 'Método de Ingeniería', content: 'El método de ingeniería sigue: identificación del problema, investigación, especificaciones, diseño, prototipado, pruebas e iteración. Es un proceso sistemático de resolución.' },
          { title: 'Análisis Dimensional', content: 'El análisis dimensional verifica la consistencia de ecuaciones físicas. Las dimensiones fundamentales son: masa (M), longitud (L), tiempo (T), corriente (I), temperatura (θ).' },
          { title: 'Gestión de Proyectos', content: 'La gestión de proyectos en ingeniería incluye planificación, asignación de recursos, cronogramas, control de costos y aseguramiento de calidad.' },
        ],
        duration: '50 min',
        level: 'Básico',
      },
      business: {
        title: 'Fundamentos de Administración',
        content: 'La administración de empresas coordina recursos humanos, financieros y materiales para alcanzar objetivos organizacionales. Esta lección cubre los conceptos fundamentales de gestión empresarial.',
        sections: [
          { title: 'Funciones Administrativas', content: 'Las cuatro funciones administrativas son: planificar (definir objetivos), organizar (asignar recursos), dirigir (liderar equipos) y controlar (medir resultados).' },
          { title: 'Análisis Financiero', content: 'El análisis financiero evalúa la salud económica mediante estados financieros, ratios de liquidez, rentabilidad y endeudamiento. Herramienta clave para la toma de decisiones.' },
          { title: 'Estrategia Competitiva', content: 'La estrategia competitiva define cómo una empresa se diferencia en el mercado. Incluye análisis FODA, cinco fuerzas de Porter y propuesta de valor.' },
        ],
        duration: '45 min',
        level: 'Básico',
      },
      design: {
        title: 'Fundamentos del Diseño',
        content: 'El diseño es la disciplina que combina creatividad y funcionalidad para resolver problemas visuales y de interacción. Esta lección introduce los principios esenciales del diseño.',
        sections: [
          { title: 'Principios del Diseño', content: 'Los principios fundamentales son: equilibrio, contraste, énfasis, movimiento, patrón, ritmo y unidad. Guían la composición visual efectiva.' },
          { title: 'Teoría del Color', content: 'El color tiene tres propiedades: tono, saturación y brillo. La rueda cromática muestra relaciones entre colores: complementarios, análogos y triádicos.' },
          { title: 'Tipografía', content: 'La tipografía estudia la selección y uso de fuentes. Clasificación: serif, sans-serif, script y display. La legibilidad y jerarquía son clave en la comunicación visual.' },
        ],
        duration: '40 min',
        level: 'Básico',
      },
      education: {
        title: 'Introducción a la Pedagogía',
        content: 'La pedagogía es la ciencia que estudia los procesos de enseñanza y aprendizaje. Esta lección explora las teorías fundamentales y su aplicación práctica en el aula.',
        sections: [
          { title: 'Teorías del Aprendizaje', content: 'Las principales teorías son: conductismo (estímulo-respuesta), cognitivismo (procesos mentales), constructivismo (construcción activa) y conectivismo (aprendizaje en red).' },
          { title: 'Didáctica', content: 'La didáctica estudia los métodos y técnicas de enseñanza. Incluye estrategias como aprendizaje basado en proyectos, aula invertida y gamificación.' },
          { title: 'Evaluación Educativa', content: 'La evaluación puede ser diagnóstica (inicial), formativa (proceso) o sumativa (final). Mide logros de aprendizaje y guía la mejora continua.' },
        ],
        duration: '45 min',
        level: 'Básico',
      },
      law: {
        title: 'Introducción al Derecho',
        content: 'El derecho es el conjunto de normas que regulan la convivencia social. Esta lección introduce los conceptos jurídicos fundamentales y la estructura del sistema legal.',
        sections: [
          { title: 'Fuentes del Derecho', content: 'Las fuentes son: la ley (norma escrita), la costumbre (práctica social), la jurisprudencia (decisiones judiciales) y la doctrina (opiniones de expertos).' },
          { title: 'Ramas del Derecho', content: 'Las principales ramas son: derecho constitucional, civil, penal, laboral, comercial, administrativo, internacional y procesal.' },
          { title: 'Jerarquía Normativa', content: 'La pirámide de Kelsen organiza las normas jerárquicamente: Constitución, leyes orgánicas, leyes ordinarias, reglamentos y resoluciones.' },
        ],
        duration: '45 min',
        level: 'Básico',
      },
      communication: {
        title: 'Fundamentos de la Comunicación',
        content: 'La comunicación es el proceso de transmitir información entre emisor y receptor. Esta lección cubre los principios básicos de la comunicación efectiva en medios digitales y tradicionales.',
        sections: [
          { title: 'Modelo Comunicativo', content: 'Elementos del proceso: emisor, mensaje, canal, receptor, código, contexto y retroalimentación. La comunicación es efectiva cuando el mensaje se comprende.' },
          { title: 'Géneros Periodísticos', content: 'Los géneros se clasifican en informativos (noticia, reportaje), de opinión (editorial, columna) e híbridos (crónica, entrevista).' },
          { title: 'Comunicación Digital', content: 'La comunicación digital incluye redes sociales, blogs, podcasts y video. Las claves son: contenido relevante, interacción y métricas de audiencia.' },
        ],
        duration: '40 min',
        level: 'Básico',
      },
      sciences: {
        title: 'Método Científico',
        content: 'El método científico es el proceso sistemático para generar conocimiento válido. Esta lección explica sus etapas y su aplicación en la investigación científica.',
        sections: [
          { title: 'Etapas del Método', content: 'Las etapas son: observación, formulación de hipótesis, experimentación, análisis de resultados y conclusiones. Es un proceso cíclico y autocorrector.' },
          { title: 'Diseño Experimental', content: 'El diseño experimental incluye: grupo control, variable independiente, variable dependiente, repeticiones y aleatorización. Controla factores externos.' },
          { title: 'Comunicación Científica', content: 'Los resultados se comunican mediante papers, presentaciones y posters. La estructura IMRyD (Introducción, Métodos, Resultados y Discusión) es el estándar.' },
        ],
        duration: '50 min',
        level: 'Básico',
      },
      agriculture: {
        title: 'Fundamentos de Agronomía',
        content: 'La agronomía estudia los principios de producción agrícola sostenible. Esta lección introduce los conceptos básicos del manejo de cultivos y recursos naturales.',
        sections: [
          { title: 'El Suelo', content: 'El suelo está compuesto de minerales, materia orgánica, agua y aire. Su fertilidad depende del pH, nutrientes (N, P, K) y estructura.' },
          { title: 'Manejo de Cultivos', content: 'El manejo incluye: preparación del terreno, siembra, fertilización, riego, control de plagas y cosecha. Cada cultivo tiene requisitos específicos.' },
          { title: 'Sostenibilidad', content: 'La agricultura sostenible busca equilibrar productividad con cuidado ambiental. Prácticas: rotación de cultivos, compostaje, control biológico de plagas.' },
        ],
        duration: '40 min',
        level: 'Básico',
      },
      hospitality: {
        title: 'Introducción al Turismo',
        content: 'El turismo es una de las industrias más grandes del mundo. Esta lección cubre los fundamentos de la gestión turística y hotelera.',
        sections: [
          { title: 'Tipos de Turismo', content: 'Turismo: de sol y playa, cultural, de aventura, ecológico, gastronómico, médico y de negocios. Cada tipo tiene necesidades y perfiles distintos.' },
          { title: 'Gestión Hotelera', content: 'La gestión hotelera abarca: recepción, reservas, housekeeping, alimentos y bebidas, mantenimiento y revenue management.' },
          { title: 'Atención al Cliente', content: 'La excelencia en servicio al cliente incluye: anticipación de necesidades, lenguaje corporal positivo, resolución de quejas y superación de expectativas.' },
        ],
        duration: '40 min',
        level: 'Básico',
      },
      trades: {
        title: 'Seguridad en el Trabajo',
        content: 'La seguridad laboral es fundamental en todos los oficios. Esta lección cubre las normas, equipos y prácticas para trabajar de forma segura.',
        sections: [
          { title: 'Equipos de Protección', content: 'Los EPP básicos incluyen: casco, guantes, lentes de seguridad, botas con punta de acero, arnés y protección auditiva. Cada oficio requiere EPP específicos.' },
          { title: 'Normas de Seguridad', content: 'Las normas incluyen: señalización de áreas, procedimientos de bloqueo/etiquetado, manejo de materiales peligrosos y protocolos de emergencia.' },
          { title: 'Prevención de Riesgos', content: 'La prevención identifica riesgos antes de que causen daño. Incluye análisis de seguridad, inspecciones regulares y capacitación continua.' },
        ],
        duration: '35 min',
        level: 'Básico',
      },
    };
    return lessons[categoryId] || null;
  }

  async getAnalysis(categoryId: string) {
    const analysisMap: Record<string, any> = {
      tech: {
        strengths: [
          'Sólida base en lógica de programación',
          'Experiencia con JavaScript y TypeScript',
          'Conocimiento de control de versiones con Git',
          'Capacidad de aprendizaje autodidacta',
        ],
        improvements: [
          'Fortalecer conocimientos en bases de datos relacionales',
          'Profundizar en testing automatizado',
          'Mejorar habilidades de arquitectura de software',
          'Ganar experiencia en cloud computing',
        ],
      },
      health: {
        strengths: [
          'Conocimiento sólido en anatomía y fisiología',
          'Habilidades de comunicación con pacientes',
          'Compromiso con la ética profesional',
          'Capacidad de trabajo bajo presión',
        ],
        improvements: [
          'Fortalecer conocimientos en farmacología clínica',
          'Actualizar técnicas de diagnóstico por imagen',
          'Desarrollar habilidades en investigación clínica',
          'Mejorar manejo de historias clínicas electrónicas',
        ],
      },
      engineering: {
        strengths: [
          'Pensamiento analítico y resolución de problemas',
          'Base sólida en matemáticas y física',
          'Conocimiento de herramientas CAD',
          'Capacidad de trabajo multidisciplinario',
        ],
        improvements: [
          'Fortalecer habilidades en gestión de proyectos',
          'Profundizar en normativas y códigos vigentes',
          'Mejorar conocimientos en sostenibilidad',
          'Desarrollar habilidades de liderazgo técnico',
        ],
      },
      business: {
        strengths: [
          'Visión estratégica y análisis de mercado',
          'Capacidad de toma de decisiones basada en datos',
          'Habilidades de comunicación y negociación',
          'Conocimiento de fundamentos financieros',
        ],
        improvements: [
          'Fortalecer habilidades en marketing digital',
          'Profundizar en analytics y business intelligence',
          'Mejorar capacidades de gestión del cambio',
          'Desarrollar habilidades en metodologías ágiles',
        ],
      },
      design: {
        strengths: [
          'Creatividad e innovación en soluciones visuales',
          'Dominio de herramientas de diseño digital',
          'Comprensión de principios de UX/UI',
          'Capacidad de abstracción y conceptualización',
        ],
        improvements: [
          'Fortalecer conocimientos de diseño responsive',
          'Profundizar en investigación de usuarios',
          'Mejorar habilidades de prototipado avanzado',
          'Desarrollar portfolio profesional sólido',
        ],
      },
      education: {
        strengths: [
          'Vocación y compromiso con la enseñanza',
          'Conocimiento de teorías del aprendizaje',
          'Capacidad de adaptación a diferentes estilos',
          'Habilidades de comunicación y empatía',
        ],
        improvements: [
          'Fortalecer uso de tecnología educativa',
          'Profundizar en educación inclusiva',
          'Mejorar técnicas de evaluación formativa',
          'Desarrollar habilidades en investigación educativa',
        ],
      },
      law: {
        strengths: [
          'Capacidad de análisis y argumentación',
          'Conocimiento de fundamentos jurídicos',
          'Habilidades de investigación legal',
          'Ética profesional y responsabilidad',
        ],
        improvements: [
          'Fortalecer habilidades de litigación oral',
          'Profundizar en derecho digital y nuevas tecnologías',
          'Mejorar redacción de documentos legales complejos',
          'Desarrollar habilidades en mediación',
        ],
      },
      communication: {
        strengths: [
          'Excelente redacción y comunicación escrita',
          'Creatividad para generación de contenido',
          'Conocimiento de medios digitales y redes sociales',
          'Capacidad de análisis de audiencias',
        ],
        improvements: [
          'Fortalecer producción audiovisual',
          'Profundizar en analítica de medios',
          'Mejorar habilidades de SEO y SEM',
          'Desarrollar estrategias de comunicación de crisis',
        ],
      },
      sciences: {
        strengths: [
          'Pensamiento crítico y método científico',
          'Capacidad de análisis cuantitativo',
          'Conocimiento de técnicas experimentales',
          'Precisión y atención al detalle',
        ],
        improvements: [
          'Fortalecer comunicación científica escrita',
          'Profundizar en programación para análisis de datos',
          'Mejorar habilidades de gestión de proyectos',
          'Desarrollar redes de colaboración científica',
        ],
      },
      agriculture: {
        strengths: [
          'Conocimiento de producción agrícola',
          'Capacidad de trabajo de campo',
          'Comprensión de sistemas de riego',
          'Conciencia ambiental y sostenibilidad',
        ],
        improvements: [
          'Fortalecer conocimientos en agrotecnología',
          'Profundizar en gestión empresarial agrícola',
          'Mejorar habilidades en análisis de suelos',
          'Desarrollar estrategias de comercialización',
        ],
      },
      hospitality: {
        strengths: [
          'Orientación al servicio y atención al cliente',
          'Capacidad de trabajo en equipo',
          'Habilidades de comunicación interpersonal',
          'Adaptabilidad a entornos cambiantes',
        ],
        improvements: [
          'Fortalecer gestión de costos y rentabilidad',
          'Profundizar en marketing turístico digital',
          'Mejorar conocimientos de idiomas extranjeros',
          'Desarrollar habilidades de gestión de eventos',
        ],
      },
      trades: {
        strengths: [
          'Habilidad técnica y destreza manual',
          'Conocimiento de seguridad laboral',
          'Capacidad de trabajo autónomo',
          'Experiencia práctica en obra',
        ],
        improvements: [
          'Fortalecer lectura e interpretación de planos',
          'Profundizar en nuevas tecnologías del oficio',
          'Mejorar habilidades de presupuestación',
          'Desarrollar capacidades de emprendimiento',
        ],
      },
    };
    return analysisMap[categoryId] || {
      strengths: ['Capacidad de aprendizaje continuo', 'Adaptabilidad a nuevos desafíos'],
      improvements: ['Identificar áreas de especialización', 'Desarrollar habilidades técnicas específicas'],
    };
  }

  async getTasks(categoryId: string) {
    const tasks: Record<string, any[]> = {
      tech: [
        { id: 1, title: 'Completar tutorial de TypeScript', completed: false, category: 'tech' },
        { id: 2, title: 'Practicar algoritmos en LeetCode', completed: false, category: 'tech' },
        { id: 3, title: 'Crear un proyecto personal con React', completed: false, category: 'tech' },
        { id: 4, title: 'Leer sobre arquitectura limpia', completed: true, category: 'tech' },
      ],
      health: [
        { id: 1, title: 'Repasar protocolos de bioseguridad', completed: false, category: 'health' },
        { id: 2, title: 'Estudiar farmacología básica', completed: false, category: 'health' },
        { id: 3, title: 'Practicar RCP con maniquí', completed: false, category: 'health' },
        { id: 4, title: 'Leer sobre ética médica', completed: true, category: 'health' },
      ],
      engineering: [
        { id: 1, title: 'Resolver ejercicios de cálculo vectorial', completed: false, category: 'engineering' },
        { id: 2, title: 'Diseñar pieza en CAD', completed: false, category: 'engineering' },
        { id: 3, title: 'Estudiar resistencia de materiales', completed: false, category: 'engineering' },
        { id: 4, title: 'Leer sobre gestión de proyectos', completed: true, category: 'engineering' },
      ],
      business: [
        { id: 1, title: 'Analizar estado financiero de una empresa', completed: false, category: 'business' },
        { id: 2, title: 'Crear plan de marketing digital', completed: false, category: 'business' },
        { id: 3, title: 'Practicar análisis FODA', completed: false, category: 'business' },
        { id: 4, title: 'Leer sobre liderazgo organizacional', completed: true, category: 'business' },
      ],
      design: [
        { id: 1, title: 'Crear sistema de diseño en Figma', completed: false, category: 'design' },
        { id: 2, title: 'Practicar teoría del color', completed: false, category: 'design' },
        { id: 3, title: 'Diseñar prototipo de app móvil', completed: false, category: 'design' },
        { id: 4, title: 'Actualizar portfolio', completed: true, category: 'design' },
      ],
      education: [
        { id: 1, title: 'Diseñar plan de clase semanal', completed: false, category: 'education' },
        { id: 2, title: 'Investigar herramientas educativas digitales', completed: false, category: 'education' },
        { id: 3, title: 'Crear evaluación formativa', completed: false, category: 'education' },
        { id: 4, title: 'Leer sobre educación inclusiva', completed: true, category: 'education' },
      ],
      law: [
        { id: 1, title: 'Redactar contrato civil', completed: false, category: 'law' },
        { id: 2, title: 'Analizar caso de jurisprudencia', completed: false, category: 'law' },
        { id: 3, title: 'Practicar argumentación oral', completed: false, category: 'law' },
        { id: 4, title: 'Leer sobre derecho constitucional', completed: true, category: 'law' },
      ],
      communication: [
        { id: 1, title: 'Escribir artículo periodístico', completed: false, category: 'communication' },
        { id: 2, title: 'Editar video promocional', completed: false, category: 'communication' },
        { id: 3, title: 'Crear calendario editorial', completed: false, category: 'communication' },
        { id: 4, title: 'Analizar métricas de redes sociales', completed: true, category: 'communication' },
      ],
      sciences: [
        { id: 1, title: 'Diseñar experimento controlado', completed: false, category: 'sciences' },
        { id: 2, title: 'Analizar datos con Python', completed: false, category: 'sciences' },
        { id: 3, title: 'Redactar sección metodológica', completed: false, category: 'sciences' },
        { id: 4, title: 'Leer paper científico', completed: true, category: 'sciences' },
      ],
      agriculture: [
        { id: 1, title: 'Analizar muestra de suelo', completed: false, category: 'agriculture' },
        { id: 2, title: 'Planificar rotación de cultivos', completed: false, category: 'agriculture' },
        { id: 3, title: 'Investigar plagas comunes', completed: false, category: 'agriculture' },
        { id: 4, title: 'Leer sobre agricultura sostenible', completed: true, category: 'agriculture' },
      ],
      hospitality: [
        { id: 1, title: 'Crear itinerario turístico', completed: false, category: 'hospitality' },
        { id: 2, title: 'Practicar atención al cliente', completed: false, category: 'hospitality' },
        { id: 3, title: 'Estudiar gestión hotelera', completed: false, category: 'hospitality' },
        { id: 4, title: 'Leer sobre tendencias turísticas', completed: true, category: 'hospitality' },
      ],
      trades: [
        { id: 1, title: 'Revisar planos de construcción', completed: false, category: 'trades' },
        { id: 2, title: 'Practicar técnica de soldadura', completed: false, category: 'trades' },
        { id: 3, title: 'Calcular presupuesto de obra', completed: false, category: 'trades' },
        { id: 4, title: 'Leer sobre normativas de seguridad', completed: true, category: 'trades' },
      ],
    };
    return tasks[categoryId] || [];
  }

  private moduleContentSections(categoryId: string, moduleId: string, title: string) {
    const sections: Record<string, { title: string; content: string }[]> = {
      tech: [
        [
          { title: `Introducción a ${title}`, content: `En esta lección exploraremos los fundamentos de ${title.toLowerCase()}. Aprenderás los conceptos esenciales que todo profesional de tecnología debe dominar para construir una base sólida.` },
          { title: 'Conceptos Clave', content: `Los conceptos fundamentales incluyen principios teóricos y prácticos que te permitirán comprender y aplicar el conocimiento en situaciones reales de desarrollo de software y sistemas.` },
          { title: 'Ejemplo Práctico', content: `A continuación aplicaremos los conceptos aprendidos en un caso práctico. La práctica constante es la clave para dominar cualquier habilidad técnica.` },
          { title: 'Ejercicios', content: `Resuelve los siguientes ejercicios para reforzar tu comprensión. Intenta resolverlos por tu cuenta antes de consultar las soluciones.` },
        ],
        ...Array(7).fill([
          { title: `Introducción a ${title}`, content: `Bienvenido al módulo de ${title.toLowerCase()}. Este módulo cubre los aspectos fundamentales que necesitas conocer para progresar en tu carrera tecnológica.` },
          { title: 'Conceptos Clave', content: `Exploraremos los conceptos más importantes relacionados con ${title.toLowerCase()}, incluyendo terminología, principios y mejores prácticas del sector.` },
          { title: 'Aplicación Práctica', content: `En esta sección veremos cómo aplicar los conceptos teóricos en proyectos reales, con ejemplos y casos de estudio del mundo laboral.` },
          { title: 'Evaluación', content: `Pon a prueba tus conocimientos respondiendo las preguntas al final de este módulo. Necesitarás al menos 80% para desbloquear el siguiente módulo.` },
        ]),
      ],
    };

    const allSections = sections[categoryId] || sections['tech'];
    return allSections[parseInt(moduleId) - 1] || allSections[0];
  }

  async getModuleContent(categoryId: string, moduleId: string) {
    const modules = await this.getModules(categoryId);
    const mod = modules.find(m => m.id === moduleId);
    if (!mod) throw new NotFoundException('Módulo no encontrado');
    const sections = this.moduleContentSections(categoryId, moduleId, mod.title);
    return { ...mod, sections };
  }

  private moduleQuestionsData(categoryId: string, moduleId: string, title: string) {
    const base: { question: string; options: string[]; correctAnswer: number }[] = [
      {
        question: `¿Cuál es el concepto principal de "${title}"?`,
        options: [
          `Aplicar los fundamentos de ${title.toLowerCase()} en proyectos reales`,
          `Memorizar la teoría sin práctica`,
          `Saltar directamente a temas avanzados`,
          `Ignorar los principios básicos`,
        ],
        correctAnswer: 0,
      },
      {
        question: `¿Por qué es importante estudiar "${title}"?`,
        options: [
          `Porque es un tema obligatorio del programa`,
          `Porque proporciona las bases necesarias para avanzar en tu carrera`,
          `Porque todos los demás lo estudian`,
          `No es importante, es solo un requisito`,
        ],
        correctAnswer: 1,
      },
      {
        question: `¿Cuál de las siguientes estrategias es más efectiva para aprender "${title}"?`,
        options: [
          `Solo leer la teoría una vez`,
          `Practicar con ejercicios y proyectos`,
          `Ver videos sin tomar notas`,
          `Estudiar solo un día antes del examen`,
        ],
        correctAnswer: 1,
      },
    ];

    return base;
  }

  async getModuleQuestions(categoryId: string, moduleId: string) {
    const modules = await this.getModules(categoryId);
    const mod = modules.find(m => m.id === moduleId);
    if (!mod) throw new NotFoundException('Módulo no encontrado');
    const questions = this.moduleQuestionsData(categoryId, moduleId, mod.title);
    return questions.map((q, i) => ({ id: `q${i + 1}`, ...q, moduleId }));
  }
}
