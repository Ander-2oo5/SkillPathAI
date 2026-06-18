// Especializaciones por carrera específica

export interface Specialization {
  id: string;
  name: string;
  description: string;
  skills: string[];
}

export const careerSpecializations: Record<string, Specialization[]> = {
  // BIOTECNOLOGÍA
  'biotechnology': [
    {
      id: 'molecular-bio',
      name: 'Biología Molecular',
      description: 'Manipulación de ADN/ARN, clonación, expresión génica, edición genética CRISPR',
      skills: ['PCR', 'Secuenciación', 'Clonación', 'CRISPR-Cas9']
    },
    {
      id: 'bioprocess',
      name: 'Bioprocesos Industriales',
      description: 'Producción de biocombustibles, fermentación, escalamiento de procesos biotecnológicos',
      skills: ['Fermentación', 'Biorreactores', 'Downstream Processing', 'Control de Calidad']
    },
    {
      id: 'medical-biotech',
      name: 'Biotecnología Médica',
      description: 'Desarrollo de vacunas, terapias génicas, diagnóstico molecular, biofármacos',
      skills: ['Inmunología', 'Terapia Génica', 'Diagnóstico Molecular', 'Desarrollo de Vacunas']
    }
  ],

  // BIOLOGÍA
  'biology': [
    {
      id: 'ecology',
      name: 'Ecología y Conservación',
      description: 'Estudio de ecosistemas, biodiversidad, conservación de especies, manejo ambiental',
      skills: ['Ecología de Poblaciones', 'Conservación', 'Muestreo Ambiental', 'SIG']
    },
    {
      id: 'microbiology',
      name: 'Microbiología',
      description: 'Bacteriología, virología, micología, microbiología industrial y clínica',
      skills: ['Cultivo Microbiano', 'Identificación Bacteriana', 'Bioseguridad', 'Microbiología Aplicada']
    },
    {
      id: 'genetics',
      name: 'Genética',
      description: 'Genética mendeliana, poblacional, molecular, mejoramiento genético',
      skills: ['Análisis Genético', 'Citogenética', 'Genética de Poblaciones', 'Bioinformática']
    }
  ],

  // QUÍMICA
  'chemistry': [
    {
      id: 'analytical-chem',
      name: 'Química Analítica',
      description: 'Cromatografía, espectrometría, análisis químico cuantitativo y cualitativo',
      skills: ['HPLC', 'GC-MS', 'Espectroscopía', 'Análisis Cuantitativo']
    },
    {
      id: 'organic-chem',
      name: 'Química Orgánica',
      description: 'Síntesis orgánica, química medicinal, desarrollo de fármacos',
      skills: ['Síntesis Orgánica', 'RMN', 'Química Medicinal', 'Mecanismos de Reacción']
    },
    {
      id: 'industrial-chem',
      name: 'Química Industrial',
      description: 'Procesos químicos industriales, polímeros, petroquímica',
      skills: ['Ingeniería de Procesos', 'Polímeros', 'Catálisis', 'Control de Procesos']
    }
  ],

  // MEDICINA
  'obstetrics': [
    {
      id: 'maternal-perinatal',
      name: 'Obstetricia Materno-Perinatal',
      description: 'Atención integral del embarazo de alto riesgo, vigilancia fetal, cuidados perinatales avanzados y manejo de complicaciones maternas',
      skills: ['Vigilancia Fetal', 'Embarazo de Alto Riesgo', 'Ecografía Obstétrica', 'Cuidados Perinatales']
    },
    {
      id: 'neonatal-care',
      name: 'Cuidados Neonatales',
      description: 'Atención inmediata del recién nacido, reanimación neonatal, cuidados intensivos neonatales y lactancia materna',
      skills: ['Reanimación Neonatal', 'UCIN', 'Lactancia Materna', 'Evaluación del Recién Nacido']
    },
    {
      id: 'family-reproductive',
      name: 'Salud Sexual y Reproductiva',
      description: 'Planificación familiar, salud reproductiva, educación sexual, atención ginecológica preventiva y consejería reproductiva',
      skills: ['Planificación Familiar', 'Métodos Anticonceptivos', 'Citología Cervical', 'Consejería Reproductiva']
    }
  ],
  'medicine': [
    {
      id: 'surgery',
      name: 'Cirugía',
      description: 'Cirugía general, especialidades quirúrgicas, técnicas mínimamente invasivas',
      skills: ['Técnica Quirúrgica', 'Anatomía Aplicada', 'Cuidados Perioperatorios', 'Laparoscopía']
    },
    {
      id: 'internal-medicine',
      name: 'Medicina Interna',
      description: 'Diagnóstico y tratamiento de enfermedades en adultos, medicina basada en evidencia',
      skills: ['Diagnóstico Diferencial', 'Manejo de Comorbilidades', 'Medicina Basada en Evidencia', 'Procedimientos Internistas']
    },
    {
      id: 'pediatrics',
      name: 'Pediatría',
      description: 'Atención integral del niño, desarrollo infantil, enfermedades pediátricas',
      skills: ['Desarrollo Infantil', 'Vacunación', 'Pediatría Ambulatoria', 'Neonatología']
    }
  ],

  // ENFERMERÍA
  'nursing': [
    {
      id: 'critical-care',
      name: 'Cuidados Críticos',
      description: 'UCI, monitoreo hemodinámico, ventilación mecánica, manejo del paciente crítico',
      skills: ['Monitoreo Hemodinámico', 'Ventilación Mecánica', 'Farmacos Vasoactivos', 'RCP Avanzado']
    },
    {
      id: 'community-nursing',
      name: 'Enfermería Comunitaria',
      description: 'Atención primaria, salud pública, programas preventivos, educación para la salud',
      skills: ['Atención Primaria', 'Educación Sanitaria', 'Programas Preventivos', 'Epidemiología']
    },
    {
      id: 'surgical-nursing',
      name: 'Enfermería Quirúrgica',
      description: 'Instrumentación quirúrgica, cuidados perioperatorios, cirugía especializada',
      skills: ['Instrumentación', 'Asepsia Quirúrgica', 'Cuidados Postoperatorios', 'Pabellón']
    }
  ],

  // INGENIERÍA DE SOFTWARE
  'software-eng': [
    {
      id: 'full-stack',
      name: 'Desarrollo Full-Stack',
      description: 'Frontend y backend, bases de datos, arquitectura de aplicaciones web completas',
      skills: ['React/Vue/Angular', 'Node.js/Python/Java', 'SQL/NoSQL', 'REST APIs']
    },
    {
      id: 'mobile-dev',
      name: 'Desarrollo Mobile',
      description: 'Aplicaciones iOS y Android, React Native, Flutter, apps nativas',
      skills: ['React Native', 'Flutter', 'Swift/Kotlin', 'Mobile UX']
    },
    {
      id: 'ml-ai',
      name: 'Machine Learning e IA',
      description: 'Modelos predictivos, deep learning, procesamiento de lenguaje natural',
      skills: ['Python', 'TensorFlow/PyTorch', 'NLP', 'Computer Vision']
    },
    {
      id: 'devops',
      name: 'DevOps y Cloud',
      description: 'CI/CD, infraestructura como código, Kubernetes, servicios en la nube',
      skills: ['Docker', 'Kubernetes', 'AWS/Azure/GCP', 'CI/CD']
    }
  ],

  // INGENIERÍA CIVIL
  'civil-eng': [
    {
      id: 'structures',
      name: 'Estructuras',
      description: 'Diseño estructural, análisis sísmico, puentes, edificios de gran altura',
      skills: ['SAP2000', 'ETABS', 'Diseño Sismorresistente', 'Concreto Armado']
    },
    {
      id: 'geotechnics',
      name: 'Geotecnia',
      description: 'Mecánica de suelos, cimentaciones, taludes, túneles',
      skills: ['Mecánica de Suelos', 'Cimentaciones', 'Estabilidad de Taludes', 'Ensayos de Suelo']
    },
    {
      id: 'hydraulics',
      name: 'Hidráulica y Recursos Hídricos',
      description: 'Sistemas de agua potable, alcantarillado, presas, hidrología',
      skills: ['Hidrología', 'Hidráulica', 'Sistemas de Agua', 'Drenaje']
    }
  ],

  // ADMINISTRACIÓN DE EMPRESAS
  'business-admin': [
    {
      id: 'finance',
      name: 'Finanzas Corporativas',
      description: 'Análisis financiero, valoración de empresas, gestión de inversiones',
      skills: ['Análisis Financiero', 'Valoración', 'Gestión de Riesgos', 'Mercados Financieros']
    },
    {
      id: 'marketing',
      name: 'Marketing y Ventas',
      description: 'Marketing digital, estrategias comerciales, gestión de marca',
      skills: ['Marketing Digital', 'Análisis de Mercado', 'Branding', 'CRM']
    },
    {
      id: 'hr',
      name: 'Recursos Humanos',
      description: 'Gestión del talento, desarrollo organizacional, compensaciones',
      skills: ['Gestión del Talento', 'Desarrollo Organizacional', 'Compensaciones', 'Clima Laboral']
    }
  ],

  // DISEÑO GRÁFICO
  'graphic-design': [
    {
      id: 'branding',
      name: 'Branding e Identidad Visual',
      description: 'Diseño de marcas, sistemas de identidad, manuales de marca corporativa',
      skills: ['Identidad Visual', 'Logotipos', 'Brand Strategy', 'Sistemas de Diseño']
    },
    {
      id: 'ux-ui',
      name: 'Diseño UX/UI',
      description: 'Experiencia de usuario, interfaces digitales, prototipado, usabilidad',
      skills: ['Wireframing', 'Prototipado', 'User Research', 'Figma/Sketch']
    },
    {
      id: 'motion',
      name: 'Motion Graphics',
      description: 'Animación digital, video, efectos visuales, diseño audiovisual',
      skills: ['After Effects', 'Animación 2D/3D', 'Video Editing', 'VFX']
    }
  ],

  // DERECHO
  'law': [
    {
      id: 'corporate-law',
      name: 'Derecho Corporativo',
      description: 'Derecho empresarial, contratos mercantiles, fusiones y adquisiciones',
      skills: ['Contratos Comerciales', 'Derecho Societario', 'M&A', 'Compliance']
    },
    {
      id: 'criminal-law',
      name: 'Derecho Penal',
      description: 'Litigación penal, defensa criminal, derecho procesal penal',
      skills: ['Litigación Penal', 'Procedimiento Penal', 'Defensa', 'Argumentación']
    },
    {
      id: 'labor-law',
      name: 'Derecho Laboral',
      description: 'Relaciones laborales, seguridad social, litigios laborales',
      skills: ['Contratos Laborales', 'Seguridad Social', 'Litigios Laborales', 'Negociación Colectiva']
    }
  ],

  // PSICOLOGÍA
  'psychology': [
    {
      id: 'clinical',
      name: 'Psicología Clínica',
      description: 'Evaluación y tratamiento de trastornos mentales, psicoterapia',
      skills: ['Evaluación Psicológica', 'Psicoterapia', 'Diagnóstico DSM-5', 'Intervención en Crisis']
    },
    {
      id: 'organizational',
      name: 'Psicología Organizacional',
      description: 'Selección de personal, clima laboral, desarrollo organizacional',
      skills: ['Selección de Personal', 'Evaluación de Desempeño', 'Clima Laboral', 'Capacitación']
    },
    {
      id: 'educational',
      name: 'Psicología Educativa',
      description: 'Orientación vocacional, dificultades de aprendizaje, psicopedagogía',
      skills: ['Evaluación Psicopedagógica', 'Orientación Vocacional', 'Dificultades de Aprendizaje', 'Intervención Escolar']
    }
  ],

  // EDUCACIÓN PRIMARIA
  'primary-education': [
    {
      id: 'early-years',
      name: 'Educación Inicial (1° a 3°)',
      description: 'Alfabetización inicial, matemáticas básicas, desarrollo socioemocional temprano',
      skills: ['Alfabetización', 'Matemáticas Iniciales', 'Juego y Aprendizaje', 'Desarrollo Socioemocional']
    },
    {
      id: 'upper-primary',
      name: 'Educación Primaria Superior (4° a 6°)',
      description: 'Ciencias naturales, ciencias sociales, comprensión lectora avanzada',
      skills: ['Ciencias Naturales', 'Ciencias Sociales', 'Comprensión Lectora', 'Pensamiento Crítico']
    },
    {
      id: 'special-needs',
      name: 'Educación Inclusiva y NEE',
      description: 'Necesidades educativas especiales, adaptaciones curriculares, inclusión',
      skills: ['Adaptaciones Curriculares', 'DUA', 'Evaluación Diferenciada', 'Trabajo con Familias']
    }
  ],

  // ARQUITECTURA
  'architecture': [
    {
      id: 'residential',
      name: 'Arquitectura Residencial',
      description: 'Diseño de viviendas, proyectos habitacionales, interiorismo residencial',
      skills: ['Diseño Residencial', 'Interiorismo', 'Eficiencia Espacial', 'Confort']
    },
    {
      id: 'sustainable',
      name: 'Arquitectura Sustentable',
      description: 'Edificios verdes, eficiencia energética, certificaciones LEED, bioclimática',
      skills: ['Diseño Bioclimático', 'Certificación LEED', 'Eficiencia Energética', 'Materiales Sustentables']
    },
    {
      id: 'urban',
      name: 'Urbanismo y Planificación',
      description: 'Diseño urbano, planificación territorial, espacio público',
      skills: ['Planificación Urbana', 'Espacio Público', 'Movilidad', 'Desarrollo Territorial']
    }
  ],

  // ========== TECNOLOGÍA E INFORMÁTICA ==========

  // CIENCIAS DE LA COMPUTACIÓN
  'computer-science': [
    {
      id: 'algorithms',
      name: 'Algoritmos y Estructuras de Datos',
      description: 'Diseño de algoritmos, optimización, complejidad computacional',
      skills: ['Algoritmos Avanzados', 'Teoría de Grafos', 'Optimización', 'Análisis de Complejidad']
    },
    {
      id: 'systems',
      name: 'Sistemas y Arquitectura',
      description: 'Sistemas operativos, compiladores, arquitectura de computadoras',
      skills: ['Sistemas Operativos', 'Compiladores', 'Arquitectura', 'Sistemas Distribuidos']
    },
    {
      id: 'ai-research',
      name: 'Inteligencia Artificial',
      description: 'Investigación en IA, aprendizaje automático, procesamiento de lenguaje',
      skills: ['Machine Learning', 'Deep Learning', 'NLP', 'Computer Vision']
    }
  ],

  // INGENIERÍA DE SISTEMAS
  'systems-eng': [
    {
      id: 'enterprise',
      name: 'Sistemas Empresariales',
      description: 'ERP, CRM, sistemas de gestión empresarial, integración de sistemas',
      skills: ['SAP', 'Oracle', 'Integración de Sistemas', 'Business Intelligence']
    },
    {
      id: 'infrastructure',
      name: 'Infraestructura TI',
      description: 'Servidores, redes empresariales, datacenter, virtualización',
      skills: ['Virtualización', 'VMware', 'Active Directory', 'Infraestructura Cloud']
    },
    {
      id: 'security',
      name: 'Seguridad de Sistemas',
      description: 'Seguridad informática, auditoría, gestión de riesgos',
      skills: ['Seguridad de Redes', 'Auditoría TI', 'ISO 27001', 'Gestión de Riesgos']
    }
  ],

  // CIENCIA DE DATOS
  'data-science': [
    {
      id: 'analytics',
      name: 'Analítica de Datos',
      description: 'Análisis exploratorio, visualización, business intelligence',
      skills: ['Python', 'R', 'Tableau', 'Power BI']
    },
    {
      id: 'ml-engineering',
      name: 'Machine Learning Engineering',
      description: 'Modelos predictivos, MLOps, producción de modelos',
      skills: ['Scikit-learn', 'TensorFlow', 'MLOps', 'Model Deployment']
    },
    {
      id: 'big-data',
      name: 'Big Data',
      description: 'Procesamiento de grandes volúmenes, Spark, Hadoop',
      skills: ['Apache Spark', 'Hadoop', 'Kafka', 'Data Engineering']
    }
  ],

  // CIBERSEGURIDAD
  'cybersecurity': [
    {
      id: 'penetration-testing',
      name: 'Pentesting y Hacking Ético',
      description: 'Pruebas de penetración, análisis de vulnerabilidades, ethical hacking',
      skills: ['Pentesting', 'Kali Linux', 'Metasploit', 'Bug Bounty']
    },
    {
      id: 'soc',
      name: 'Security Operations Center',
      description: 'Monitoreo de seguridad, detección de amenazas, respuesta a incidentes',
      skills: ['SIEM', 'IDS/IPS', 'Incident Response', 'Threat Hunting']
    },
    {
      id: 'compliance',
      name: 'Seguridad y Cumplimiento',
      description: 'Gestión de riesgos, auditoría, normativas de seguridad',
      skills: ['ISO 27001', 'GDPR', 'Risk Management', 'Security Auditing']
    }
  ],

  // IA Y MACHINE LEARNING
  'ai-ml': [
    {
      id: 'deep-learning',
      name: 'Deep Learning',
      description: 'Redes neuronales profundas, CNN, RNN, transformers',
      skills: ['PyTorch', 'TensorFlow', 'Neural Networks', 'Computer Vision']
    },
    {
      id: 'nlp',
      name: 'Procesamiento de Lenguaje Natural',
      description: 'NLP, chatbots, análisis de texto, modelos de lenguaje',
      skills: ['NLP', 'Transformers', 'BERT', 'GPT']
    },
    {
      id: 'reinforcement',
      name: 'Aprendizaje por Refuerzo',
      description: 'RL, agentes inteligentes, optimización de decisiones',
      skills: ['Reinforcement Learning', 'Q-Learning', 'Policy Gradient', 'OpenAI Gym']
    }
  ],

  // DESARROLLO WEB
  'web-dev': [
    {
      id: 'frontend',
      name: 'Frontend Development',
      description: 'Interfaces de usuario, React, Vue, Angular',
      skills: ['React', 'Vue.js', 'TypeScript', 'CSS/Tailwind']
    },
    {
      id: 'backend',
      name: 'Backend Development',
      description: 'APIs, bases de datos, Node.js, Python',
      skills: ['Node.js', 'Express', 'PostgreSQL', 'REST APIs']
    },
    {
      id: 'fullstack',
      name: 'Full-Stack Development',
      description: 'Desarrollo completo, frontend y backend integrado',
      skills: ['MERN Stack', 'Next.js', 'Prisma', 'GraphQL']
    }
  ],

  // DESARROLLO MÓVIL
  'mobile-dev': [
    {
      id: 'ios',
      name: 'Desarrollo iOS',
      description: 'Aplicaciones nativas para iPhone y iPad',
      skills: ['Swift', 'SwiftUI', 'Xcode', 'iOS SDK']
    },
    {
      id: 'android',
      name: 'Desarrollo Android',
      description: 'Aplicaciones nativas para Android',
      skills: ['Kotlin', 'Jetpack Compose', 'Android Studio', 'Material Design']
    },
    {
      id: 'cross-platform',
      name: 'Desarrollo Multiplataforma',
      description: 'React Native, Flutter para iOS y Android',
      skills: ['React Native', 'Flutter', 'Dart', 'Expo']
    }
  ],

  // ADMINISTRACIÓN DE REDES
  'network-admin': [
    {
      id: 'cisco',
      name: 'Redes Cisco',
      description: 'Configuración y gestión de equipos Cisco, routing y switching',
      skills: ['CCNA', 'CCNP', 'Cisco IOS', 'Routing Protocols']
    },
    {
      id: 'cloud-networking',
      name: 'Redes en la Nube',
      description: 'Networking en AWS, Azure, GCP',
      skills: ['AWS VPC', 'Azure Networking', 'Load Balancing', 'VPN']
    },
    {
      id: 'network-security',
      name: 'Seguridad de Redes',
      description: 'Firewalls, IDS/IPS, seguridad perimetral',
      skills: ['Firewall', 'IDS/IPS', 'Network Security', 'VPN']
    }
  ],

  // ADMINISTRACIÓN DE BASES DE DATOS
  'database-admin': [
    {
      id: 'sql-dba',
      name: 'Administración SQL',
      description: 'PostgreSQL, MySQL, SQL Server',
      skills: ['PostgreSQL', 'MySQL', 'SQL Server', 'Database Tuning']
    },
    {
      id: 'nosql-dba',
      name: 'Administración NoSQL',
      description: 'MongoDB, Redis, Cassandra',
      skills: ['MongoDB', 'Redis', 'Cassandra', 'Document Databases']
    },
    {
      id: 'data-warehouse',
      name: 'Data Warehousing',
      description: 'Almacenes de datos, ETL, business intelligence',
      skills: ['Snowflake', 'Redshift', 'ETL', 'Data Modeling']
    }
  ],

  // SOPORTE TÉCNICO TI
  'it-support': [
    {
      id: 'helpdesk',
      name: 'Help Desk',
      description: 'Soporte al usuario, troubleshooting, tickets',
      skills: ['Ticketing Systems', 'Windows', 'MacOS', 'Remote Support']
    },
    {
      id: 'desktop-support',
      name: 'Soporte de Escritorio',
      description: 'Instalación, mantenimiento, configuración de equipos',
      skills: ['Hardware', 'Software Installation', 'Active Directory', 'Group Policy']
    },
    {
      id: 'service-desk',
      name: 'Service Desk',
      description: 'ITIL, gestión de servicios, ITSM',
      skills: ['ITIL', 'ServiceNow', 'Incident Management', 'ITSM']
    }
  ],

  // DEVOPS (Técnico)
  'devops': [
    {
      id: 'ci-cd',
      name: 'CI/CD y Automatización',
      description: 'Integración y despliegue continuo, pipelines',
      skills: ['Jenkins', 'GitHub Actions', 'GitLab CI', 'CircleCI']
    },
    {
      id: 'containers',
      name: 'Contenedores y Orquestación',
      description: 'Docker, Kubernetes, microservicios',
      skills: ['Docker', 'Kubernetes', 'Helm', 'Container Registry']
    },
    {
      id: 'iac',
      name: 'Infrastructure as Code',
      description: 'Terraform, Ansible, automatización de infraestructura',
      skills: ['Terraform', 'Ansible', 'CloudFormation', 'IaC']
    }
  ],

  // ========== INGENIERÍAS ==========

  // INGENIERÍA MECÁNICA
  'mechanical-eng': [
    {
      id: 'cad-design',
      name: 'Diseño CAD/CAM',
      description: 'Diseño asistido por computadora, manufactura',
      skills: ['AutoCAD', 'SolidWorks', 'CATIA', 'CAM']
    },
    {
      id: 'thermodynamics',
      name: 'Térmica y Fluidos',
      description: 'Termodinámica, mecánica de fluidos, HVAC',
      skills: ['Termodinámica', 'Fluidos', 'HVAC Design', 'CFD']
    },
    {
      id: 'manufacturing',
      name: 'Manufactura',
      description: 'Procesos de manufactura, automatización industrial',
      skills: ['CNC', 'Manufactura', 'Automatización', 'Lean Manufacturing']
    }
  ],

  // INGENIERÍA ELÉCTRICA
  'electrical-eng': [
    {
      id: 'power-systems',
      name: 'Sistemas de Potencia',
      description: 'Generación, transmisión y distribución de energía',
      skills: ['Power Systems', 'Subestaciones', 'Protecciones', 'SCADA']
    },
    {
      id: 'electronics',
      name: 'Electrónica',
      description: 'Circuitos electrónicos, microcontroladores, embedded systems',
      skills: ['Microcontroladores', 'PCB Design', 'Embedded Systems', 'Arduino']
    },
    {
      id: 'automation',
      name: 'Automatización y Control',
      description: 'PLCs, sistemas de control, instrumentación',
      skills: ['PLC', 'SCADA', 'Control de Procesos', 'Instrumentación']
    }
  ],

  // INGENIERÍA INDUSTRIAL
  'industrial-eng': [
    {
      id: 'operations',
      name: 'Gestión de Operaciones',
      description: 'Optimización de procesos, cadena de suministro',
      skills: ['Lean Six Sigma', 'Supply Chain', 'Planificación', 'Logística']
    },
    {
      id: 'quality',
      name: 'Calidad y Mejora Continua',
      description: 'Control de calidad, ISO, Six Sigma',
      skills: ['Six Sigma', 'ISO 9001', 'Control de Calidad', 'Mejora Continua']
    },
    {
      id: 'production',
      name: 'Producción',
      description: 'Planificación de producción, manufactura esbelta',
      skills: ['Lean Manufacturing', 'Kaizen', 'JIT', 'Production Planning']
    }
  ],

  // INGENIERÍA QUÍMICA
  'chemical-eng': [
    {
      id: 'process-design',
      name: 'Diseño de Procesos',
      description: 'Diseño de plantas químicas, simulación de procesos',
      skills: ['Aspen HYSYS', 'Process Design', 'Simulación', 'P&ID']
    },
    {
      id: 'petrochemical',
      name: 'Petroquímica',
      description: 'Refinación, petróleo, gas natural',
      skills: ['Refinación', 'Petroquímica', 'Oil & Gas', 'Procesos Downstream']
    },
    {
      id: 'pharmaceutical',
      name: 'Farmacéutica',
      description: 'Producción farmacéutica, biotecnología industrial',
      skills: ['GMP', 'Producción Farmacéutica', 'Validación', 'Bioprocessing']
    }
  ],

  // INGENIERÍA AMBIENTAL
  'environmental-eng': [
    {
      id: 'water-treatment',
      name: 'Tratamiento de Aguas',
      description: 'Potabilización, tratamiento de aguas residuales',
      skills: ['Tratamiento de Aguas', 'PTAR', 'Potabilización', 'Calidad del Agua']
    },
    {
      id: 'waste-management',
      name: 'Gestión de Residuos',
      description: 'Residuos sólidos, peligrosos, reciclaje',
      skills: ['Gestión de Residuos', 'Reciclaje', 'Economía Circular', 'Residuos Peligrosos']
    },
    {
      id: 'environmental-assessment',
      name: 'Evaluación Ambiental',
      description: 'Estudios de impacto ambiental, consultoría',
      skills: ['EIA', 'Monitoreo Ambiental', 'Legislación Ambiental', 'Consultoría']
    }
  ],

  // INGENIERÍA DE PETRÓLEO
  'petroleum-eng': [
    {
      id: 'drilling',
      name: 'Perforación',
      description: 'Diseño y operación de pozos, perforación direccional',
      skills: ['Drilling Engineering', 'Well Design', 'Mud Engineering', 'Directional Drilling']
    },
    {
      id: 'reservoir',
      name: 'Ingeniería de Yacimientos',
      description: 'Caracterización de yacimientos, simulación',
      skills: ['Reservoir Engineering', 'Simulación', 'Petrofísica', 'Recovery Methods']
    },
    {
      id: 'production',
      name: 'Producción',
      description: 'Optimización de producción, facilidades',
      skills: ['Production Engineering', 'Facilidades', 'Optimización', 'Well Testing']
    }
  ],

  // INGENIERÍA AEROESPACIAL
  'aerospace-eng': [
    {
      id: 'aerodynamics',
      name: 'Aerodinámica',
      description: 'Diseño aerodinámico, CFD, túneles de viento',
      skills: ['Aerodinámica', 'CFD', 'Wind Tunnel', 'Flight Mechanics']
    },
    {
      id: 'propulsion',
      name: 'Propulsión',
      description: 'Motores de aeronaves, turbinas, cohetes',
      skills: ['Propulsion Systems', 'Jet Engines', 'Rocket Propulsion', 'Combustion']
    },
    {
      id: 'spacecraft',
      name: 'Sistemas Espaciales',
      description: 'Satélites, naves espaciales, órbitas',
      skills: ['Spacecraft Design', 'Orbital Mechanics', 'Satellite Systems', 'Space Mission Design']
    }
  ],

  // TÉCNICO EN ELECTRÓNICA
  'electronics-tech': [
    {
      id: 'consumer-electronics',
      name: 'Electrónica de Consumo',
      description: 'Reparación y mantenimiento de equipos electrónicos',
      skills: ['Reparación', 'Diagnóstico', 'Soldadura', 'Multímetro']
    },
    {
      id: 'industrial-electronics',
      name: 'Electrónica Industrial',
      description: 'Mantenimiento de sistemas industriales, variadores',
      skills: ['Variadores de Frecuencia', 'Sensores', 'Automatización', 'PLC']
    },
    {
      id: 'telecommunications',
      name: 'Telecomunicaciones',
      description: 'Instalación y mantenimiento de sistemas de comunicación',
      skills: ['Fibra Óptica', 'Radioenlaces', 'Antenas', 'RF']
    }
  ],

  // TÉCNICO EN MECÁNICA
  'mechanics-tech': [
    {
      id: 'automotive',
      name: 'Mecánica Automotriz',
      description: 'Mantenimiento y reparación de vehículos',
      skills: ['Diagnóstico Automotriz', 'Motor', 'Transmisión', 'Scanner']
    },
    {
      id: 'industrial-mechanics',
      name: 'Mecánica Industrial',
      description: 'Mantenimiento de maquinaria industrial',
      skills: ['Mantenimiento Preventivo', 'Maquinaria', 'Lubricación', 'Alineamiento']
    },
    {
      id: 'hydraulics',
      name: 'Hidráulica y Neumática',
      description: 'Sistemas hidráulicos y neumáticos',
      skills: ['Hidráulica', 'Neumática', 'Válvulas', 'Circuitos']
    }
  ],

  // TÉCNICO EN MANTENIMIENTO INDUSTRIAL
  'maintenance-tech': [
    {
      id: 'predictive',
      name: 'Mantenimiento Predictivo',
      description: 'Análisis de vibraciones, termografía, ultrasonido',
      skills: ['Análisis de Vibraciones', 'Termografía', 'Ultrasonido', 'Predictivo']
    },
    {
      id: 'preventive',
      name: 'Mantenimiento Preventivo',
      description: 'Planificación y ejecución de mantenimiento programado',
      skills: ['Planificación', 'Lubricación', 'Inspección', 'TPM']
    },
    {
      id: 'electrical-maint',
      name: 'Mantenimiento Eléctrico',
      description: 'Mantenimiento de sistemas eléctricos industriales',
      skills: ['Sistemas Eléctricos', 'Motores', 'Tableros', 'Protecciones']
    }
  ],

  // ========== SALUD Y MEDICINA ==========

  // ODONTOLOGÍA
  'dentistry': [
    {
      id: 'orthodontics',
      name: 'Ortodoncia',
      description: 'Corrección de maloclusiones, brackets, alineadores',
      skills: ['Brackets', 'Invisalign', 'Cefalometría', 'Diagnóstico Ortodóncico']
    },
    {
      id: 'endodontics',
      name: 'Endodoncia',
      description: 'Tratamiento de conductos, pulpa dental',
      skills: ['Tratamiento de Conductos', 'Endodoncia Rotatoria', 'Obturación', 'Microscopía']
    },
    {
      id: 'oral-surgery',
      name: 'Cirugía Oral',
      description: 'Extracciones, implantes, cirugía maxilofacial',
      skills: ['Extracciones', 'Implantes', 'Cirugía de Terceros Molares', 'Implantología']
    }
  ],

  // FARMACIA
  'pharmacy': [
    {
      id: 'clinical-pharmacy',
      name: 'Farmacia Clínica',
      description: 'Atención farmacéutica, seguimiento farmacoterapéutico',
      skills: ['Atención Farmacéutica', 'Farmacovigilancia', 'Farmacoterapia', 'Conciliación']
    },
    {
      id: 'hospital-pharmacy',
      name: 'Farmacia Hospitalaria',
      description: 'Gestión de medicamentos en hospitales, nutrición parenteral',
      skills: ['Gestión Hospitalaria', 'Mezclas IV', 'Nutrición Parenteral', 'Oncológicos']
    },
    {
      id: 'pharmaceutical-industry',
      name: 'Industria Farmacéutica',
      description: 'Desarrollo de medicamentos, control de calidad, regulación',
      skills: ['GMP', 'Control de Calidad', 'Desarrollo Farmacéutico', 'Regulación']
    }
  ],

  // NUTRICIÓN
  'nutrition': [
    {
      id: 'clinical-nutrition',
      name: 'Nutrición Clínica',
      description: 'Nutrición terapéutica, dietoterapia, hospital',
      skills: ['Dietoterapia', 'Evaluación Nutricional', 'Nutrición Enteral', 'Soporte Nutricional']
    },
    {
      id: 'sports-nutrition',
      name: 'Nutrición Deportiva',
      description: 'Nutrición para atletas, suplementación, rendimiento',
      skills: ['Nutrición Deportiva', 'Suplementación', 'Periodización Nutricional', 'Body Composition']
    },
    {
      id: 'public-health-nutrition',
      name: 'Nutrición en Salud Pública',
      description: 'Programas comunitarios, educación nutricional',
      skills: ['Educación Nutricional', 'Programas Comunitarios', 'Epidemiología Nutricional', 'Políticas']
    }
  ],

  // FISIOTERAPIA
  'physical-therapy': [
    {
      id: 'orthopedic',
      name: 'Fisioterapia Ortopédica',
      description: 'Lesiones musculoesqueléticas, post-cirugía',
      skills: ['Terapia Manual', 'Rehabilitación Ortopédica', 'Lesiones Deportivas', 'Post-Quirúrgico']
    },
    {
      id: 'neurological',
      name: 'Fisioterapia Neurológica',
      description: 'Rehabilitación neurológica, ACV, parálisis',
      skills: ['Neurohabilitación', 'Bobath', 'Vojta', 'Rehabilitación de ACV']
    },
    {
      id: 'sports',
      name: 'Fisioterapia Deportiva',
      description: 'Prevención y tratamiento de lesiones deportivas',
      skills: ['Lesiones Deportivas', 'Vendaje', 'Readaptación', 'Prevención']
    }
  ],

  // TECNOLOGÍA MÉDICA
  'medical-tech': [
    {
      id: 'laboratory',
      name: 'Laboratorio Clínico',
      description: 'Análisis clínicos, hematología, microbiología',
      skills: ['Hematología', 'Microbiología', 'Bioquímica Clínica', 'Inmunología']
    },
    {
      id: 'radiology',
      name: 'Radiología e Imagenología',
      description: 'Rayos X, TAC, resonancia magnética',
      skills: ['Rayos X', 'TAC', 'Resonancia Magnética', 'Ecografía']
    },
    {
      id: 'respiratory',
      name: 'Terapia Respiratoria',
      description: 'Ventilación mecánica, gases arteriales, rehabilitación pulmonar',
      skills: ['Ventilación Mecánica', 'Gases Arteriales', 'Espirometría', 'Oxigenoterapia']
    }
  ],

  // TÉCNICO EN ENFERMERÍA
  'nursing-tech': [
    {
      id: 'emergency',
      name: 'Urgencias',
      description: 'Atención de emergencias, triaje, primeros auxilios',
      skills: ['RCP', 'Triaje', 'Primeros Auxilios', 'Atención de Urgencias']
    },
    {
      id: 'geriatric',
      name: 'Geriatría',
      description: 'Cuidado del adulto mayor, enfermería geriátrica',
      skills: ['Cuidado Geriátrico', 'Movilización', 'Úlceras por Presión', 'Medicación']
    },
    {
      id: 'pediatric',
      name: 'Pediatría',
      description: 'Cuidado de niños y lactantes',
      skills: ['Pediatría', 'Vacunación', 'Lactancia', 'Control de Niño Sano']
    }
  ],

  // TÉCNICO EN RADIOLOGÍA
  'radiology-tech': [
    {
      id: 'diagnostic',
      name: 'Radiología Diagnóstica',
      description: 'Rayos X convencionales, estudios radiológicos',
      skills: ['Rayos X', 'Posicionamiento', 'Protección Radiológica', 'Técnica Radiológica']
    },
    {
      id: 'ct-scan',
      name: 'Tomografía Computarizada',
      description: 'Operación de equipos TAC, protocolos de estudio',
      skills: ['TAC', 'Protocolos', 'Contraste', 'Post-Procesamiento']
    },
    {
      id: 'interventional',
      name: 'Radiología Intervencionista',
      description: 'Procedimientos guiados por imagen',
      skills: ['Fluoroscopía', 'Angiografía', 'Procedimientos Guiados', 'Asistencia Quirúrgica']
    }
  ],

  // TÉCNICO DE LABORATORIO CLÍNICO
  'lab-tech': [
    {
      id: 'hematology',
      name: 'Hematología',
      description: 'Análisis de sangre, hemogramas, coagulación',
      skills: ['Hemograma', 'Coagulación', 'Morfología Celular', 'Hematocrito']
    },
    {
      id: 'clinical-chemistry',
      name: 'Química Clínica',
      description: 'Análisis bioquímicos, glucosa, perfil lipídico',
      skills: ['Bioquímica', 'Glucosa', 'Perfil Lipídico', 'Función Renal']
    },
    {
      id: 'microbiology-lab',
      name: 'Microbiología',
      description: 'Cultivos, antibiogramas, identificación bacteriana',
      skills: ['Cultivos', 'Antibiograma', 'Tinción de Gram', 'Identificación Bacteriana']
    }
  ],

  // TÉCNICO EN FARMACIA
  'pharmacy-tech': [
    {
      id: 'retail-pharmacy',
      name: 'Farmacia Comunitaria',
      description: 'Dispensación, atención al público, gestión de stock',
      skills: ['Dispensación', 'Atención al Cliente', 'Gestión de Stock', 'Facturación']
    },
    {
      id: 'hospital-pharm-tech',
      name: 'Farmacia Hospitalaria',
      description: 'Preparación de dosis, unidosis, gestión hospitalaria',
      skills: ['Unidosis', 'Preparación de Mezclas', 'Kardex', 'Gestión Hospitalaria']
    },
    {
      id: 'pharma-compounding',
      name: 'Formulación Magistral',
      description: 'Preparaciones magistrales, formulación',
      skills: ['Formulación', 'Cápsulas', 'Cremas', 'Preparaciones Magistrales']
    }
  ],

  // ========== NEGOCIOS Y ADMINISTRACIÓN ==========

  // CONTABILIDAD
  'accounting': [
    {
      id: 'financial-accounting',
      name: 'Contabilidad Financiera',
      description: 'Estados financieros, NIIF, contabilidad general',
      skills: ['NIIF', 'Estados Financieros', 'Asientos Contables', 'Balance General']
    },
    {
      id: 'tax-accounting',
      name: 'Contabilidad Tributaria',
      description: 'Impuestos, declaraciones, planificación fiscal',
      skills: ['Impuesto a la Renta', 'IVA', 'Declaraciones', 'Planificación Fiscal']
    },
    {
      id: 'auditing',
      name: 'Auditoría',
      description: 'Auditoría interna, externa, forense',
      skills: ['Auditoría Financiera', 'NIA', 'Control Interno', 'Auditoría Forense']
    }
  ],

  // ECONOMÍA
  'economics': [
    {
      id: 'macroeconomics',
      name: 'Macroeconomía',
      description: 'Política económica, análisis macroeconómico',
      skills: ['Política Monetaria', 'Política Fiscal', 'Indicadores Macro', 'Modelos Económicos']
    },
    {
      id: 'econometrics',
      name: 'Econometría',
      description: 'Modelado económico, estadística aplicada',
      skills: ['Econometría', 'Stata', 'R', 'Series de Tiempo']
    },
    {
      id: 'development-economics',
      name: 'Economía del Desarrollo',
      description: 'Desarrollo económico, políticas públicas',
      skills: ['Desarrollo Económico', 'Políticas Públicas', 'Pobreza', 'Desigualdad']
    }
  ],

  // FINANZAS
  'finance': [
    {
      id: 'corporate-finance',
      name: 'Finanzas Corporativas',
      description: 'Valoración, fusiones, adquisiciones, inversiones',
      skills: ['Valoración de Empresas', 'M&A', 'Estructura de Capital', 'Inversiones']
    },
    {
      id: 'investment-banking',
      name: 'Banca de Inversión',
      description: 'Mercados financieros, trading, derivados',
      skills: ['Trading', 'Derivados', 'Mercados Financieros', 'Análisis Técnico']
    },
    {
      id: 'risk-management',
      name: 'Gestión de Riesgos',
      description: 'Riesgos financieros, credit risk, market risk',
      skills: ['Gestión de Riesgos', 'VaR', 'Credit Risk', 'Compliance']
    }
  ],

  // MARKETING
  'marketing': [
    {
      id: 'digital-mkt',
      name: 'Marketing Digital',
      description: 'SEO, SEM, redes sociales, analytics',
      skills: ['SEO', 'Google Ads', 'Meta Ads', 'Google Analytics']
    },
    {
      id: 'brand-management',
      name: 'Gestión de Marca',
      description: 'Branding, posicionamiento, estrategia de marca',
      skills: ['Branding', 'Posicionamiento', 'Brand Equity', 'Estrategia de Marca']
    },
    {
      id: 'market-research',
      name: 'Investigación de Mercados',
      description: 'Estudios de mercado, análisis del consumidor',
      skills: ['Investigación de Mercados', 'SPSS', 'Focus Groups', 'Análisis del Consumidor']
    }
  ],

  // GESTIÓN DE RECURSOS HUMANOS
  'hr-management': [
    {
      id: 'talent-acquisition',
      name: 'Atracción de Talento',
      description: 'Reclutamiento, selección, onboarding',
      skills: ['Reclutamiento', 'Selección', 'Onboarding', 'Employer Branding']
    },
    {
      id: 'compensation',
      name: 'Compensaciones y Beneficios',
      description: 'Diseño de estructuras salariales, beneficios',
      skills: ['Compensaciones', 'Beneficios', 'Benchmarking Salarial', 'Variable Pay']
    },
    {
      id: 'organizational-dev',
      name: 'Desarrollo Organizacional',
      description: 'Cultura organizacional, cambio organizacional',
      skills: ['Desarrollo Organizacional', 'Gestión del Cambio', 'Cultura', 'OKRs']
    }
  ],

  // NEGOCIOS INTERNACIONALES
  'international-business': [
    {
      id: 'export-import',
      name: 'Exportación e Importación',
      description: 'Comercio exterior, logística internacional',
      skills: ['INCOTERMS', 'Aduanas', 'Logística Internacional', 'Comercio Exterior']
    },
    {
      id: 'global-marketing',
      name: 'Marketing Global',
      description: 'Marketing internacional, expansión global',
      skills: ['Marketing Internacional', 'Entry Modes', 'Adaptación Cultural', 'Global Branding']
    },
    {
      id: 'international-finance',
      name: 'Finanzas Internacionales',
      description: 'Mercados de divisas, financiamiento internacional',
      skills: ['Forex', 'Cobertura de Riesgos', 'Financiamiento Internacional', 'Trade Finance']
    }
  ],

  // TÉCNICO EN CONTABILIDAD
  'accounting-tech': [
    {
      id: 'bookkeeping',
      name: 'Contabilidad General',
      description: 'Registro contable, libros contables, conciliaciones',
      skills: ['Asientos Contables', 'Libro Diario', 'Conciliaciones', 'Software Contable']
    },
    {
      id: 'payroll',
      name: 'Nóminas y Planillas',
      description: 'Cálculo de planillas, beneficios sociales',
      skills: ['Planillas', 'CTS', 'Gratificaciones', 'Vacaciones']
    },
    {
      id: 'tax-assist',
      name: 'Asistencia Tributaria',
      description: 'Declaraciones de impuestos, registros tributarios',
      skills: ['Declaraciones', 'SUNAT', 'Libros Electrónicos', 'PDT']
    }
  ],

  // ASISTENTE ADMINISTRATIVO
  'admin-assistant': [
    {
      id: 'office-management',
      name: 'Gestión de Oficina',
      description: 'Organización de oficina, agenda, coordinación',
      skills: ['MS Office', 'Agenda', 'Archivo', 'Coordinación']
    },
    {
      id: 'executive-assist',
      name: 'Asistencia Ejecutiva',
      description: 'Apoyo a gerencia, gestión de viajes, eventos',
      skills: ['Asistencia Ejecutiva', 'Gestión de Viajes', 'Eventos', 'Correspondencia']
    },
    {
      id: 'customer-service',
      name: 'Atención al Cliente',
      description: 'Servicio al cliente, recepción, call center',
      skills: ['Atención al Cliente', 'CRM', 'Recepción', 'Servicio']
    }
  ],

  // TÉCNICO EN VENTAS
  'sales-tech': [
    {
      id: 'retail-sales',
      name: 'Ventas al Por Menor',
      description: 'Ventas en tienda, punto de venta, merchandising',
      skills: ['Técnicas de Venta', 'POS', 'Merchandising', 'Atención al Cliente']
    },
    {
      id: 'b2b-sales',
      name: 'Ventas B2B',
      description: 'Ventas empresariales, prospección, negociación',
      skills: ['Prospección', 'Negociación', 'CRM', 'Ventas Consultivas']
    },
    {
      id: 'telemarketing',
      name: 'Televentas',
      description: 'Ventas telefónicas, call center, seguimiento',
      skills: ['Televentas', 'Call Center', 'Scripts de Venta', 'Seguimiento']
    }
  ],

  // ========== DISEÑO Y ARTE ==========

  // DISEÑO INDUSTRIAL
  'industrial-design': [
    {
      id: 'product-design',
      name: 'Diseño de Productos',
      description: 'Diseño de productos de consumo, prototipado',
      skills: ['Diseño de Productos', 'SolidWorks', 'Prototipado', 'Ergonomía']
    },
    {
      id: 'automotive-design',
      name: 'Diseño Automotriz',
      description: 'Diseño de vehículos, modelado 3D',
      skills: ['Diseño Automotriz', 'Alias', 'Clay Modeling', 'Surface Modeling']
    },
    {
      id: 'furniture-design',
      name: 'Diseño de Mobiliario',
      description: 'Diseño de muebles, carpintería, producción',
      skills: ['Diseño de Muebles', 'Carpintería', 'Materiales', 'Producción']
    }
  ],

  // DISEÑO DE MODAS
  'fashion-design': [
    {
      id: 'haute-couture',
      name: 'Alta Costura',
      description: 'Diseño de alta costura, patronaje avanzado',
      skills: ['Alta Costura', 'Patronaje', 'Drapeado', 'Confección']
    },
    {
      id: 'ready-to-wear',
      name: 'Prêt-à-Porter',
      description: 'Diseño de colecciones listas para usar',
      skills: ['Colecciones', 'Producción', 'Tendencias', 'Merchandising']
    },
    {
      id: 'fashion-styling',
      name: 'Estilismo de Moda',
      description: 'Styling, producción de moda, editorial',
      skills: ['Styling', 'Producción Editorial', 'Personal Shopper', 'Tendencias']
    }
  ],

  // DISEÑO DE INTERIORES
  'interior-design': [
    {
      id: 'residential-interiors',
      name: 'Interiorismo Residencial',
      description: 'Diseño de interiores para viviendas',
      skills: ['Diseño Residencial', 'Mobiliario', 'Iluminación', 'Renders']
    },
    {
      id: 'commercial-interiors',
      name: 'Interiorismo Comercial',
      description: 'Diseño de espacios comerciales, retail',
      skills: ['Retail Design', 'Espacios Comerciales', 'Visual Merchandising', 'Señalética']
    },
    {
      id: 'hospitality-design',
      name: 'Diseño Hotelero',
      description: 'Diseño de hoteles, restaurantes, hospitalidad',
      skills: ['Diseño Hotelero', 'Restaurantes', 'Espacios Públicos', 'FF&E']
    }
  ],

  // BELLAS ARTES
  'fine-arts': [
    {
      id: 'painting',
      name: 'Pintura',
      description: 'Técnicas de pintura, óleo, acrílico, acuarela',
      skills: ['Óleo', 'Acrílico', 'Acuarela', 'Composición']
    },
    {
      id: 'sculpture',
      name: 'Escultura',
      description: 'Escultura en diversos materiales, instalaciones',
      skills: ['Modelado', 'Talla', 'Fundición', 'Instalaciones']
    },
    {
      id: 'printmaking',
      name: 'Grabado',
      description: 'Técnicas de grabado, serigrafía, litografía',
      skills: ['Grabado', 'Serigrafía', 'Litografía', 'Impresión']
    }
  ],

  // DISEÑO UX/UI
  'ux-ui-design': [
    {
      id: 'ux-research',
      name: 'UX Research',
      description: 'Investigación de usuarios, testing, usabilidad',
      skills: ['User Research', 'Usability Testing', 'Entrevistas', 'User Personas']
    },
    {
      id: 'ui-design',
      name: 'UI Design',
      description: 'Diseño de interfaces, design systems',
      skills: ['Figma', 'Design Systems', 'Prototyping', 'Visual Design']
    },
    {
      id: 'interaction-design',
      name: 'Diseño de Interacción',
      description: 'Microinteracciones, animaciones, flujos',
      skills: ['Interaction Design', 'Prototyping', 'After Effects', 'Microinteractions']
    }
  ],

  // FOTOGRAFÍA
  'photography': [
    {
      id: 'portrait',
      name: 'Fotografía de Retrato',
      description: 'Retratos, fotografía de estudio, iluminación',
      skills: ['Retrato', 'Iluminación de Estudio', 'Posing', 'Edición']
    },
    {
      id: 'commercial',
      name: 'Fotografía Comercial',
      description: 'Fotografía de productos, publicidad, moda',
      skills: ['Fotografía de Producto', 'Publicidad', 'Still Life', 'Fotografía de Moda']
    },
    {
      id: 'photojournalism',
      name: 'Fotoperiodismo',
      description: 'Fotografía documental, periodística, eventos',
      skills: ['Fotoperiodismo', 'Documental', 'Eventos', 'Reportaje']
    }
  ],

  // EDICIÓN DE VIDEO
  'video-editing': [
    {
      id: 'post-production',
      name: 'Postproducción',
      description: 'Edición, color grading, finalización',
      skills: ['Premiere Pro', 'DaVinci Resolve', 'Color Grading', 'Audio Post']
    },
    {
      id: 'motion-graphics',
      name: 'Motion Graphics',
      description: 'Animación de gráficos, efectos visuales',
      skills: ['After Effects', 'Motion Graphics', '2D Animation', 'VFX']
    },
    {
      id: 'video-production',
      name: 'Producción de Video',
      description: 'Producción audiovisual, dirección, cinematografía',
      skills: ['Producción', 'Cinematografía', 'Dirección', 'Iluminación']
    }
  ],

  // ANIMACIÓN DIGITAL
  'animation': [
    {
      id: '3d-animation',
      name: 'Animación 3D',
      description: 'Modelado, rigging, animación 3D',
      skills: ['Maya', 'Blender', 'Rigging', 'Character Animation']
    },
    {
      id: '2d-animation',
      name: 'Animación 2D',
      description: 'Animación tradicional, frame by frame',
      skills: ['Toon Boom', 'Animate', 'Frame by Frame', 'Character Design']
    },
    {
      id: 'vfx',
      name: 'Efectos Visuales',
      description: 'VFX, composición, efectos especiales',
      skills: ['Nuke', 'Houdini', 'Compositing', 'Particle Systems']
    }
  ],

  // ========== EDUCACIÓN ==========

  // EDUCACIÓN SECUNDARIA
  'secondary-education': [
    {
      id: 'math-teaching',
      name: 'Enseñanza de Matemáticas',
      description: 'Didáctica de matemáticas, álgebra, geometría',
      skills: ['Didáctica Matemática', 'Álgebra', 'Geometría', 'Resolución de Problemas']
    },
    {
      id: 'science-teaching',
      name: 'Enseñanza de Ciencias',
      description: 'Biología, química, física, laboratorio',
      skills: ['Ciencias Naturales', 'Laboratorio', 'Método Científico', 'STEM']
    },
    {
      id: 'language-teaching',
      name: 'Enseñanza de Lengua',
      description: 'Lengua y literatura, redacción, lectura crítica',
      skills: ['Lengua', 'Literatura', 'Redacción', 'Lectura Crítica']
    }
  ],

  // EDUCACIÓN ESPECIAL
  'special-education': [
    {
      id: 'learning-disabilities',
      name: 'Dificultades de Aprendizaje',
      description: 'Dislexia, discalculia, TDAH, intervención',
      skills: ['Dislexia', 'Discalculia', 'TDAH', 'Intervención Psicopedagógica']
    },
    {
      id: 'autism',
      name: 'Trastorno del Espectro Autista',
      description: 'TEA, métodos ABA, TEACCH, comunicación',
      skills: ['TEA', 'ABA', 'TEACCH', 'Comunicación Aumentativa']
    },
    {
      id: 'intellectual-disability',
      name: 'Discapacidad Intelectual',
      description: 'Intervención en discapacidad intelectual, autonomía',
      skills: ['Discapacidad Intelectual', 'Habilidades Adaptativas', 'Autonomía', 'Inclusión']
    }
  ],

  // EDUCACIÓN INICIAL
  'early-childhood': [
    {
      id: 'infant-education',
      name: 'Educación de 0-3 años',
      description: 'Estimulación temprana, desarrollo infantil',
      skills: ['Estimulación Temprana', 'Desarrollo Infantil', 'Juego', 'Apego']
    },
    {
      id: 'preschool',
      name: 'Educación Preescolar',
      description: 'Preescolar 3-5 años, lectoescritura inicial',
      skills: ['Preescolar', 'Lectoescritura Inicial', 'Matemáticas Iniciales', 'Socialización']
    },
    {
      id: 'play-based',
      name: 'Educación Basada en Juego',
      description: 'Metodologías lúdicas, Montessori, Reggio Emilia',
      skills: ['Montessori', 'Reggio Emilia', 'Juego', 'Aprendizaje Lúdico']
    }
  ],

  // PEDAGOGÍA
  'pedagogy': [
    {
      id: 'curriculum-design',
      name: 'Diseño Curricular',
      description: 'Diseño de programas educativos, currículo',
      skills: ['Diseño Curricular', 'Programación', 'Evaluación', 'Competencias']
    },
    {
      id: 'educational-tech',
      name: 'Tecnología Educativa',
      description: 'E-learning, plataformas, recursos digitales',
      skills: ['E-learning', 'Moodle', 'Recursos Digitales', 'Gamificación']
    },
    {
      id: 'educational-management',
      name: 'Gestión Educativa',
      description: 'Dirección de instituciones educativas, liderazgo',
      skills: ['Gestión Educativa', 'Liderazgo', 'Administración Escolar', 'Calidad Educativa']
    }
  ],

  // TÉCNICO EN DOCENCIA
  'teaching-tech': [
    {
      id: 'classroom-assistant',
      name: 'Asistente de Aula',
      description: 'Apoyo en aula, actividades, materiales',
      skills: ['Apoyo Pedagógico', 'Actividades', 'Materiales Didácticos', 'Disciplina']
    },
    {
      id: 'early-childhood-assistant',
      name: 'Asistente de Educación Inicial',
      description: 'Apoyo en inicial, cuidado, actividades lúdicas',
      skills: ['Cuidado Infantil', 'Actividades Lúdicas', 'Higiene', 'Seguridad']
    },
    {
      id: 'special-ed-assistant',
      name: 'Asistente de Educación Especial',
      description: 'Apoyo a estudiantes con NEE',
      skills: ['NEE', 'Apoyo Individualizado', 'Adaptaciones', 'Inclusión']
    }
  ],

  // ========== DERECHO Y CIENCIAS SOCIALES ==========

  // CIENCIAS POLÍTICAS
  'political-science': [
    {
      id: 'public-policy',
      name: 'Políticas Públicas',
      description: 'Análisis y diseño de políticas públicas',
      skills: ['Análisis de Políticas', 'Diseño de Políticas', 'Evaluación', 'Gobierno']
    },
    {
      id: 'international-politics',
      name: 'Relaciones Internacionales',
      description: 'Política internacional, diplomacia, geopolítica',
      skills: ['Relaciones Internacionales', 'Diplomacia', 'Geopolítica', 'ONU']
    },
    {
      id: 'political-consulting',
      name: 'Consultoría Política',
      description: 'Campañas, estrategia política, comunicación',
      skills: ['Campañas', 'Estrategia Política', 'Opinión Pública', 'Marketing Político']
    }
  ],

  // SOCIOLOGÍA
  'sociology': [
    {
      id: 'social-research',
      name: 'Investigación Social',
      description: 'Métodos cualitativos y cuantitativos, encuestas',
      skills: ['Métodos Cualitativos', 'Métodos Cuantitativos', 'SPSS', 'Encuestas']
    },
    {
      id: 'urban-sociology',
      name: 'Sociología Urbana',
      description: 'Estudios urbanos, desarrollo comunitario',
      skills: ['Sociología Urbana', 'Desarrollo Comunitario', 'Planificación', 'Segregación']
    },
    {
      id: 'gender-studies',
      name: 'Estudios de Género',
      description: 'Género, equidad, políticas de igualdad',
      skills: ['Estudios de Género', 'Equidad', 'Políticas de Igualdad', 'Violencia de Género']
    }
  ],

  // TRABAJO SOCIAL
  'social-work': [
    {
      id: 'clinical-social-work',
      name: 'Trabajo Social Clínico',
      description: 'Intervención individual, familiar, terapia',
      skills: ['Intervención Familiar', 'Terapia', 'Casos Individuales', 'Violencia']
    },
    {
      id: 'community-work',
      name: 'Trabajo Comunitario',
      description: 'Desarrollo comunitario, proyectos sociales',
      skills: ['Desarrollo Comunitario', 'Proyectos Sociales', 'Participación', 'Organización']
    },
    {
      id: 'social-policy',
      name: 'Políticas Sociales',
      description: 'Programas sociales, evaluación, gestión',
      skills: ['Programas Sociales', 'Evaluación Social', 'Gestión Social', 'ONG']
    }
  ],

  // RELACIONES INTERNACIONALES
  'international-relations': [
    {
      id: 'diplomacy',
      name: 'Diplomacia',
      description: 'Servicio diplomático, negociaciones internacionales',
      skills: ['Diplomacia', 'Negociación', 'Protocolo', 'Derecho Internacional']
    },
    {
      id: 'international-trade',
      name: 'Comercio Internacional',
      description: 'Negociaciones comerciales, OMC, acuerdos',
      skills: ['Comercio Internacional', 'OMC', 'Acuerdos Comerciales', 'Aduanas']
    },
    {
      id: 'international-organizations',
      name: 'Organismos Internacionales',
      description: 'Trabajo en ONU, ONG internacionales, cooperación',
      skills: ['ONU', 'ONG Internacionales', 'Cooperación', 'Derechos Humanos']
    }
  ],

  // ASISTENTE LEGAL
  'legal-assistant': [
    {
      id: 'litigation-support',
      name: 'Apoyo a Litigación',
      description: 'Apoyo en juicios, documentos legales, expedientes',
      skills: ['Expedientes', 'Demandas', 'Escritos', 'Notificaciones']
    },
    {
      id: 'corporate-legal',
      name: 'Legal Corporativo',
      description: 'Apoyo en derecho corporativo, contratos',
      skills: ['Contratos', 'Sociedades', 'Registros Públicos', 'Minutas']
    },
    {
      id: 'legal-research',
      name: 'Investigación Legal',
      description: 'Investigación jurídica, jurisprudencia, doctrina',
      skills: ['Investigación Jurídica', 'Jurisprudencia', 'Doctrina', 'Bases Legales']
    }
  ],

  // ========== COMUNICACIÓN Y MEDIOS ==========

  // PERIODISMO
  'journalism': [
    {
      id: 'investigative',
      name: 'Periodismo de Investigación',
      description: 'Investigación periodística, reportajes profundos',
      skills: ['Investigación', 'Reportajes', 'Fuentes', 'Verificación']
    },
    {
      id: 'digital-journalism',
      name: 'Periodismo Digital',
      description: 'Medios digitales, redes sociales, multimedia',
      skills: ['Periodismo Digital', 'Redes Sociales', 'SEO Periodístico', 'Multimedia']
    },
    {
      id: 'sports-journalism',
      name: 'Periodismo Deportivo',
      description: 'Cobertura deportiva, narración, análisis',
      skills: ['Cobertura Deportiva', 'Narración', 'Análisis Deportivo', 'Transmisiones']
    }
  ],

  // COMUNICACIÓN SOCIAL
  'communication': [
    {
      id: 'corporate-comm',
      name: 'Comunicación Corporativa',
      description: 'Comunicación interna, externa, crisis',
      skills: ['Comunicación Corporativa', 'Comunicación Interna', 'Crisis', 'Reputación']
    },
    {
      id: 'social-media',
      name: 'Redes Sociales',
      description: 'Gestión de redes, community management',
      skills: ['Community Management', 'Contenidos', 'Analytics', 'Engagement']
    },
    {
      id: 'strategic-comm',
      name: 'Comunicación Estratégica',
      description: 'Planes de comunicación, estrategia, mensajes clave',
      skills: ['Planificación', 'Estrategia', 'Mensajes Clave', 'Stakeholders']
    }
  ],

  // PUBLICIDAD
  'advertising': [
    {
      id: 'creative',
      name: 'Creatividad Publicitaria',
      description: 'Conceptos creativos, copywriting, dirección de arte',
      skills: ['Conceptos Creativos', 'Copywriting', 'Dirección de Arte', 'Campañas']
    },
    {
      id: 'media-planning',
      name: 'Planificación de Medios',
      description: 'Estrategia de medios, compra de medios, audiencias',
      skills: ['Planificación de Medios', 'Compra de Medios', 'GRPs', 'Audiencias']
    },
    {
      id: 'digital-advertising',
      name: 'Publicidad Digital',
      description: 'Google Ads, Meta Ads, programática',
      skills: ['Google Ads', 'Meta Ads', 'Programática', 'Performance Marketing']
    }
  ],

  // RELACIONES PÚBLICAS
  'public-relations': [
    {
      id: 'media-relations',
      name: 'Relaciones con Medios',
      description: 'Prensa, notas de prensa, vocería',
      skills: ['Prensa', 'Notas de Prensa', 'Vocería', 'Media Training']
    },
    {
      id: 'event-management',
      name: 'Gestión de Eventos',
      description: 'Organización de eventos, lanzamientos, conferencias',
      skills: ['Eventos', 'Lanzamientos', 'Conferencias', 'Protocolo']
    },
    {
      id: 'influencer-pr',
      name: 'Relaciones con Influencers',
      description: 'Gestión de influencers, colaboraciones',
      skills: ['Influencer Marketing', 'Colaboraciones', 'Embajadores', 'Partnerships']
    }
  ],

  // PRODUCCIÓN AUDIOVISUAL
  'audiovisual-production': [
    {
      id: 'film-production',
      name: 'Producción Cinematográfica',
      description: 'Producción de cine, cortometrajes, largometrajes',
      skills: ['Producción de Cine', 'Dirección', 'Guion', 'Presupuesto']
    },
    {
      id: 'tv-production',
      name: 'Producción de TV',
      description: 'Programas de televisión, noticieros, shows',
      skills: ['Producción de TV', 'Noticieros', 'Shows', 'Dirección de TV']
    },
    {
      id: 'documentary',
      name: 'Documental',
      description: 'Producción de documentales, investigación audiovisual',
      skills: ['Documentales', 'Investigación', 'Dirección Documental', 'Storytelling']
    }
  ],

  // MARKETING DIGITAL
  'digital-marketing': [
    {
      id: 'seo-sem',
      name: 'SEO y SEM',
      description: 'Posicionamiento orgánico y pago, Google Ads',
      skills: ['SEO', 'Google Ads', 'Keyword Research', 'Analytics']
    },
    {
      id: 'social-media-mkt',
      name: 'Social Media Marketing',
      description: 'Marketing en redes sociales, contenidos',
      skills: ['Social Media', 'Meta Ads', 'Contenidos', 'Engagement']
    },
    {
      id: 'email-marketing',
      name: 'Email Marketing',
      description: 'Campañas de email, automatización, CRM',
      skills: ['Email Marketing', 'Mailchimp', 'Automatización', 'CRM']
    }
  ],

  // COMMUNITY MANAGER
  'community-manager': [
    {
      id: 'content-creation',
      name: 'Creación de Contenidos',
      description: 'Contenidos para redes, copywriting, diseño',
      skills: ['Contenidos', 'Copywriting', 'Canva', 'Fotografía']
    },
    {
      id: 'social-listening',
      name: 'Escucha Social',
      description: 'Monitoreo de redes, análisis de sentimiento',
      skills: ['Monitoreo', 'Análisis de Sentimiento', 'Crisis Online', 'Reportes']
    },
    {
      id: 'paid-social',
      name: 'Publicidad en Redes',
      description: 'Campañas pagadas, Meta Ads, TikTok Ads',
      skills: ['Meta Ads', 'TikTok Ads', 'Instagram Ads', 'Performance']
    }
  ],

  // ========== CIENCIAS NATURALES ==========

  // FÍSICA
  'physics': [
    {
      id: 'theoretical-physics',
      name: 'Física Teórica',
      description: 'Mecánica cuántica, relatividad, física de partículas',
      skills: ['Mecánica Cuántica', 'Relatividad', 'Física de Partículas', 'Teoría']
    },
    {
      id: 'experimental-physics',
      name: 'Física Experimental',
      description: 'Laboratorio, instrumentación, física aplicada',
      skills: ['Física Experimental', 'Instrumentación', 'Laboratorio', 'Medición']
    },
    {
      id: 'applied-physics',
      name: 'Física Aplicada',
      description: 'Física de materiales, óptica, electromagnetismo',
      skills: ['Materiales', 'Óptica', 'Electromagnetismo', 'Semiconductores']
    }
  ],

  // MATEMÁTICAS
  'mathematics': [
    {
      id: 'pure-mathematics',
      name: 'Matemáticas Puras',
      description: 'Álgebra abstracta, análisis, topología',
      skills: ['Álgebra Abstracta', 'Análisis Real', 'Topología', 'Teoría de Números']
    },
    {
      id: 'applied-mathematics',
      name: 'Matemáticas Aplicadas',
      description: 'Modelado matemático, optimización, EDOs',
      skills: ['Modelado', 'Optimización', 'EDOs', 'Análisis Numérico']
    },
    {
      id: 'statistics',
      name: 'Estadística',
      description: 'Estadística, probabilidad, análisis de datos',
      skills: ['Estadística', 'Probabilidad', 'R', 'Análisis de Datos']
    }
  ],

  // CIENCIAS AMBIENTALES
  'environmental-science': [
    {
      id: 'conservation',
      name: 'Conservación',
      description: 'Conservación de ecosistemas, biodiversidad',
      skills: ['Conservación', 'Biodiversidad', 'Áreas Protegidas', 'Manejo de Fauna']
    },
    {
      id: 'environmental-management',
      name: 'Gestión Ambiental',
      description: 'Gestión ambiental empresarial, ISO 14001',
      skills: ['ISO 14001', 'Gestión Ambiental', 'Auditoría Ambiental', 'Huella de Carbono']
    },
    {
      id: 'climate-change',
      name: 'Cambio Climático',
      description: 'Mitigación, adaptación, inventarios GEI',
      skills: ['Cambio Climático', 'Inventarios GEI', 'Mitigación', 'Adaptación']
    }
  ],

  // TÉCNICO DE LABORATORIO (CIENCIAS)
  'lab-tech-science': [
    {
      id: 'chem-lab',
      name: 'Laboratorio de Química',
      description: 'Análisis químicos, preparación de reactivos',
      skills: ['Análisis Químicos', 'Reactivos', 'Técnicas Analíticas', 'Seguridad']
    },
    {
      id: 'bio-lab',
      name: 'Laboratorio de Biología',
      description: 'Cultivos, microbiología, técnicas biológicas',
      skills: ['Cultivos', 'Microbiología', 'Microscopía', 'Esterilización']
    },
    {
      id: 'quality-control-lab',
      name: 'Control de Calidad',
      description: 'Análisis de calidad, normas, certificación',
      skills: ['Control de Calidad', 'Normas', 'Certificación', 'Análisis']
    }
  ],

  // ========== AGRONOMÍA Y VETERINARIA ==========

  // AGRONOMÍA
  'agronomy': [
    {
      id: 'crop-production',
      name: 'Producción de Cultivos',
      description: 'Manejo de cultivos, fitotecnia, riego',
      skills: ['Fitotecnia', 'Riego', 'Fertilización', 'Manejo de Cultivos']
    },
    {
      id: 'soil-science',
      name: 'Ciencia del Suelo',
      description: 'Fertilidad, nutrición vegetal, análisis de suelos',
      skills: ['Fertilidad', 'Análisis de Suelos', 'Nutrición Vegetal', 'Enmiendas']
    },
    {
      id: 'integrated-pest-management',
      name: 'Manejo Integrado de Plagas',
      description: 'MIP, control biológico, fitosanitario',
      skills: ['MIP', 'Control Biológico', 'Plaguicidas', 'Fitopatología']
    }
  ],

  // MEDICINA VETERINARIA
  'veterinary': [
    {
      id: 'small-animals',
      name: 'Pequeños Animales',
      description: 'Clínica de perros y gatos, medicina preventiva',
      skills: ['Clínica Canina', 'Clínica Felina', 'Vacunación', 'Cirugía Menor']
    },
    {
      id: 'large-animals',
      name: 'Grandes Animales',
      description: 'Bovinos, equinos, producción animal',
      skills: ['Bovinos', 'Equinos', 'Reproducción', 'Medicina Productiva']
    },
    {
      id: 'veterinary-surgery',
      name: 'Cirugía Veterinaria',
      description: 'Cirugía de tejidos blandos, ortopedia veterinaria',
      skills: ['Cirugía', 'Ortopedia', 'Anestesia', 'Post-Operatorio']
    }
  ],

  // ZOOTECNIA
  'zootechnics': [
    {
      id: 'cattle-production',
      name: 'Producción de Bovinos',
      description: 'Ganadería de carne y leche, manejo reproductivo',
      skills: ['Ganadería', 'Reproducción Bovina', 'Alimentación', 'Mejoramiento Genético']
    },
    {
      id: 'poultry',
      name: 'Avicultura',
      description: 'Producción de pollos, ponedoras, incubación',
      skills: ['Avicultura', 'Incubación', 'Nutrición Aviar', 'Bioseguridad']
    },
    {
      id: 'animal-nutrition',
      name: 'Nutrición Animal',
      description: 'Formulación de raciones, alimentación animal',
      skills: ['Nutrición Animal', 'Formulación', 'Pastos', 'Suplementación']
    }
  ],

  // INGENIERÍA FORESTAL
  'forestry': [
    {
      id: 'forest-management',
      name: 'Manejo Forestal',
      description: 'Silvicultura, aprovechamiento forestal, reforestación',
      skills: ['Silvicultura', 'Aprovechamiento', 'Reforestación', 'Inventarios']
    },
    {
      id: 'forest-conservation',
      name: 'Conservación Forestal',
      description: 'Conservación de bosques, áreas protegidas',
      skills: ['Conservación', 'Áreas Protegidas', 'Biodiversidad', 'Monitoreo']
    },
    {
      id: 'wood-industry',
      name: 'Industria de la Madera',
      description: 'Transformación de madera, productos forestales',
      skills: ['Industria Maderera', 'Aserrado', 'Secado', 'Productos Forestales']
    }
  ],

  // TÉCNICO AGRÍCOLA
  'agricultural-tech': [
    {
      id: 'crop-tech',
      name: 'Producción Agrícola',
      description: 'Manejo técnico de cultivos, siembra, cosecha',
      skills: ['Siembra', 'Cosecha', 'Aplicación de Agroquímicos', 'Riego']
    },
    {
      id: 'greenhouse',
      name: 'Cultivos Protegidos',
      description: 'Invernaderos, hidroponía, cultivos intensivos',
      skills: ['Invernaderos', 'Hidroponía', 'Fertirrigación', 'Control Climático']
    },
    {
      id: 'organic-farming',
      name: 'Agricultura Orgánica',
      description: 'Producción orgánica, certificación, compostaje',
      skills: ['Agricultura Orgánica', 'Certificación', 'Compostaje', 'Biopreparados']
    }
  ],

  // ASISTENTE VETERINARIO
  'vet-assistant': [
    {
      id: 'clinic-assistant',
      name: 'Asistencia Clínica',
      description: 'Apoyo en consulta, enfermería veterinaria',
      skills: ['Enfermería Veterinaria', 'Sujeción', 'Administración de Medicamentos', 'Curación']
    },
    {
      id: 'surgery-assistant',
      name: 'Asistencia Quirúrgica',
      description: 'Apoyo en cirugía, esterilización, instrumental',
      skills: ['Instrumental Quirúrgico', 'Esterilización', 'Asepsia', 'Asistencia']
    },
    {
      id: 'grooming',
      name: 'Peluquería Canina',
      description: 'Baño, corte, estética canina',
      skills: ['Grooming', 'Corte', 'Baño', 'Estética']
    }
  ],

  // ========== TURISMO Y GASTRONOMÍA ==========

  // TURISMO
  'tourism': [
    {
      id: 'tour-operations',
      name: 'Operación de Tours',
      description: 'Diseño de tours, guiado, itinerarios',
      skills: ['Operación Turística', 'Guiado', 'Itinerarios', 'Reservas']
    },
    {
      id: 'sustainable-tourism',
      name: 'Turismo Sostenible',
      description: 'Ecoturismo, turismo comunitario, conservación',
      skills: ['Ecoturismo', 'Turismo Comunitario', 'Sostenibilidad', 'Interpretación']
    },
    {
      id: 'destination-management',
      name: 'Gestión de Destinos',
      description: 'Marketing de destinos, desarrollo turístico',
      skills: ['Marketing Turístico', 'Desarrollo de Destinos', 'Promoción', 'Productos Turísticos']
    }
  ],

  // ADMINISTRACIÓN HOTELERA
  'hotel-management': [
    {
      id: 'front-office',
      name: 'Front Office',
      description: 'Recepción, reservas, atención al huésped',
      skills: ['Recepción', 'Reservas', 'Check-in/Out', 'PMS']
    },
    {
      id: 'housekeeping',
      name: 'Housekeeping',
      description: 'Gobernanza, limpieza, estándares hoteleros',
      skills: ['Gobernanza', 'Limpieza', 'Estándares', 'Inventarios']
    },
    {
      id: 'revenue-management',
      name: 'Revenue Management',
      description: 'Gestión de ingresos, tarifas, ocupación',
      skills: ['Revenue Management', 'Pricing', 'Yield', 'Ocupación']
    }
  ],

  // GASTRONOMÍA
  'gastronomy': [
    {
      id: 'haute-cuisine',
      name: 'Alta Cocina',
      description: 'Cocina de autor, técnicas avanzadas, gastronomía molecular',
      skills: ['Haute Cuisine', 'Técnicas Avanzadas', 'Presentación', 'Creatividad']
    },
    {
      id: 'international-cuisine',
      name: 'Cocina Internacional',
      description: 'Cocinas del mundo, fusión, especialidades',
      skills: ['Cocina Francesa', 'Cocina Italiana', 'Cocina Asiática', 'Fusión']
    },
    {
      id: 'restaurant-management',
      name: 'Gestión de Restaurantes',
      description: 'Administración gastronómica, costos, menús',
      skills: ['Gestión Gastronómica', 'Costos', 'Ingeniería de Menú', 'Kitchen Management']
    }
  ],

  // CHEF PROFESIONAL
  'professional-chef': [
    {
      id: 'executive-chef',
      name: 'Chef Ejecutivo',
      description: 'Liderazgo de cocina, gestión de brigada, desarrollo de menús',
      skills: ['Liderazgo de Cocina', 'Gestión de Personal', 'Desarrollo de Menús', 'Control de Costos']
    },
    {
      id: 'chef-de-cuisine',
      name: 'Chef de Cocina Internacional',
      description: 'Especialización en cocinas del mundo, técnicas globales',
      skills: ['Cocina Francesa', 'Cocina Asiática', 'Cocina Mediterránea', 'Cocina Latinoamericana']
    },
    {
      id: 'pastry-chef',
      name: 'Chef Pastelero',
      description: 'Repostería fina, postres de autor, chocolatería',
      skills: ['Repostería Fina', 'Postres de Autor', 'Chocolatería', 'Decoración']
    }
  ],

  // CHEF (TÉCNICO)
  'chef': [
    {
      id: 'line-cook',
      name: 'Cocinero de Línea',
      description: 'Estaciones de cocina, preparación, mise en place',
      skills: ['Estaciones de Cocina', 'Mise en Place', 'Trabajo en Equipo', 'Rapidez']
    },
    {
      id: 'sous-chef',
      name: 'Sous Chef',
      description: 'Segundo al mando, supervisión, control de calidad',
      skills: ['Supervisión', 'Control de Calidad', 'Organización', 'Gestión de Cocina']
    },
    {
      id: 'specialty-chef',
      name: 'Chef de Especialidad',
      description: 'Parrilla, pescados, salsero, garde manger',
      skills: ['Grill', 'Pescados y Mariscos', 'Salsas', 'Garde Manger']
    }
  ],

  // ARTES CULINARIAS
  'culinary-arts': [
    {
      id: 'hot-kitchen',
      name: 'Cocina Caliente',
      description: 'Técnicas de cocción, salsas, carnes',
      skills: ['Técnicas de Cocción', 'Salsas', 'Carnes', 'Mise en Place']
    },
    {
      id: 'cold-kitchen',
      name: 'Cocina Fría',
      description: 'Ensaladas, entradas frías, buffet',
      skills: ['Ensaladas', 'Entradas Frías', 'Buffet', 'Garde Manger']
    },
    {
      id: 'catering',
      name: 'Catering y Eventos',
      description: 'Organización de eventos, banquetes, servicios',
      skills: ['Catering', 'Banquetes', 'Eventos', 'Servicio']
    }
  ],

  // REPOSTERÍA Y PASTELERÍA
  'pastry': [
    {
      id: 'french-pastry',
      name: 'Pastelería Francesa',
      description: 'Croissants, brioche, viennoiserie',
      skills: ['Croissants', 'Brioche', 'Hojaldre', 'Viennoiserie']
    },
    {
      id: 'cake-decorating',
      name: 'Decoración de Tortas',
      description: 'Fondant, buttercream, cake design',
      skills: ['Fondant', 'Buttercream', 'Royal Icing', 'Flores de Azúcar']
    },
    {
      id: 'chocolate',
      name: 'Chocolatería',
      description: 'Bombones, temperado, escultura en chocolate',
      skills: ['Bombones', 'Temperado', 'Trufas', 'Escultura']
    }
  ],

  // BARTENDING Y MIXOLOGÍA
  'bartending': [
    {
      id: 'classic-cocktails',
      name: 'Coctelería Clásica',
      description: 'Cocteles clásicos, técnicas básicas, IBA',
      skills: ['Cocteles Clásicos', 'IBA', 'Técnicas', 'Mise en Place']
    },
    {
      id: 'mixology',
      name: 'Mixología Moderna',
      description: 'Coctelería molecular, infusiones, creación',
      skills: ['Mixología', 'Infusiones', 'Creación', 'Técnicas Avanzadas']
    },
    {
      id: 'wine-sommelier',
      name: 'Sommelier',
      description: 'Vinos, cata, maridaje, servicio',
      skills: ['Vinos', 'Cata', 'Maridaje', 'Servicio de Vinos']
    }
  ],

  // ========== OFICIOS Y CONSTRUCCIÓN ==========

  // TÉCNICO EN CONSTRUCCIÓN
  'construction-tech': [
    {
      id: 'construction-management',
      name: 'Gestión de Obra',
      description: 'Supervisión, control de obra, presupuestos',
      skills: ['Supervisión', 'Control de Obra', 'Presupuestos', 'S10']
    },
    {
      id: 'masonry',
      name: 'Albañilería',
      description: 'Construcción en ladrillo, concreto, acabados',
      skills: ['Albañilería', 'Encofrado', 'Tarrajeo', 'Asentado']
    },
    {
      id: 'dry-construction',
      name: 'Construcción en Seco',
      description: 'Drywall, steel framing, sistemas livianos',
      skills: ['Drywall', 'Steel Framing', 'Cielo Raso', 'Tabiquería']
    }
  ],

  // ELECTRICISTA
  'electrician': [
    {
      id: 'residential-electrical',
      name: 'Instalaciones Residenciales',
      description: 'Instalaciones eléctricas domiciliarias, iluminación',
      skills: ['Instalaciones Residenciales', 'Iluminación', 'Tomacorrientes', 'Tableros']
    },
    {
      id: 'industrial-electrical',
      name: 'Instalaciones Industriales',
      description: 'Electricidad industrial, motores, tableros de control',
      skills: ['Electricidad Industrial', 'Motores', 'Tableros', 'CCM']
    },
    {
      id: 'solar-energy',
      name: 'Energía Solar',
      description: 'Paneles solares, inversores, sistemas fotovoltaicos',
      skills: ['Paneles Solares', 'Inversores', 'Sistemas Fotovoltaicos', 'Instalación']
    }
  ],

  // PLOMERÍA
  'plumbing': [
    {
      id: 'residential-plumbing',
      name: 'Plomería Residencial',
      description: 'Instalaciones sanitarias, agua, desagüe',
      skills: ['Instalaciones Sanitarias', 'Agua Potable', 'Desagüe', 'Accesorios']
    },
    {
      id: 'commercial-plumbing',
      name: 'Plomería Comercial',
      description: 'Instalaciones en edificios, bombas, cisternas',
      skills: ['Edificios', 'Bombas', 'Cisternas', 'Hidroneumáticos']
    },
    {
      id: 'gas-fitting',
      name: 'Instalaciones de Gas',
      description: 'Gas natural, GLP, normativa, seguridad',
      skills: ['Gas Natural', 'GLP', 'Normativa', 'Pruebas de Hermeticidad']
    }
  ],

  // CARPINTERÍA
  'carpentry': [
    {
      id: 'finish-carpentry',
      name: 'Carpintería de Acabados',
      description: 'Muebles, closets, puertas, ventanas',
      skills: ['Muebles', 'Closets', 'Puertas', 'Molduras']
    },
    {
      id: 'formwork',
      name: 'Carpintería de Encofrado',
      description: 'Encofrados para concreto, apuntalamiento',
      skills: ['Encofrado', 'Apuntalamiento', 'Construcción', 'Estructuras']
    },
    {
      id: 'furniture-making',
      name: 'Ebanistería',
      description: 'Muebles finos, restauración, acabados',
      skills: ['Ebanistería', 'Restauración', 'Barnizado', 'Lacado']
    }
  ],

  // SOLDADURA
  'welding': [
    {
      id: 'arc-welding',
      name: 'Soldadura por Arco',
      description: 'SMAW, soldadura de electrodos, estructuras',
      skills: ['SMAW', 'Electrodos', 'Estructuras', 'Posiciones']
    },
    {
      id: 'mig-tig',
      name: 'MIG/TIG',
      description: 'Soldadura MIG, TIG, acero inoxidable, aluminio',
      skills: ['MIG', 'TIG', 'Acero Inoxidable', 'Aluminio']
    },
    {
      id: 'pipe-welding',
      name: 'Soldadura de Tuberías',
      description: 'Soldadura de cañerías, calificación, códigos',
      skills: ['Soldadura de Tuberías', 'Calificación', 'Códigos ASME', '6G']
    }
  ],

  // HVAC
  'hvac': [
    {
      id: 'refrigeration',
      name: 'Refrigeración',
      description: 'Refrigeración comercial, cámaras frigoríficas',
      skills: ['Refrigeración', 'Cámaras Frigoríficas', 'Refrigerantes', 'Diagnóstico']
    },
    {
      id: 'air-conditioning',
      name: 'Aire Acondicionado',
      description: 'Instalación y mantenimiento de aires acondicionados',
      skills: ['Aire Acondicionado', 'Split', 'VRV', 'Carga de Gas']
    },
    {
      id: 'hvac-systems',
      name: 'Sistemas HVAC',
      description: 'Climatización centralizada, ductos, balanceo',
      skills: ['HVAC', 'Ductos', 'Balanceo', 'Chillers']
    }
  ],

  // MECÁNICA AUTOMOTRIZ
  'automotive': [
    {
      id: 'engine-repair',
      name: 'Reparación de Motores',
      description: 'Motores a gasolina y diesel, diagnóstico',
      skills: ['Motores', 'Diagnóstico', 'Rectificación', 'Armado']
    },
    {
      id: 'electronics-automotive',
      name: 'Electrónica Automotriz',
      description: 'Inyección electrónica, scanner, sensores',
      skills: ['Inyección Electrónica', 'Scanner', 'Sensores', 'ECU']
    },
    {
      id: 'transmission',
      name: 'Transmisión',
      description: 'Cajas de cambio, transmisión automática',
      skills: ['Transmisión Manual', 'Transmisión Automática', 'Embrague', 'Diferencial']
    }
  ]
};

export const getSpecializationsByCareer = (careerId: string): Specialization[] => {
  return careerSpecializations[careerId] || [];
};
