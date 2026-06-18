export interface CareerModule {
  id: string;
  title: string;
  status: 'completed' | 'in-progress' | 'blocked';
  description: string;
}

export interface CareerRole {
  id: string;
  title: string;
  skills: Array<{
    name: string;
    current: number;
    required: number;
  }>;
}

export interface CareerSkill {
  icon: string;
  title: string;
  description: string;
  priority: 'critical' | 'medium' | 'low';
}

export interface DailyTask {
  id: number;
  title: string;
  completed: boolean;
  category: string;
}

export interface Flashcard {
  id: number;
  question: string;
  answer: string;
}

// Módulos por carrera
export const getModulesByCareer = (category: string): CareerModule[] => {
  const modules: Record<string, CareerModule[]> = {
    tech: [
      { id: '1', title: 'Fundamentos de Programación', status: 'completed', description: 'Variables, funciones, estructuras de control' },
      { id: '2', title: 'Estructuras de Datos', status: 'completed', description: 'Arrays, listas, árboles, grafos' },
      { id: '3', title: 'Desarrollo Web Frontend', status: 'in-progress', description: 'HTML, CSS, JavaScript moderno' },
      { id: '4', title: 'Frameworks Modernos', status: 'in-progress', description: 'React, Vue o Angular' },
      { id: '5', title: 'Backend y APIs', status: 'blocked', description: 'Node.js, Express, REST APIs' },
      { id: '6', title: 'Bases de Datos', status: 'blocked', description: 'SQL, NoSQL, diseño de esquemas' },
      { id: '7', title: 'DevOps Básico', status: 'blocked', description: 'Git, CI/CD, Docker' },
      { id: '8', title: 'Testing y Calidad', status: 'blocked', description: 'Unit tests, integration tests' }
    ],
    education: [
      { id: '1', title: 'Fundamentos de Pedagogía', status: 'completed', description: 'Teorías del aprendizaje, constructivismo' },
      { id: '2', title: 'Psicología del Desarrollo Infantil', status: 'completed', description: 'Etapas del desarrollo cognitivo' },
      { id: '3', title: 'Didáctica General', status: 'in-progress', description: 'Métodos y técnicas de enseñanza' },
      { id: '4', title: 'Planificación Curricular', status: 'in-progress', description: 'Diseño de planes de clase y unidades' },
      { id: '5', title: 'Evaluación Educativa', status: 'blocked', description: 'Técnicas de evaluación formativa y sumativa' },
      { id: '6', title: 'Manejo de Aula', status: 'blocked', description: 'Disciplina positiva, gestión del comportamiento' },
      { id: '7', title: 'Tecnología en Educación', status: 'blocked', description: 'Herramientas digitales para el aula' },
      { id: '8', title: 'Educación Inclusiva', status: 'blocked', description: 'Adaptaciones curriculares, NEE' }
    ],
    health: [
      { id: '1', title: 'Anatomía Básica', status: 'completed', description: 'Sistemas del cuerpo humano' },
      { id: '2', title: 'Fisiología Fundamental', status: 'completed', description: 'Funcionamiento de órganos y sistemas' },
      { id: '3', title: 'Bioseguridad y Asepsia', status: 'in-progress', description: 'Protocolos de higiene y seguridad' },
      { id: '4', title: 'Farmacología Básica', status: 'in-progress', description: 'Clasificación y administración de medicamentos' },
      { id: '5', title: 'Primeros Auxilios', status: 'blocked', description: 'RCP, atención de emergencias' },
      { id: '6', title: 'Semiología Clínica', status: 'blocked', description: 'Signos, síntomas, exploración física' },
      { id: '7', title: 'Ética Médica', status: 'blocked', description: 'Bioética, consentimiento informado' },
      { id: '8', title: 'Práctica Clínica', status: 'blocked', description: 'Atención al paciente, historia clínica' }
    ],
    obstetrics: [
      { id: '1', title: 'Anatomía y Fisiología Reproductiva', status: 'completed', description: 'Sistema reproductivo femenino, ciclo menstrual, hormonas' },
      { id: '2', title: 'Embriología y Desarrollo Fetal', status: 'completed', description: 'Fecundación, implantación, organogénesis, crecimiento fetal por trimestres' },
      { id: '3', title: 'Control Prenatal', status: 'in-progress', description: 'Historia clínica obstétrica, maniobras de Leopold, cálculo de edad gestacional' },
      { id: '4', title: 'Atención del Parto Normal', status: 'in-progress', description: 'Períodos del trabajo de parto, atención del expulsivo, alumbramiento' },
      { id: '5', title: 'Neonatología Básica', status: 'blocked', description: 'Reanimación neonatal, score de Apgar, atención inmediata del recién nacido' },
      { id: '6', title: 'Complicaciones Obstétricas', status: 'blocked', description: 'Preeclampsia, hemorragia postparto, distocias, parto de alto riesgo' },
      { id: '7', title: 'Salud Sexual y Reproductiva', status: 'blocked', description: 'Planificación familiar, métodos anticonceptivos, consejería reproductiva' },
      { id: '8', title: 'Lactancia Materna y Puerperio', status: 'blocked', description: 'Técnicas de lactancia, cuidados puerperales, depresión postparto' }
    ],
    business: [
      { id: '1', title: 'Contabilidad Básica', status: 'completed', description: 'Asientos contables, balance general' },
      { id: '2', title: 'Matemáticas Financieras', status: 'completed', description: 'Interés, valor del dinero en el tiempo' },
      { id: '3', title: 'Marketing Estratégico', status: 'in-progress', description: 'Las 4 Ps, segmentación de mercado' },
      { id: '4', title: 'Análisis Financiero', status: 'in-progress', description: 'Ratios, estados financieros' },
      { id: '5', title: 'Gestión de Proyectos', status: 'blocked', description: 'Metodologías ágiles, Gantt, Scrum' },
      { id: '6', title: 'Recursos Humanos', status: 'blocked', description: 'Reclutamiento, capacitación, clima laboral' },
      { id: '7', title: 'Excel Avanzado', status: 'blocked', description: 'Tablas dinámicas, macros, dashboards' },
      { id: '8', title: 'Estrategia Empresarial', status: 'blocked', description: 'FODA, Porter, ventaja competitiva' }
    ],
    engineering: [
      { id: '1', title: 'Cálculo Diferencial', status: 'completed', description: 'Derivadas, límites, continuidad' },
      { id: '2', title: 'Física Mecánica', status: 'completed', description: 'Cinemática, dinámica, energía' },
      { id: '3', title: 'Resistencia de Materiales', status: 'in-progress', description: 'Esfuerzos, deformaciones, flexión' },
      { id: '4', title: 'CAD y Dibujo Técnico', status: 'in-progress', description: 'AutoCAD, SolidWorks, planos' },
      { id: '5', title: 'Circuitos Eléctricos', status: 'blocked', description: 'Ley de Ohm, análisis de circuitos' },
      { id: '6', title: 'Termodinámica', status: 'blocked', description: 'Leyes, ciclos, máquinas térmicas' },
      { id: '7', title: 'Gestión de Proyectos', status: 'blocked', description: 'Planeación, cronogramas, costos' },
      { id: '8', title: 'Metodología de Investigación', status: 'blocked', description: 'Diseño experimental, análisis de datos' }
    ],
    design: [
      { id: '1', title: 'Teoría del Color', status: 'completed', description: 'Círculo cromático, armonías, psicología' },
      { id: '2', title: 'Composición Visual', status: 'completed', description: 'Balance, contraste, jerarquía' },
      { id: '3', title: 'Adobe Photoshop', status: 'in-progress', description: 'Retoque, composición, máscaras' },
      { id: '4', title: 'Adobe Illustrator', status: 'in-progress', description: 'Vectores, logotipos, ilustración' },
      { id: '5', title: 'Tipografía', status: 'blocked', description: 'Familias, kerning, jerarquía tipográfica' },
      { id: '6', title: 'Diseño UX/UI', status: 'blocked', description: 'Wireframes, prototipos, usabilidad' },
      { id: '7', title: 'Branding', status: 'blocked', description: 'Identidad visual, manual de marca' },
      { id: '8', title: 'Portafolio Profesional', status: 'blocked', description: 'Presentación de proyectos, Behance' }
    ],
    default: [
      { id: '1', title: 'Fundamentos de tu Área', status: 'completed', description: 'Conceptos básicos esenciales' },
      { id: '2', title: 'Metodología de Estudio', status: 'completed', description: 'Técnicas efectivas de aprendizaje' },
      { id: '3', title: 'Herramientas Digitales', status: 'in-progress', description: 'Software relevante para tu campo' },
      { id: '4', title: 'Proyecto Práctico Inicial', status: 'in-progress', description: 'Aplicación de conocimientos' },
      { id: '5', title: 'Técnicas Avanzadas', status: 'blocked', description: 'Profundización en tu especialidad' },
      { id: '6', title: 'Trabajo Colaborativo', status: 'blocked', description: 'Proyectos en equipo' },
      { id: '7', title: 'Ética Profesional', status: 'blocked', description: 'Responsabilidad en tu campo' },
      { id: '8', title: 'Proyecto Final', status: 'blocked', description: 'Integración de conocimientos' }
    ]
  };

  return modules[category] || modules.default;
};

// Roles por carrera para el simulador
export const getRolesByCareer = (category: string): CareerRole[] => {
  const roles: Record<string, CareerRole[]> = {
    tech: [
      {
        id: 'fullstack',
        title: 'Desarrollador Full-Stack',
        skills: [
          { name: 'React', current: 70, required: 85 },
          { name: 'Node.js', current: 60, required: 80 },
          { name: 'TypeScript', current: 50, required: 75 },
          { name: 'Bases de Datos', current: 65, required: 70 },
          { name: 'DevOps', current: 30, required: 60 }
        ]
      },
      {
        id: 'datascience',
        title: 'Científico de Datos Jr.',
        skills: [
          { name: 'Python', current: 55, required: 85 },
          { name: 'Machine Learning', current: 40, required: 80 },
          { name: 'SQL', current: 65, required: 75 },
          { name: 'Estadística', current: 50, required: 85 },
          { name: 'Visualización', current: 60, required: 70 }
        ]
      }
    ],
    education: [
      {
        id: 'primary-teacher',
        title: 'Docente de Primaria',
        skills: [
          { name: 'Didáctica', current: 70, required: 90 },
          { name: 'Manejo de Aula', current: 65, required: 85 },
          { name: 'Planificación', current: 60, required: 80 },
          { name: 'Evaluación', current: 55, required: 75 },
          { name: 'Tecnología Educativa', current: 45, required: 70 }
        ]
      },
      {
        id: 'coordinator',
        title: 'Coordinador Académico',
        skills: [
          { name: 'Liderazgo Educativo', current: 50, required: 85 },
          { name: 'Currículo', current: 65, required: 90 },
          { name: 'Evaluación Institucional', current: 40, required: 80 },
          { name: 'Gestión Pedagógica', current: 55, required: 85 },
          { name: 'Trabajo en Equipo', current: 70, required: 80 }
        ]
      }
    ],
    health: [
      {
        id: 'nurse',
        title: 'Enfermero/a General',
        skills: [
          { name: 'Cuidados Básicos', current: 75, required: 90 },
          { name: 'Farmacología', current: 60, required: 80 },
          { name: 'Urgencias', current: 50, required: 85 },
          { name: 'Asepsia', current: 70, required: 85 },
          { name: 'Comunicación', current: 65, required: 75 }
        ]
      },
      {
        id: 'specialist',
        title: 'Enfermero/a Especialista',
        skills: [
          { name: 'Área Especializada', current: 45, required: 90 },
          { name: 'Protocolos Avanzados', current: 50, required: 85 },
          { name: 'Investigación', current: 35, required: 70 },
          { name: 'Liderazgo', current: 55, required: 80 },
          { name: 'Tecnología Médica', current: 40, required: 75 }
        ]
      }
    ],
    obstetrics: [
      {
        id: 'obstetrician',
        title: 'Obstetra Clínica',
        skills: [
          { name: 'Control Prenatal', current: 70, required: 90 },
          { name: 'Atención del Parto', current: 65, required: 90 },
          { name: 'Ecografía Obstétrica', current: 45, required: 75 },
          { name: 'Neonatología Básica', current: 60, required: 85 },
          { name: 'Urgencias Obstétricas', current: 50, required: 80 }
        ]
      },
      {
        id: 'perinatal-specialist',
        title: 'Especialista Perinatal',
        skills: [
          { name: 'Embarazo de Alto Riesgo', current: 40, required: 90 },
          { name: 'Medicina Fetal', current: 35, required: 85 },
          { name: 'Ecografía Avanzada', current: 30, required: 80 },
          { name: 'Cuidados Intensivos Maternos', current: 45, required: 85 },
          { name: 'Investigación Clínica', current: 30, required: 70 }
        ]
      }
    ],
    business: [
      {
        id: 'analyst',
        title: 'Analista Financiero',
        skills: [
          { name: 'Análisis Financiero', current: 65, required: 85 },
          { name: 'Excel Avanzado', current: 70, required: 90 },
          { name: 'Contabilidad', current: 75, required: 80 },
          { name: 'Presupuestos', current: 60, required: 75 },
          { name: 'Power BI', current: 45, required: 70 }
        ]
      },
      {
        id: 'manager',
        title: 'Gerente de Marketing',
        skills: [
          { name: 'Estrategia de Marketing', current: 60, required: 90 },
          { name: 'Marketing Digital', current: 55, required: 85 },
          { name: 'Análisis de Datos', current: 50, required: 75 },
          { name: 'Liderazgo', current: 65, required: 80 },
          { name: 'ROI y Métricas', current: 45, required: 85 }
        ]
      }
    ],
    engineering: [
      {
        id: 'civil',
        title: 'Ingeniero Civil Jr.',
        skills: [
          { name: 'AutoCAD', current: 70, required: 85 },
          { name: 'Resistencia', current: 65, required: 80 },
          { name: 'Presupuestos', current: 55, required: 75 },
          { name: 'Normativas', current: 60, required: 85 },
          { name: 'Gestión de Obra', current: 40, required: 70 }
        ]
      },
      {
        id: 'project',
        title: 'Ingeniero de Proyectos',
        skills: [
          { name: 'Planificación', current: 50, required: 90 },
          { name: 'Gestión de Costos', current: 55, required: 85 },
          { name: 'Liderazgo', current: 60, required: 80 },
          { name: 'Software de Gestión', current: 45, required: 75 },
          { name: 'Control de Calidad', current: 50, required: 85 }
        ]
      }
    ],
    design: [
      {
        id: 'graphic',
        title: 'Diseñador Gráfico',
        skills: [
          { name: 'Adobe Suite', current: 75, required: 90 },
          { name: 'Branding', current: 60, required: 80 },
          { name: 'Tipografía', current: 65, required: 75 },
          { name: 'Composición', current: 70, required: 85 },
          { name: 'Ilustración', current: 50, required: 70 }
        ]
      },
      {
        id: 'ux',
        title: 'Diseñador UX/UI',
        skills: [
          { name: 'Figma/Sketch', current: 60, required: 90 },
          { name: 'Wireframes', current: 65, required: 85 },
          { name: 'Investigación UX', current: 45, required: 80 },
          { name: 'Prototipos', current: 55, required: 85 },
          { name: 'Usabilidad', current: 50, required: 75 }
        ]
      }
    ],
    default: [
      {
        id: 'junior',
        title: 'Profesional Junior',
        skills: [
          { name: 'Conocimientos Básicos', current: 70, required: 85 },
          { name: 'Herramientas', current: 60, required: 80 },
          { name: 'Comunicación', current: 65, required: 75 },
          { name: 'Trabajo en Equipo', current: 70, required: 80 },
          { name: 'Adaptabilidad', current: 60, required: 75 }
        ]
      },
      {
        id: 'specialist',
        title: 'Especialista',
        skills: [
          { name: 'Experiencia Avanzada', current: 50, required: 90 },
          { name: 'Liderazgo', current: 45, required: 80 },
          { name: 'Innovación', current: 55, required: 85 },
          { name: 'Gestión', current: 50, required: 75 },
          { name: 'Mentoría', current: 40, required: 70 }
        ]
      }
    ]
  };

  return roles[category] || roles.default;
};

// Habilidades del mercado por carrera
export const getMarketSkillsByCareer = (category: string): CareerSkill[] => {
  const skills: Record<string, CareerSkill[]> = {
    tech: [
      { icon: '💾', title: 'PostgreSQL Avanzado', description: 'Alta demanda en backend. Optimización de queries y diseño de esquemas.', priority: 'critical' },
      { icon: '🦀', title: 'Rust Systems Programming', description: 'Emergente en desarrollo de sistemas de alto rendimiento.', priority: 'medium' },
      { icon: '🔄', title: 'GraphQL', description: 'Alternativa moderna a REST. Creciente adopción en empresas tech.', priority: 'critical' },
      { icon: '☸️', title: 'Kubernetes', description: 'Orquestación de contenedores. Esencial para arquitecturas cloud.', priority: 'medium' },
      { icon: '🔒', title: 'Ciberseguridad Web', description: 'OWASP Top 10, autenticación segura, prevención de vulnerabilidades.', priority: 'critical' }
    ],
    education: [
      { icon: '💻', title: 'Plataformas LMS', description: 'Moodle, Canvas, Google Classroom. Esencial para educación digital.', priority: 'critical' },
      { icon: '🎮', title: 'Gamificación Educativa', description: 'Técnicas de engagement y motivación mediante juegos.', priority: 'medium' },
      { icon: '♿', title: 'Educación Inclusiva', description: 'Adaptaciones curriculares, DUA, necesidades especiales.', priority: 'critical' },
      { icon: '📊', title: 'Evaluación por Competencias', description: 'Rúbricas, portafolios, evaluación auténtica.', priority: 'medium' },
      { icon: '🎥', title: 'Creación de Contenido Digital', description: 'Videos educativos, presentaciones multimedia, podcasts.', priority: 'critical' }
    ],
    health: [
      { icon: '💉', title: 'Atención de Urgencias', description: 'Triage, RCP avanzado, manejo de trauma.', priority: 'critical' },
      { icon: '📱', title: 'Telemedicina', description: 'Consultas virtuales, monitoreo remoto de pacientes.', priority: 'medium' },
      { icon: '🧬', title: 'Farmacología Clínica', description: 'Administración segura, interacciones medicamentosas.', priority: 'critical' },
      { icon: '🩺', title: 'Cuidados Paliativos', description: 'Atención al final de la vida, control del dolor.', priority: 'medium' },
      { icon: '🧪', title: 'Interpretación de Laboratorio', description: 'Análisis de resultados, valores críticos.', priority: 'critical' }
    ],
    business: [
      { icon: '📊', title: 'Power BI y Tableros', description: 'Visualización de datos, dashboards ejecutivos.', priority: 'critical' },
      { icon: '🎯', title: 'Marketing Digital', description: 'SEO, SEM, redes sociales, email marketing.', priority: 'critical' },
      { icon: '💰', title: 'Análisis Financiero', description: 'Ratios, flujo de caja, evaluación de proyectos.', priority: 'medium' },
      { icon: '🤝', title: 'Negociación Empresarial', description: 'Técnicas de cierre, manejo de objeciones.', priority: 'medium' },
      { icon: '📈', title: 'Business Intelligence', description: 'Análisis predictivo, minería de datos.', priority: 'critical' }
    ],
    engineering: [
      { icon: '🏗️', title: 'BIM (Building Information Modeling)', description: 'Revit, modelado 3D, gestión de proyectos.', priority: 'critical' },
      { icon: '⚙️', title: 'Simulación CAE', description: 'Análisis por elementos finitos, simulación térmica.', priority: 'medium' },
      { icon: '🔧', title: 'Lean Manufacturing', description: 'Optimización de procesos, reducción de desperdicios.', priority: 'critical' },
      { icon: '🤖', title: 'Automatización Industrial', description: 'PLC, SCADA, robótica industrial.', priority: 'medium' },
      { icon: '♻️', title: 'Sostenibilidad Ambiental', description: 'Evaluación de impacto, energías renovables.', priority: 'critical' }
    ],
    design: [
      { icon: '🎨', title: 'Figma Avanzado', description: 'Sistemas de diseño, auto-layout, prototipos interactivos.', priority: 'critical' },
      { icon: '📐', title: 'Design Systems', description: 'Creación y gestión de sistemas de diseño escalables.', priority: 'medium' },
      { icon: '✨', title: 'Motion Design', description: 'After Effects, animaciones, microinteracciones.', priority: 'critical' },
      { icon: '🔍', title: 'Research UX', description: 'Entrevistas, testing, mapas de empatía.', priority: 'medium' },
      { icon: '♿', title: 'Accesibilidad (a11y)', description: 'WCAG, diseño inclusivo, contraste de colores.', priority: 'critical' }
    ],
    obstetrics: [
      { icon: '🤰', title: 'Control Prenatal Integral', description: 'Consultas prenatales, cálculo de edad gestacional, detección de riesgos. Alta demanda en centros de salud.', priority: 'critical' },
      { icon: '👶', title: 'Reanimación Neonatal', description: 'Protocolo NRP, Apgar, atención inmediata del recién nacido. Esencial en todo centro obstétrico.', priority: 'critical' },
      { icon: '🔬', title: 'Ecografía Obstétrica', description: 'Ultrasonido de primer, segundo y tercer trimestre, biometría fetal, Doppler.', priority: 'medium' },
      { icon: '🩺', title: 'Urgencias Obstétricas', description: 'Preeclampsia, hemorragia postparto, distocias. Competencia crítica en sala de partos.', priority: 'critical' },
      { icon: '💊', title: 'Salud Sexual y Reproductiva', description: 'Consejería en planificación familiar, métodos anticonceptivos, citología cervical.', priority: 'medium' }
    ],
    default: [
      { icon: '💡', title: 'Pensamiento Crítico', description: 'Análisis, resolución de problemas complejos.', priority: 'critical' },
      { icon: '🗣️', title: 'Comunicación Efectiva', description: 'Presentaciones, redacción, oratoria.', priority: 'medium' },
      { icon: '👥', title: 'Trabajo en Equipo', description: 'Colaboración, resolución de conflictos.', priority: 'critical' },
      { icon: '📚', title: 'Aprendizaje Continuo', description: 'Autodidacta, adaptación al cambio.', priority: 'medium' },
      { icon: '⏱️', title: 'Gestión del Tiempo', description: 'Priorización, productividad, organización.', priority: 'critical' }
    ]
  };

  return skills[category] || skills.default;
};

// Tareas diarias por carrera
export const getDailyTasksByCareer = (category: string): DailyTask[] => {
  const tasks: Record<string, DailyTask[]> = {
    tech: [
      { id: 1, title: 'Completar módulo de React Hooks', completed: false, category: 'tech' },
      { id: 2, title: 'Revisar conceptos de TypeScript', completed: true, category: 'tech' },
      { id: 3, title: 'Practicar algoritmos en LeetCode', completed: false, category: 'tech' },
      { id: 4, title: 'Leer documentación de Next.js', completed: false, category: 'tech' }
    ],
    education: [
      { id: 1, title: 'Diseñar plan de clase para Matemáticas', completed: false, category: 'education' },
      { id: 2, title: 'Revisar teorías del constructivismo', completed: true, category: 'education' },
      { id: 3, title: 'Crear material didáctico interactivo', completed: false, category: 'education' },
      { id: 4, title: 'Estudiar estrategias de evaluación formativa', completed: false, category: 'education' }
    ],
    health: [
      { id: 1, title: 'Repasar protocolos de asepsia', completed: false, category: 'health' },
      { id: 2, title: 'Estudiar farmacología cardiovascular', completed: true, category: 'health' },
      { id: 3, title: 'Practicar toma de signos vitales', completed: false, category: 'health' },
      { id: 4, title: 'Revisar guías de RCP actualizada', completed: false, category: 'health' }
    ],
    business: [
      { id: 1, title: 'Analizar estados financieros de caso', completed: false, category: 'business' },
      { id: 2, title: 'Completar ejercicios de Excel avanzado', completed: true, category: 'business' },
      { id: 3, title: 'Estudiar estrategias de marketing digital', completed: false, category: 'business' },
      { id: 4, title: 'Revisar ratios financieros', completed: false, category: 'business' }
    ],
    engineering: [
      { id: 1, title: 'Completar plano en AutoCAD', completed: false, category: 'engineering' },
      { id: 2, title: 'Revisar cálculos de resistencia', completed: true, category: 'engineering' },
      { id: 3, title: 'Estudiar normativas de construcción', completed: false, category: 'engineering' },
      { id: 4, title: 'Practicar análisis de circuitos', completed: false, category: 'engineering' }
    ],
    design: [
      { id: 1, title: 'Completar wireframes en Figma', completed: false, category: 'design' },
      { id: 2, title: 'Estudiar principios de tipografía', completed: true, category: 'design' },
      { id: 3, title: 'Crear paleta de colores armónica', completed: false, category: 'design' },
      { id: 4, title: 'Actualizar portafolio en Behance', completed: false, category: 'design' }
    ],
    obstetrics: [
      { id: 1, title: 'Revisar maniobras de Leopold', completed: false, category: 'obstetrics' },
      { id: 2, title: 'Estudiar signos de alarma en el embarazo', completed: true, category: 'obstetrics' },
      { id: 3, title: 'Repasar protocolo de atención del parto normal', completed: false, category: 'obstetrics' },
      { id: 4, title: 'Practicar cálculo de edad gestacional', completed: false, category: 'obstetrics' }
    ],
    default: [
      { id: 1, title: 'Completar módulo del día', completed: false, category: 'default' },
      { id: 2, title: 'Revisar conceptos clave', completed: true, category: 'default' },
      { id: 3, title: 'Practicar habilidades técnicas', completed: false, category: 'default' },
      { id: 4, title: 'Leer material complementario', completed: false, category: 'default' }
    ]
  };

  return tasks[category] || tasks.default;
};

// Flashcards por carrera
export const getFlashcardsByCareer = (category: string): Flashcard[] => {
  const flashcards: Record<string, Flashcard[]> = {
    tech: [
      { id: 1, question: '¿Qué es una variable en programación?', answer: 'Un espacio en memoria para almacenar datos que pueden cambiar durante la ejecución del programa.' },
      { id: 2, question: '¿Para qué sirve useState en React?', answer: 'useState es un Hook que permite añadir estado local a componentes funcionales. Retorna un par: el valor actual del estado y una función para actualizarlo.' },
      { id: 3, question: '¿Qué es JSX?', answer: 'JSX es una extensión de sintaxis de JavaScript que permite escribir código similar a HTML dentro de JavaScript. Es transformado a React.createElement().' }
    ],
    education: [
      { id: 1, question: '¿Qué es el constructivismo?', answer: 'Teoría pedagógica que afirma que el estudiante construye su propio conocimiento a partir de sus experiencias y conocimientos previos.' },
      { id: 2, question: '¿Qué es la evaluación formativa?', answer: 'Evaluación continua durante el proceso de aprendizaje que permite ajustar la enseñanza y mejorar el aprendizaje del estudiante.' },
      { id: 3, question: '¿Qué son las inteligencias múltiples?', answer: 'Teoría de Gardner que propone que existen diferentes tipos de inteligencia (lingüística, lógico-matemática, espacial, musical, corporal, interpersonal, intrapersonal, naturalista).' }
    ],
    health: [
      { id: 1, question: '¿Qué es la asepsia?', answer: 'Conjunto de procedimientos científicos destinados a evitar la contaminación con microorganismos patógenos.' },
      { id: 2, question: '¿Cuál es la diferencia entre signo y síntoma?', answer: 'El signo es objetivo y observable (fiebre medida). El síntoma es subjetivo y lo refiere el paciente (dolor de cabeza).' },
      { id: 3, question: '¿Qué son los signos vitales?', answer: 'Mediciones de las funciones corporales básicas: temperatura, pulso, frecuencia respiratoria y presión arterial.' }
    ],
    obstetrics: [
      { id: 1, question: '¿Qué evalúan las maniobras de Leopold?', answer: 'Son 4 maniobras palpatorias que evalúan la situación, presentación, posición y encajamiento del feto dentro del útero materno durante el embarazo.' },
      { id: 2, question: '¿Cuál es el score de Apgar y cuándo se toma?', answer: 'Escala del 0 al 10 que evalúa el estado del recién nacido al minuto y a los 5 minutos de vida. Evalúa: frecuencia cardiaca, respiración, tono muscular, irritabilidad refleja y coloración de la piel.' },
      { id: 3, question: '¿Qué es la preeclampsia?', answer: 'Trastorno hipertensivo del embarazo caracterizado por presión arterial mayor a 140/90 mmHg después de las 20 semanas de gestación, asociado a proteinuria y/o disfunción de órganos.' }
    ],
    business: [
      { id: 1, question: '¿Qué es el ROI?', answer: 'Return on Investment (Retorno de Inversión). Mide la rentabilidad de una inversión: (Ganancia - Inversión) / Inversión × 100.' },
      { id: 2, question: '¿Qué son las 4 Ps del marketing?', answer: 'Producto, Precio, Plaza (distribución) y Promoción. Son los elementos fundamentales de la mezcla de marketing.' },
      { id: 3, question: '¿Qué es el punto de equilibrio?', answer: 'El nivel de ventas donde los ingresos totales igualan los costos totales. No hay ganancia ni pérdida.' }
    ],
    engineering: [
      { id: 1, question: '¿Qué es la resistencia de materiales?', answer: 'Disciplina que estudia el comportamiento de los cuerpos sólidos sometidos a diferentes cargas y la capacidad de soportarlas sin fallar.' },
      { id: 2, question: '¿Qué es un plano acotado?', answer: 'Dibujo técnico que incluye todas las dimensiones necesarias para construir o fabricar la pieza representada.' },
      { id: 3, question: '¿Qué es la primera ley de Newton?', answer: 'Ley de la inercia: Un objeto permanece en reposo o en movimiento rectilíneo uniforme a menos que actúe sobre él una fuerza externa.' }
    ],
    design: [
      { id: 1, question: '¿Qué es la jerarquía visual?', answer: 'Organización y presentación de elementos de diseño por orden de importancia, guiando la atención del usuario.' },
      { id: 2, question: '¿Qué significa RGB?', answer: 'Red, Green, Blue. Modelo de color aditivo usado en pantallas digitales que combina luz roja, verde y azul.' },
      { id: 3, question: '¿Qué es la regla de los tercios?', answer: 'Guía de composición que divide la imagen en nueve partes iguales y coloca elementos importantes en las intersecciones.' }
    ],
    default: [
      { id: 1, question: '¿Cuál es tu principal objetivo de aprendizaje?', answer: 'Desarrollar las habilidades necesarias para destacar en mi campo profesional y alcanzar mis metas de carrera.' },
      { id: 2, question: '¿Cómo prefieres aprender?', answer: 'Combinando teoría con práctica, mediante proyectos reales y retroalimentación continua.' },
      { id: 3, question: '¿Qué te motiva a seguir aprendiendo?', answer: 'El deseo de crecer profesionalmente y mantenerse actualizado en un mundo en constante cambio.' }
    ]
  };

  return flashcards[category] || flashcards.default;
};

// Contenido de lecciones por carrera
export interface LessonContent {
  notes: Array<{ title: string; content: string }>;
  practicalExample: string;
  exampleTitle: string;
}

export const getLessonContentByCareer = (category: string): LessonContent => {
  const lessonContent: Record<string, LessonContent> = {
    tech: {
      notes: [
        { title: 'Componentes Funcionales', content: 'Los componentes funcionales son la forma moderna de crear componentes en React.' },
        { title: 'Props', content: 'Las props permiten pasar datos de un componente padre a un componente hijo.' },
        { title: 'Estado Local', content: 'useState es el hook que permite añadir estado a componentes funcionales.' }
      ],
      exampleTitle: 'Ejemplo de Código',
      practicalExample: `import React, { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>Contador: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        Incrementar
      </button>
    </div>
  );
}

export default Counter;`
    },
    education: {
      notes: [
        { title: 'Zona de Desarrollo Próximo (ZDP)', content: 'Concepto de Vygotsky que define el espacio entre lo que el estudiante puede hacer solo y lo que puede lograr con ayuda.' },
        { title: 'Andamiaje Educativo', content: 'Apoyo temporal que el docente brinda al estudiante y que se retira gradualmente a medida que adquiere autonomía.' },
        { title: 'Aprendizaje Significativo', content: 'El nuevo conocimiento se relaciona con conocimientos previos del estudiante, no es memorización mecánica.' }
      ],
      exampleTitle: 'Ejemplo de Planificación de Clase',
      practicalExample: `PLAN DE CLASE - EDUCACIÓN PRIMARIA

Asignatura: Ciencias Naturales
Grado: 3° Básico
Tema: El Ciclo del Agua

1. OBJETIVO DE APRENDIZAJE:
   Explicar el ciclo del agua identificando sus etapas.

2. INICIO (10 min):
   - Pregunta activadora: ¿Qué pasa con el agua de los charcos?
   - Activar conocimientos previos sobre estados del agua

3. DESARROLLO (25 min):
   - Explicación con diagrama del ciclo del agua
   - Demostración: evaporación con agua caliente
   - Trabajo en grupos: dibujar y rotular el ciclo

4. CIERRE (10 min):
   - Compartir dibujos
   - Reflexión: ¿Por qué es importante el ciclo del agua?

5. EVALUACIÓN:
   - Formativa: observación durante trabajo grupal
   - Rúbrica: identificación correcta de 4 etapas`
    },
    health: {
      notes: [
        { title: 'Sistema Cardiovascular', content: 'Compuesto por corazón, arterias, venas y capilares. Función: transportar sangre, oxígeno y nutrientes a todo el cuerpo.' },
        { title: 'Cavidades Cardíacas', content: 'El corazón tiene 4 cavidades: 2 aurículas (superiores) y 2 ventrículos (inferiores). Lado derecho: sangre desoxigenada. Lado izquierdo: sangre oxigenada.' },
        { title: 'Circulación Pulmonar', content: 'Circulación menor: ventrículo derecho → pulmones (oxigenación) → aurícula izquierda.' }
      ],
      exampleTitle: 'Caso Clínico',
      practicalExample: `CASO CLÍNICO - ANATOMÍA CARDIOVASCULAR

Paciente: Mujer de 55 años
Motivo de consulta: Dolor torácico

EXAMEN FÍSICO:
- FC: 95 lpm (taquicardia leve)
- PA: 145/90 mmHg (hipertensión leve)
- FR: 18 rpm (normal)
- Temp: 36.8°C (normal)

AUSCULTACIÓN CARDÍACA:
- Ruidos cardíacos rítmicos
- Soplo sistólico leve en foco mitral

ANÁLISIS ANATÓMICO:
El soplo mitral sugiere alteración en válvula
mitral (entre aurícula y ventrículo izquierdo).

Esta válvula impide el reflujo de sangre
durante la sístole ventricular.

RECORRIDO NORMAL DE LA SANGRE:
1. Aurícula izquierda (desde pulmones)
2. Válvula mitral
3. Ventrículo izquierdo
4. Válvula aórtica
5. Arteria aorta (hacia el cuerpo)

PRÓXIMOS PASOS:
- Ecocardiograma para evaluar válvula mitral
- Control de hipertensión arterial`
    },
    obstetrics: {
      notes: [
        { title: 'Períodos del Trabajo de Parto', content: '1er período: dilatación (0-10 cm). 2do período: expulsivo (pujo y nacimiento). 3er período: alumbramiento (expulsión de placenta).' },
        { title: 'Maniobras de Leopold', content: '4 maniobras palpatorias: 1a fondo uterino, 2a situación fetal, 3a presentación, 4a encajamiento. Permiten conocer la posición del feto.' },
        { title: 'Score de Apgar', content: 'Se valora al 1 y 5 minutos. 5 parámetros: FC, respiración, tono muscular, irritabilidad refleja, color. 0-3 depresión severa, 4-6 moderada, 7-10 normal.' }
      ],
      exampleTitle: 'Caso Clínico Obstétrico',
      practicalExample: `CASO CLÍNICO - CONTROL PRENATAL

Paciente: Gestante de 28 años, G2P1001
Edad gestacional: 32 semanas por FUR

MOTIVO DE CONSULTA:
Control prenatal rutinario

SIGNOS VITALES:
- PA: 120/75 mmHg (normal)
- FC: 82 lpm (normal)
- FR: 18 rpm (normal)
- Temp: 36.7°C (normal)

EXAMEN OBSTÉTRICO:
- AU (Altura Uterina): 30 cm (normal para 32 sem)
- FCF (Frecuencia Cardiaca Fetal): 148 lpm (normal)

MANIOBRAS DE LEOPOLD:
1a: Fondo uterino: polo cefálico (nalgas)
2a: Dorso fetal a la izquierda (OIDP)
3a: Presentación: cefálica
4a: No encajada (móvil)

DIAGNÓSTICO:
Gestación de 32 semanas, presentación cefálica,
OIDP, no encajada, sin complicaciones.

PLAN:
- Control prenatal en 2 semanas
- Hierro + ácido fólico + calcio
- Ecografía de tercer trimestre`
    },
    business: {
      notes: [
        { title: 'Análisis de Ratios Financieros', content: 'Los ratios de liquidez miden la capacidad de la empresa para pagar obligaciones de corto plazo.' },
        { title: 'Ratio Corriente', content: 'Fórmula: Activos Corrientes / Pasivos Corrientes. Valor ideal: entre 1.5 y 2.0. Indica capacidad de pago inmediato.' },
        { title: 'Interpretación', content: 'Ratio > 2: exceso de liquidez (recursos ociosos). Ratio < 1: problemas de liquidez (riesgo de insolvencia).' }
      ],
      exampleTitle: 'Ejercicio Práctico',
      practicalExample: `ANÁLISIS FINANCIERO - EMPRESA "TechSolutions S.A."

BALANCE GENERAL (Cifras en miles de $)

ACTIVOS CORRIENTES:
- Caja y Bancos:        $50,000
- Cuentas por Cobrar:   $80,000
- Inventarios:          $70,000
  TOTAL ACTIVOS CORRIENTES: $200,000

PASIVOS CORRIENTES:
- Proveedores:          $60,000
- Deudas Bancarias CP:  $40,000
  TOTAL PASIVOS CORRIENTES: $100,000

═══════════════════════════════════════

CÁLCULO DE RATIOS:

1. RATIO CORRIENTE:
   = Activos Corrientes / Pasivos Corrientes
   = $200,000 / $100,000
   = 2.0

   ✓ INTERPRETACIÓN: La empresa tiene $2 de
     activos líquidos por cada $1 de deuda
     de corto plazo. Liquidez saludable.

2. PRUEBA ÁCIDA (sin inventarios):
   = (AC - Inventarios) / PC
   = ($200,000 - $70,000) / $100,000
   = $130,000 / $100,000
   = 1.3

   ✓ INTERPRETACIÓN: Aún sin vender
     inventario, puede pagar deudas.

CONCLUSIÓN: Empresa con sólida posición
de liquidez para afrontar obligaciones.`
    },
    engineering: {
      notes: [
        { title: 'Esfuerzo y Deformación', content: 'Esfuerzo (σ) = Fuerza / Área. Deformación (ε) = Cambio de longitud / Longitud original. Son propiedades fundamentales de los materiales.' },
        { title: 'Ley de Hooke', content: 'En la región elástica: σ = E × ε, donde E es el módulo de elasticidad (módulo de Young). Relaciona esfuerzo con deformación.' },
        { title: 'Tipos de Esfuerzo', content: 'Tracción (jala), Compresión (empuja), Flexión (dobla), Torsión (tuerce), Corte (desliza). Cada uno genera diferente respuesta en el material.' }
      ],
      exampleTitle: 'Problema Resuelto',
      practicalExample: `PROBLEMA DE RESISTENCIA DE MATERIALES

ENUNCIADO:
Una barra de acero de 2 metros de longitud
y sección transversal circular de 20 mm de
diámetro está sometida a una fuerza de
tracción de 15,000 N. Calcular:
a) El esfuerzo en la barra
b) La deformación unitaria
c) El alargamiento total

DATOS:
- L₀ = 2 m = 2000 mm
- d = 20 mm → r = 10 mm
- F = 15,000 N
- E_acero = 200,000 MPa (dato estándar)

═══════════════════════════════════════

SOLUCIÓN:

a) ESFUERZO (σ):

   Área = π × r²
   A = π × (10 mm)²
   A = 314.16 mm²

   σ = F / A
   σ = 15,000 N / 314.16 mm²
   σ = 47.75 N/mm² = 47.75 MPa

b) DEFORMACIÓN UNITARIA (ε):

   Ley de Hooke: σ = E × ε
   ε = σ / E
   ε = 47.75 MPa / 200,000 MPa
   ε = 0.000239 (adimensional)

c) ALARGAMIENTO TOTAL (ΔL):

   ε = ΔL / L₀
   ΔL = ε × L₀
   ΔL = 0.000239 × 2000 mm
   ΔL = 0.478 mm ≈ 0.5 mm

RESPUESTA:
La barra experimentará un esfuerzo de
47.75 MPa y se alargará aproximadamente
0.5 mm bajo esta carga de tracción.`
    },
    design: {
      notes: [
        { title: 'Herramienta Pluma (Pen Tool)', content: 'Herramienta fundamental en Illustrator para crear trazados vectoriales precisos usando puntos de ancla y curvas Bézier.' },
        { title: 'Puntos de Ancla', content: 'Existen dos tipos: puntos de esquina (ángulos definidos) y puntos suaves (curvas). Se ajustan con las manijas de dirección.' },
        { title: 'Curvas Bézier', content: 'Permiten crear curvas perfectas. Las manijas controlan la dirección y curvatura del segmento entre dos puntos de ancla.' }
      ],
      exampleTitle: 'Ejercicio Práctico',
      practicalExample: `EJERCICIO: DIBUJO VECTORIAL EN ILLUSTRATOR

OBJETIVO: Crear logotipo simple con la
herramienta Pluma dominando curvas Bézier

═══════════════════════════════════════

PASO 1: CONFIGURACIÓN
- Nuevo documento: 1000 x 1000 px
- Modo de color: RGB
- Activar cuadrícula (Cmd/Ctrl + ')

PASO 2: TRAZADO DE LETRA "S"

Puntos de ancla a colocar:
1. Inicio superior derecho
2. Curva superior izquierda (punto suave)
3. Centro derecho (punto suave)
4. Curva inferior izquierda (punto suave)
5. Final inferior derecho

TÉCNICA DE CURVAS:
→ Al hacer clic, ARRASTRAR para crear
  las manijas de dirección
→ Mantener Alt/Opt para ajustar
  manijas independientemente
→ Usar Cmd/Ctrl para cambiar temporalmente
  a herramienta de selección directa

PASO 3: AJUSTE FINO
- Selección Directa (A): mover puntos
- Ajustar manijas para suavizar curvas
- Verificar simetría visual

PASO 4: ESTILIZADO
- Grosor de trazo: 30 pt
- Perfil de ancho: variable
- Color: Degradado azul-verde

RESULTADO ESPERADO:
Logotipo vectorial escalable sin pérdida
de calidad, con curvas suaves y precisas.

TIP PROFESIONAL:
Menos puntos de ancla = curvas más
suaves y limpias. Usa los mínimos
necesarios.`
    },
    law: {
      notes: [
        { title: 'Fuentes del Derecho', content: 'Las fuentes son el origen de las normas jurídicas: Constitución, leyes, jurisprudencia, costumbre y doctrina.' },
        { title: 'Jerarquía Normativa', content: 'Pirámide de Kelsen: Constitución > Leyes Orgánicas > Leyes Ordinarias > Decretos > Reglamentos > Resoluciones.' },
        { title: 'Interpretación Jurídica', content: 'Métodos: literal (texto), sistemático (contexto), teleológico (finalidad), histórico (origen).' }
      ],
      exampleTitle: 'Caso Práctico',
      practicalExample: `ANÁLISIS DE CASO - DERECHO CIVIL

CASO:
María firma contrato de arrendamiento con
Pedro por 1 año. A los 6 meses, Pedro vende
el inmueble a Juan sin informar a María.
¿Debe María desocupar el inmueble?

═══════════════════════════════════════

ANÁLISIS JURÍDICO:

1. IDENTIFICACIÓN DEL PROBLEMA:
   - Contrato de arrendamiento vigente
   - Cambio de propietario del bien
   - Derechos de la arrendataria

2. NORMATIVA APLICABLE:
   Código Civil, artículo sobre arrendamiento:
   "La venta no rompe el arriendo"

   Principio jurídico: El contrato de
   arrendamiento inscrito es oponible a
   terceros (incluye nuevos propietarios)

3. FUNDAMENTACIÓN:
   - El contrato es válido y vinculante
   - María tiene derecho personal (contrato)
   - Juan adquiere bien con carga de arriendo
   - Subrogación: Juan sustituye a Pedro como
     arrendador

4. CONCLUSIÓN JURÍDICA:
   María NO debe desocupar. El nuevo
   propietario Juan está obligado a respetar
   el contrato hasta su término natural.

5. DERECHOS DE MARÍA:
   ✓ Permanecer en el inmueble
   ✓ Exigir cumplimiento del contrato
   ✓ Pagar renta a Juan (nuevo arrendador)

FUNDAMENTO LEGAL:
"La venta no rompe el arriendo" - Principio
que protege la estabilidad contractual.`
    },
    communication: {
      notes: [
        { title: 'Estructura de la Noticia', content: 'Lead (entrada): responde 5W. Cuerpo: desarrolla información en orden decreciente de importancia. Remate: cierre o conclusión.' },
        { title: 'Pirámide Invertida', content: 'Lo más importante primero. Permite cortar desde abajo sin perder información esencial.' },
        { title: 'Objetividad Periodística', content: 'Separar hechos de opiniones. Verificar fuentes. Dar voz a todas las partes involucradas.' }
      ],
      exampleTitle: 'Ejemplo de Nota Periodística',
      practicalExample: `REDACCIÓN PERIODÍSTICA

═══════════════════════════════════════
TITULAR (10 palabras máx, activo):
"Universidad inaugura nuevo laboratorio
de investigación científica"

LEAD (5W - quién, qué, cuándo, dónde, por qué):
La Universidad Nacional inauguró este
martes un moderno laboratorio de
biotecnología con inversión de $2 millones,
destinado a impulsar la investigación en
enfermedades tropicales que afectan a la
región.

CUERPO (Desarrollo - Pirámide Invertida):

PÁRRAFO 2 - Detalles principales:
El nuevo espacio cuenta con equipamiento
de última generación, incluyendo
microscopios electrónicos, incubadoras
especializadas y sistemas de análisis
molecular. Podrá albergar hasta 30
investigadores simultáneamente.

PÁRRAFO 3 - Declaraciones (fuente directa):
"Este laboratorio posiciona a nuestra
universidad a la vanguardia de la
investigación biomédica en el país",
declaró la rectora Dra. Ana Torres durante
la ceremonia de inauguración.

PÁRRAFO 4 - Contexto:
El proyecto tomó tres años desde su
concepción hasta su materialización, con
financiamiento conjunto del gobierno y
organismos internacionales de cooperación.

PÁRRAFO 5 - Proyecciones:
Se espera que el laboratorio genere sus
primeros resultados en un plazo de seis
meses, enfocándose inicialmente en el
estudio del dengue y la malaria.

REMATE:
La universidad planea abrir convocatorias
para estudiantes de posgrado interesados
en desarrollar investigaciones en el nuevo
espacio a partir del próximo semestre.

═══════════════════════════════════════
ELEMENTOS VERIFICADOS:
✓ 5W en el lead
✓ Fuentes identificadas
✓ Datos verificables (cifras, fechas)
✓ Estructura piramidal
✓ Lenguaje claro y conciso`
    },
    sciences: {
      notes: [
        { title: 'Método Científico', content: 'Pasos: Observación → Pregunta → Hipótesis → Experimentación → Análisis → Conclusión.' },
        { title: 'Variables Experimentales', content: 'Independiente (manipulada), Dependiente (medida), Control (constante). Grupo control vs. experimental.' },
        { title: 'Replicabilidad', content: 'Experimento debe poder repetirse por otros científicos obteniendo resultados similares. Base de la validez científica.' }
      ],
      exampleTitle: 'Diseño Experimental',
      practicalExample: `DISEÑO DE EXPERIMENTO CIENTÍFICO

TÍTULO: Efecto de la luz en el crecimiento
de plantas de frijol

═══════════════════════════════════════

1. PREGUNTA DE INVESTIGACIÓN:
   ¿Cómo afecta la cantidad de luz al
   crecimiento de plantas de frijol?

2. HIPÓTESIS:
   Las plantas expuestas a mayor cantidad
   de luz crecerán más que aquellas con
   luz limitada.

3. DISEÑO EXPERIMENTAL:

   VARIABLES:
   → Independiente: Horas de luz diaria
   → Dependiente: Altura de la planta (cm)
   → Control: tipo de semilla, agua, suelo,
     temperatura, maceta

   GRUPOS:
   • Grupo A: 8 horas luz/día (10 plantas)
   • Grupo B: 4 horas luz/día (10 plantas)
   • Grupo C: 0 horas luz (oscuridad - control)

4. PROCEDIMIENTO:
   Día 1: Plantar 30 semillas idénticas
   Días 1-21: Regar con 50ml agua c/24h
   Día 21: Medir altura de cada planta

5. RECOLECCIÓN DE DATOS:

   TABLA DE RESULTADOS:
   ┌──────────┬─────────────────┐
   │  Grupo   │ Altura promedio │
   ├──────────┼─────────────────┤
   │ A (8h)   │    15.2 cm      │
   │ B (4h)   │     9.8 cm      │
   │ C (0h)   │     2.1 cm      │
   └──────────┴─────────────────┘

6. ANÁLISIS:
   Los datos muestran relación directa entre
   horas de luz y crecimiento. Grupo A creció
   55% más que grupo B.

7. CONCLUSIÓN:
   La hipótesis es ACEPTADA. Mayor exposición
   a luz solar incrementa significativamente
   el crecimiento de plantas de frijol.

8. LIMITACIONES:
   - Muestra pequeña (n=30)
   - Solo una especie de planta
   - Condiciones de laboratorio

9. PRÓXIMOS PASOS:
   Investigar el punto óptimo de luz
   (probar 10h, 12h, 14h luz/día)`
    },
    agriculture: {
      notes: [
        { title: 'Fertilidad del Suelo', content: 'Depende de: estructura (textura), pH, materia orgánica, y disponibilidad de nutrientes (N-P-K).' },
        { title: 'Rotación de Cultivos', content: 'Alternar plantas de diferentes familias previene agotamiento del suelo y reduce plagas específicas.' },
        { title: 'Riego Eficiente', content: 'Riego por goteo usa 50% menos agua que riego por inundación. Aplicar en horas frescas reduce evaporación.' }
      ],
      exampleTitle: 'Plan de Cultivo',
      practicalExample: `PLANIFICACIÓN DE CULTIVO - TOMATE

DATOS DEL TERRENO:
- Superficie: 1 hectárea (10,000 m²)
- Tipo de suelo: Franco-arcilloso
- pH: 6.5 (ideal para tomate)
- Clima: Templado, T° promedio 22°C

═══════════════════════════════════════

FASE 1: PREPARACIÓN DEL SUELO
(Semanas 1-2)

→ Análisis de suelo en laboratorio
→ Arado a 30 cm de profundidad
→ Incorporación de compost orgánico:
  20 toneladas/hectárea
→ Nivelación y formación de camas
→ Instalación de sistema de riego por goteo

FASE 2: SIEMBRA (Semana 3)

Densidad de plantación:
→ Distancia entre plantas: 50 cm
→ Distancia entre hileras: 100 cm
→ Total plantas/hectárea: 20,000

Método:
→ Trasplante de plántulas de 15 cm
→ Siembra al atardecer para reducir estrés

FASE 3: FERTILIZACIÓN

Programa NPK:
→ Semana 4: 50 kg/ha de N
→ Semana 6: 30 kg/ha de P₂O₅
→ Semana 8: 40 kg/ha de K₂O

Fertilización foliar quincenal

FASE 4: MANEJO DE PLAGAS (MIP)

→ Monitoreo semanal con trampas
→ Control biológico: liberación de
  Trichogramma (parásito de huevos)
→ Solo usar químicos si umbral > 5%

FASE 5: TUTORADO Y PODA

→ Semana 5: Instalar tutores (2m altura)
→ Poda de brotes laterales semanalmente
→ Dejar 1-2 tallos principales

FASE 6: COSECHA
(Semanas 12-16)

Indicadores de madurez:
→ Color rojo uniforme (80-90%)
→ Firmeza adecuada
→ Cosecha en horas frescas

RENDIMIENTO ESPERADO:
60-80 toneladas/hectárea

COSTOS ESTIMADOS: $15,000
INGRESOS PROYECTADOS: $35,000
UTILIDAD NETA: $20,000`
    },
    hospitality: {
      notes: [
        { title: 'Servicio al Cliente', content: 'Anticipar necesidades, escucha activa, empatía. Regla: el cliente siempre tiene la razón (hasta donde sea razonable).' },
        { title: 'Estándares de Calidad', content: 'Limpieza impecable, puntualidad, presentación personal. Check-in rápido, amenities completos, atención personalizada.' },
        { title: 'Gestión de Quejas', content: 'LAST: Listen (escuchar), Apologize (disculparse), Solve (resolver), Thank (agradecer).' }
      ],
      exampleTitle: 'Protocolo de Servicio',
      practicalExample: `PROTOCOLO DE CHECK-IN HOTELERO

ESTÁNDAR DE SERVICIO 5 ESTRELLAS

═══════════════════════════════════════

PASO 1: BIENVENIDA (30 segundos)

→ Contacto visual y sonrisa genuina
→ "Bienvenido/a al Hotel [Nombre]"
→ Ofrecer agua o bebida de bienvenida
→ Si hay equipaje: señalar al botones

Frase modelo:
"¡Bienvenidos! Es un placer recibirlos.
Mi nombre es [X] y estaré asistiéndolos
en su registro."

PASO 2: VERIFICACIÓN (1-2 minutos)

→ "¿Reserva a nombre de...?"
→ Solicitar ID con cortesía
→ Confirmar fechas: entrada/salida
→ Verificar tipo de habitación reservada
→ Confirmar número de huéspedes

PASO 3: INFORMACIÓN (1 minuto)

Entregar:
✓ Llave electrónica (2 copias)
✓ Folder con información del hotel
✓ Mapa de instalaciones
✓ Horarios de restaurante/spa/gym

Explicar brevemente:
→ Ubicación de habitación
→ Horario de desayuno
→ WiFi (usuario/contraseña)
→ Amenidades incluidas

PASO 4: UPSELLING SUAVE (opcional)

Si procede:
"Por solo $30 adicionales puede hacer
upgrade a suite con vista al mar. ¿Le
interesa conocer esta opción?"

→ No insistir si dice no
→ Mencionar solo si hay disponibilidad

PASO 5: ACOMPAÑAMIENTO

→ Llamar al botones si hay equipaje
→ "Le deseo una excelente estadía"
→ "Estoy a su disposición para cualquier
   necesidad, extensión 0 desde su cuarto"

═══════════════════════════════════════

SITUACIONES ESPECIALES:

• OVERBOOKING:
  1. Disculpa sincera
  2. Ofrecer hotel categoría igual/superior
  3. Cubrir transporte
  4. Compensación (noche gratis futura)

• LLEGADA TEMPRANA:
  "Con gusto guardamos su equipaje.
  Habitación estará lista a las 3pm.
  Mientras, puede disfrutar nuestro
  restaurante y áreas comunes."

• VIP/CLIENTE FRECUENTE:
  → Uso de nombre
  → Upgrade automático (si disponible)
  → Regalo de bienvenida personalizado

TIEMPO TOTAL IDEAL: 3-5 minutos
META: Huésped se siente valorado y bien
informado para disfrutar su estadía.`
    },
    trades: {
      notes: [
        { title: 'Seguridad Laboral', content: 'EPP (Equipo de Protección Personal) obligatorio: casco, gafas, guantes, botas. LOTO (Lockout-Tagout) antes de trabajar con electricidad.' },
        { title: 'Uso de Herramientas', content: 'Inspeccionar antes de usar. Herramienta correcta para cada trabajo. Mantenimiento regular previene accidentes.' },
        { title: 'Mediciones Precisas', content: 'Medir dos veces, cortar una vez. Usar nivel, escuadra, flexómetro calibrado. Tolerancias según material.' }
      ],
      exampleTitle: 'Procedimiento Técnico',
      practicalExample: `INSTALACIÓN ELÉCTRICA RESIDENCIAL

PROYECTO: Instalación de tomacorriente
doble en dormitorio

═══════════════════════════════════════

SEGURIDAD (OBLIGATORIO):
☑ Desenergizar circuito en tablero
☑ Verificar ausencia de voltaje con probador
☑ Bloquear interruptor y etiquetar (LOTO)
☑ EPP: guantes dieléctricos, gafas

═══════════════════════════════════════

MATERIALES:
→ Caja rectangular (2x4")
→ Tomacorriente doble 110V
→ Cable #12 AWG (3 conductores):
  • Negro (fase)
  • Blanco (neutro)
  • Verde/desnudo (tierra)
→ Tornillos, tapa

HERRAMIENTAS:
→ Destornilladores (plano y estrella)
→ Pela cables
→ Pinzas de electricista
→ Probador de voltaje
→ Taladro con broca para pared

═══════════════════════════════════════

PROCEDIMIENTO:

1. UBICACIÓN Y MARCADO
   → Altura estándar: 30 cm sobre piso
   → Marcar posición de caja con nivel
   → Verificar que no haya tuberías/cables

2. INSTALACIÓN DE CAJA
   → Hacer orificio en pared (martillo/broca)
   → Insertar caja
   → Fijar con tornillos/yeso según tipo pared

3. CABLEADO
   → Pasar cable desde caja de distribución
   → Dejar 15 cm de cable sobrante
   → Pelar 1 cm de aislamiento en extremos

4. CONEXIONES (MUY IMPORTANTE)
   Terminal de latón (dorado) → Negro (fase)
   Terminal de plata → Blanco (neutro)
   Terminal verde → Verde/desnudo (tierra)

   → Hacer ganchos con pinza
   → Apretar tornillos firmemente
   → Verificar que no queden hilos sueltos

5. MONTAJE
   → Doblar cables cuidadosamente en caja
   → Atornillar tomacorriente a caja
   → Colocar tapa

6. PRUEBA Y VERIFICACIÓN
   → Energizar circuito
   → Probar con lámpara o multímetro
   → Verificar 110V entre fase y neutro
   → Verificar continuidad de tierra

═══════════════════════════════════════

ADVERTENCIAS:
⚠ NUNCA trabajar con circuito energizado
⚠ No sobrecargar circuito (máx 15A)
⚠ Usar cables del calibre correcto

CÓDIGO ELÉCTRICO:
Instalación debe cumplir NEC (National
Electrical Code) o normativa local.

En caso de duda, consultar electricista
certificado.`
    },
    default: {
      notes: [
        { title: 'Fundamentos', content: 'Conceptos básicos del área de estudio seleccionada.' },
        { title: 'Práctica', content: 'Aplicación de conocimientos a casos reales y ejercicios prácticos.' },
        { title: 'Evaluación', content: 'Técnicas para medir tu progreso y comprensión del tema.' }
      ],
      exampleTitle: 'Contenido de Ejemplo',
      practicalExample: `Este es un ejemplo genérico de contenido.

En tu área de especialización, aprenderás
los conceptos fundamentales y las mejores
prácticas de la industria.

Practica regularmente y solicita
retroalimentación para mejorar.`
    }
  };

  return lessonContent[category] || lessonContent.default;
};

// Datos de análisis por carrera
export interface AnalysisData {
  strengths: string[];
  improvements: string[];
}

export const getAnalysisDataByCareer = (category: string): AnalysisData => {
  const analysisData: Record<string, AnalysisData> = {
    tech: {
      strengths: ['React & Ecosystem', 'Responsive Design', 'Git & Colaboración', 'Testing Automatizado'],
      improvements: ['DevOps & CI/CD', 'Microservicios', 'Bases de Datos NoSQL', 'Cloud Infrastructure']
    },
    education: {
      strengths: ['Planificación de Clases', 'Psicología Infantil', 'Evaluación Formativa', 'Didáctica General'],
      improvements: ['Tecnología en Aula', 'Educación Inclusiva', 'Adaptaciones Curriculares', 'Manejo de Conflictos']
    },
    health: {
      strengths: ['Anatomía y Fisiología', 'Bioseguridad', 'Signos Vitales', 'Atención al Paciente'],
      improvements: ['Farmacología Avanzada', 'Procedimientos Invasivos', 'Cuidados Críticos', 'Gestión de Emergencias']
    },
    obstetrics: {
      strengths: ['Anatomía Reproductiva', 'Control Prenatal Básico', 'Atención del Parto Normal', 'Cuidados Neonatales Inmediatos'],
      improvements: ['Ecografía Obstétrica', 'Manejo de Embarazo de Alto Riesgo', 'Urgencias Obstétricas', 'Salud Sexual y Reproductiva Avanzada']
    },
    business: {
      strengths: ['Análisis Financiero', 'Marketing Digital', 'Excel Intermedio', 'Contabilidad Básica'],
      improvements: ['Gestión de Proyectos', 'Análisis de Datos Avanzado', 'Estrategia Empresarial', 'Liderazgo de Equipos']
    },
    engineering: {
      strengths: ['Cálculo Diferencial', 'Física Mecánica', 'Dibujo Técnico', 'Resistencia de Materiales'],
      improvements: ['CAD Avanzado (SolidWorks)', 'Análisis de Elementos Finitos', 'Gestión de Proyectos', 'Control de Calidad']
    },
    design: {
      strengths: ['Teoría del Color', 'Composición Visual', 'Adobe Photoshop', 'Jerarquía Tipográfica'],
      improvements: ['Diseño UX/UI Avanzado', 'Animación y Motion Graphics', 'Branding Estratégico', 'Diseño para Web']
    },
    law: {
      strengths: ['Metodología Jurídica', 'Argumentación Legal', 'Derecho Constitucional', 'Redacción de Escritos'],
      improvements: ['Derecho Procesal Avanzado', 'Litigación Oral', 'Mediación y Arbitraje', 'Derecho Internacional']
    },
    communication: {
      strengths: ['Redacción Periodística', 'Comunicación Verbal', 'Redes Sociales', 'Producción Audiovisual Básica'],
      improvements: ['Producción Multimedia', 'Marketing de Contenidos', 'Comunicación Corporativa', 'Análisis de Audiencias']
    },
    sciences: {
      strengths: ['Método Científico', 'Diseño Experimental', 'Análisis de Datos', 'Biología/Química Básica'],
      improvements: ['Estadística Avanzada', 'Bioinformática', 'Técnicas de Laboratorio', 'Publicación Científica']
    },
    agriculture: {
      strengths: ['Manejo de Suelos', 'Identificación de Plagas', 'Riego y Fertilización', 'Cultivos Tradicionales'],
      improvements: ['Agricultura de Precisión', 'Biotecnología Agrícola', 'Manejo Post-Cosecha', 'Certificaciones Orgánicas']
    },
    hospitality: {
      strengths: ['Servicio al Cliente', 'Estándares de Limpieza', 'Gestión de Reservas', 'Trabajo en Equipo'],
      improvements: ['Revenue Management', 'Gestión de Eventos', 'Marketing Hotelero', 'Idiomas Extranjeros']
    },
    trades: {
      strengths: ['Lectura de Planos', 'Uso de Herramientas', 'Normas de Seguridad', 'Mediciones Precisas'],
      improvements: ['Certificaciones Técnicas', 'Soldadura Especializada', 'Automatización', 'Gestión de Proyectos']
    },
    default: {
      strengths: ['Fundamentos Teóricos', 'Práctica Regular', 'Trabajo en Equipo', 'Comunicación Efectiva'],
      improvements: ['Especialización Técnica', 'Herramientas Digitales', 'Gestión del Tiempo', 'Pensamiento Crítico']
    }
  };

  return analysisData[category] || analysisData.default;
};
