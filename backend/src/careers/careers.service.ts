import { Injectable } from '@nestjs/common';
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
    const modules: Record<string, any[]> = {
      tech: [
        { id: '1', title: 'Fundamentos de Programación', status: 'completed', description: 'Variables, funciones, estructuras de control' },
        { id: '2', title: 'Estructuras de Datos', status: 'completed', description: 'Arrays, listas, árboles, grafos' },
        { id: '3', title: 'Desarrollo Web Frontend', status: 'in-progress', description: 'HTML, CSS, JavaScript moderno' },
        { id: '4', title: 'Frameworks Modernos', status: 'in-progress', description: 'React, Vue o Angular' },
        { id: '5', title: 'Backend y APIs', status: 'blocked', description: 'Node.js, Express, REST APIs' },
        { id: '6', title: 'Bases de Datos', status: 'blocked', description: 'SQL, NoSQL, diseño de esquemas' },
        { id: '7', title: 'DevOps Básico', status: 'blocked', description: 'Git, CI/CD, Docker' },
        { id: '8', title: 'Testing y Calidad', status: 'blocked', description: 'Unit tests, integration tests' },
      ],
      education: [
        { id: '1', title: 'Fundamentos de Pedagogía', status: 'completed', description: 'Teorías del aprendizaje, constructivismo' },
        { id: '2', title: 'Psicología del Desarrollo Infantil', status: 'completed', description: 'Etapas del desarrollo cognitivo' },
        { id: '3', title: 'Didáctica General', status: 'in-progress', description: 'Métodos y técnicas de enseñanza' },
        { id: '4', title: 'Planificación Curricular', status: 'in-progress', description: 'Diseño de planes de clase y unidades' },
        { id: '5', title: 'Evaluación Educativa', status: 'blocked', description: 'Técnicas de evaluación formativa y sumativa' },
        { id: '6', title: 'Manejo de Aula', status: 'blocked', description: 'Disciplina positiva, gestión del comportamiento' },
        { id: '7', title: 'Tecnología en Educación', status: 'blocked', description: 'Herramientas digitales para el aula' },
        { id: '8', title: 'Educación Inclusiva', status: 'blocked', description: 'Adaptaciones curriculares, NEE' },
      ],
      health: [
        { id: '1', title: 'Anatomía Básica', status: 'completed', description: 'Sistemas del cuerpo humano' },
        { id: '2', title: 'Fisiología Fundamental', status: 'completed', description: 'Funcionamiento de órganos y sistemas' },
        { id: '3', title: 'Bioseguridad y Asepsia', status: 'in-progress', description: 'Protocolos de higiene y seguridad' },
        { id: '4', title: 'Farmacología Básica', status: 'in-progress', description: 'Clasificación y administración de medicamentos' },
        { id: '5', title: 'Primeros Auxilios', status: 'blocked', description: 'RCP, atención de emergencias' },
        { id: '6', title: 'Semiología Clínica', status: 'blocked', description: 'Signos, síntomas, exploración física' },
        { id: '7', title: 'Ética Médica', status: 'blocked', description: 'Bioética, consentimiento informado' },
        { id: '8', title: 'Práctica Clínica', status: 'blocked', description: 'Atención al paciente, historia clínica' },
      ],
      engineering: [
        { id: '1', title: 'Cálculo Diferencial', status: 'completed', description: 'Derivadas, límites, continuidad' },
        { id: '2', title: 'Física Mecánica', status: 'completed', description: 'Cinemática, dinámica, energía' },
        { id: '3', title: 'Resistencia de Materiales', status: 'in-progress', description: 'Esfuerzos, deformaciones, flexión' },
        { id: '4', title: 'CAD y Dibujo Técnico', status: 'in-progress', description: 'AutoCAD, SolidWorks, planos' },
        { id: '5', title: 'Circuitos Eléctricos', status: 'blocked', description: 'Ley de Ohm, análisis de circuitos' },
        { id: '6', title: 'Termodinámica', status: 'blocked', description: 'Leyes, ciclos, máquinas térmicas' },
        { id: '7', title: 'Gestión de Proyectos', status: 'blocked', description: 'Planeación, cronogramas, costos' },
        { id: '8', title: 'Metodología de Investigación', status: 'blocked', description: 'Diseño experimental, análisis de datos' },
      ],
      business: [
        { id: '1', title: 'Contabilidad Básica', status: 'completed', description: 'Asientos contables, balance general' },
        { id: '2', title: 'Matemáticas Financieras', status: 'completed', description: 'Interés, valor del dinero en el tiempo' },
        { id: '3', title: 'Marketing Estratégico', status: 'in-progress', description: 'Las 4 Ps, segmentación de mercado' },
        { id: '4', title: 'Análisis Financiero', status: 'in-progress', description: 'Ratios, estados financieros' },
        { id: '5', title: 'Gestión de Proyectos', status: 'blocked', description: 'Metodologías ágiles, Gantt, Scrum' },
        { id: '6', title: 'Recursos Humanos', status: 'blocked', description: 'Reclutamiento, capacitación, clima laboral' },
        { id: '7', title: 'Excel Avanzado', status: 'blocked', description: 'Tablas dinámicas, macros, dashboards' },
        { id: '8', title: 'Estrategia Empresarial', status: 'blocked', description: 'FODA, Porter, ventaja competitiva' },
      ],
      design: [
        { id: '1', title: 'Fundamentos del Diseño', status: 'completed', description: 'Color, composición, tipografía' },
        { id: '2', title: 'Herramientas Digitales', status: 'completed', description: 'Photoshop, Illustrator, Figma' },
        { id: '3', title: 'Teoría del Color', status: 'in-progress', description: 'Psicología del color, armonías' },
        { id: '4', title: 'Tipografía', status: 'in-progress', description: 'Clasificación, legibilidad, jerarquía' },
        { id: '5', title: 'Diseño de Marca', status: 'blocked', description: 'Branding, identidad visual' },
        { id: '6', title: 'Diseño Editorial', status: 'blocked', description: 'Maquetación, retícula' },
        { id: '7', title: 'UX/UI', status: 'blocked', description: 'Experiencia de usuario, interfaces' },
        { id: '8', title: 'Portafolio Profesional', status: 'blocked', description: 'Presentación de proyectos' },
      ],
      law: [
        { id: '1', title: 'Introducción al Derecho', status: 'completed', description: 'Conceptos jurídicos fundamentales' },
        { id: '2', title: 'Derecho Constitucional', status: 'completed', description: 'Constitución, garantías' },
        { id: '3', title: 'Derecho Civil', status: 'in-progress', description: 'Personas, contratos, obligaciones' },
        { id: '4', title: 'Derecho Penal', status: 'in-progress', description: 'Teoría del delito, penas' },
        { id: '5', title: 'Derecho Laboral', status: 'blocked', description: 'Contratos, seguridad social' },
        { id: '6', title: 'Derecho Comercial', status: 'blocked', description: 'Sociedades, títulos valores' },
        { id: '7', title: 'Litigación', status: 'blocked', description: 'Técnicas de juicio' },
        { id: '8', title: 'Deontología Jurídica', status: 'blocked', description: 'Ética profesional' },
      ],
      communication: [
        { id: '1', title: 'Teoría de la Comunicación', status: 'completed', description: 'Modelos y procesos comunicativos' },
        { id: '2', title: 'Redacción Periodística', status: 'completed', description: 'Géneros informativos' },
        { id: '3', title: 'Comunicación Digital', status: 'in-progress', description: 'Redes sociales, contenido digital' },
        { id: '4', title: 'Producción Audiovisual', status: 'in-progress', description: 'Video, edición, guión' },
        { id: '5', title: 'Publicidad y Marketing', status: 'blocked', description: 'Estrategias publicitarias' },
        { id: '6', title: 'Relaciones Públicas', status: 'blocked', description: 'Gestión de imagen corporativa' },
        { id: '7', title: 'Investigación en Comunicación', status: 'blocked', description: 'Métodos y técnicas' },
        { id: '8', title: 'Ética y Deontología', status: 'blocked', description: 'Responsabilidad profesional' },
      ],
      sciences: [
        { id: '1', title: 'Método Científico', status: 'completed', description: 'Investigación y experimentación' },
        { id: '2', title: 'Matemáticas Aplicadas', status: 'completed', description: 'Cálculo, estadística' },
        { id: '3', title: 'Laboratorio', status: 'in-progress', description: 'Técnicas de laboratorio' },
        { id: '4', title: 'Análisis de Datos', status: 'in-progress', description: 'Estadística, gráficos' },
        { id: '5', title: 'Comunicación Científica', status: 'blocked', description: 'Artículos, presentaciones' },
        { id: '6', title: 'Especialización', status: 'blocked', description: 'Área de profundización' },
        { id: '7', title: 'Proyecto de Investigación', status: 'blocked', description: 'Tesis o proyecto final' },
        { id: '8', title: 'Ética en Ciencias', status: 'blocked', description: 'Bioética, integridad científica' },
      ],
      agriculture: [
        { id: '1', title: 'Ciencias del Suelo', status: 'completed', description: 'Composición, fertilidad' },
        { id: '2', title: 'Fitotecnia', status: 'completed', description: 'Producción de cultivos' },
        { id: '3', title: 'Sanidad Vegetal', status: 'in-progress', description: 'Plagas, enfermedades' },
        { id: '4', title: 'Manejo de Recursos', status: 'in-progress', description: 'Agua, suelo' },
        { id: '5', title: 'Agroindustria', status: 'blocked', description: 'Procesamiento de productos' },
        { id: '6', title: 'Economía Agraria', status: 'blocked', description: 'Mercados, costos' },
        { id: '7', title: 'Agricultura Sostenible', status: 'blocked', description: 'Prácticas ecológicas' },
        { id: '8', title: 'Innovación Agrícola', status: 'blocked', description: 'Tecnología en el campo' },
      ],
      hospitality: [
        { id: '1', title: 'Introducción al Turismo', status: 'completed', description: 'Conceptos fundamentales' },
        { id: '2', title: 'Gestión Hotelera', status: 'completed', description: 'Operaciones hoteleras' },
        { id: '3', title: 'Servicio al Cliente', status: 'in-progress', description: 'Excelencia en servicio' },
        { id: '4', title: 'Gastronomía Básica', status: 'in-progress', description: 'Cocina, técnicas' },
        { id: '5', title: 'Planificación Turística', status: 'blocked', description: 'Destinos, rutas' },
        { id: '6', title: 'Marketing Turístico', status: 'blocked', description: 'Promoción de destinos' },
        { id: '7', title: 'Gestión de Eventos', status: 'blocked', description: 'Organización, logística' },
        { id: '8', title: 'Turismo Sostenible', status: 'blocked', description: 'Responsabilidad ambiental' },
      ],
      trades: [
        { id: '1', title: 'Seguridad en el Trabajo', status: 'completed', description: 'Normas, prevención' },
        { id: '2', title: 'Herramientas Básicas', status: 'completed', description: 'Uso y mantenimiento' },
        { id: '3', title: 'Materiales', status: 'in-progress', description: 'Tipos y aplicaciones' },
        { id: '4', title: 'Técnicas Avanzadas', status: 'in-progress', description: 'Especialización' },
        { id: '5', title: 'Planificación de Obra', status: 'blocked', description: 'Presupuestos, cronogramas' },
        { id: '6', title: 'Normatividad', status: 'blocked', description: 'Reglamentos, códigos' },
        { id: '7', title: 'Supervisión', status: 'blocked', description: 'Liderazgo de equipos' },
        { id: '8', title: 'Emprendimiento', status: 'blocked', description: 'Creación de negocio propio' },
      ],
    };

    return modules[categoryId] || modules['tech'];
  }

  async getRoles(categoryId: string) {
    const roles: Record<string, any[]> = {
      tech: [
        { id: 'frontend-dev', title: 'Desarrollador Frontend', skills: [{ name: 'JavaScript', current: 60, required: 85 }, { name: 'React', current: 40, required: 80 }, { name: 'CSS/Tailwind', current: 70, required: 85 }] },
        { id: 'backend-dev', title: 'Desarrollador Backend', skills: [{ name: 'Node.js', current: 50, required: 85 }, { name: 'Bases de Datos', current: 40, required: 75 }, { name: 'APIs REST', current: 55, required: 80 }] },
        { id: 'fullstack-dev', title: 'Desarrollador Full-Stack', skills: [{ name: 'Frontend', current: 50, required: 80 }, { name: 'Backend', current: 45, required: 80 }, { name: 'DevOps', current: 30, required: 60 }] },
      ],
      health: [
        { id: 'clinical-md', title: 'Médico Clínico', skills: [{ name: 'Diagnóstico', current: 50, required: 85 }, { name: 'Farmacología', current: 40, required: 80 }, { name: 'Comunicación', current: 70, required: 85 }] },
        { id: 'surgeon', title: 'Cirujano', skills: [{ name: 'Técnica Quirúrgica', current: 30, required: 85 }, { name: 'Anatomía', current: 60, required: 90 }, { name: 'Cuidados Intensivos', current: 40, required: 75 }] },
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
      ],
    };
    return skillsMap[categoryId] || skillsMap['tech'] || [];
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
    };
    return flashcards[categoryId] || [];
  }

  async getLessons(categoryId: string) {
    const lessons: Record<string, any> = {
      tech: {
        title: 'Fundamentos de Programación',
        content: 'La programación es el proceso de crear instrucciones que una computadora puede ejecutar...',
        sections: [
          { title: 'Variables y Tipos de Datos', content: 'Las variables almacenan datos...' },
          { title: 'Estructuras de Control', content: 'Los condicionales y bucles permiten controlar el flujo...' },
          { title: 'Funciones', content: 'Las funciones encapsulan lógica reutilizable...' },
        ],
        duration: '45 min',
        level: 'Básico',
      },
    };
    return lessons[categoryId] || null;
  }

  async getAnalysis(categoryId: string) {
    return {
      marketDemand: 'high',
      salaryRange: '$30,000 - $90,000',
      growthRate: '15%',
      jobOpenings: 2500,
      topSkills: ['JavaScript', 'Python', 'SQL'],
      satisfaction: 4.2,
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
    };
    return tasks[categoryId] || [];
  }
}
