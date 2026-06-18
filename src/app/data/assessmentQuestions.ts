export interface AssessmentQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  category: string;
  difficulty: 'basic' | 'intermediate' | 'advanced';
}

export const assessmentQuestions: Record<string, AssessmentQuestion[]> = {
  // TECNOLOGÍA E INFORMÁTICA
  tech: [
    {
      id: 'tech-1',
      question: 'En el contexto de React, ¿cuál es la diferencia entre useEffect y useLayoutEffect?',
      options: [
        'No hay diferencia, son intercambiables',
        'useLayoutEffect se ejecuta síncronamente después del DOM pero antes del paint',
        'useEffect es solo para componentes de clase',
        'useLayoutEffect solo funciona en producción'
      ],
      correctAnswer: 1,
      category: 'tech',
      difficulty: 'advanced'
    },
    {
      id: 'tech-2',
      question: '¿Qué complejidad temporal tiene el algoritmo QuickSort en el peor caso?',
      options: [
        'O(n log n)',
        'O(n²)',
        'O(log n)',
        'O(n)'
      ],
      correctAnswer: 1,
      category: 'tech',
      difficulty: 'intermediate'
    },
    {
      id: 'tech-3',
      question: 'En arquitectura de microservicios, ¿qué es el Circuit Breaker pattern?',
      options: [
        'Un patrón que previene cascadas de fallos deteniendo llamadas a servicios no disponibles',
        'Una forma de cerrar conexiones de base de datos',
        'Un sistema de autenticación',
        'Un método de encriptación'
      ],
      correctAnswer: 0,
      category: 'tech',
      difficulty: 'advanced'
    },
    {
      id: 'tech-4',
      question: '¿Qué garantiza el principio ACID en bases de datos?',
      options: [
        'Solo la velocidad de las transacciones',
        'Atomicidad, Consistencia, Aislamiento y Durabilidad',
        'Acceso, Control, Integridad y Distribución',
        'Autenticación, Cifrado, Indexación y Duplicación'
      ],
      correctAnswer: 1,
      category: 'tech',
      difficulty: 'advanced'
    },
    {
      id: 'tech-5',
      question: 'En TypeScript, ¿qué representa el tipo `Partial<T>`?',
      options: [
        'Hace que todas las propiedades de T sean opcionales',
        'Hace que todas las propiedades de T sean obligatorias',
        'Selecciona solo algunas propiedades de T',
        'Crea una copia inmutable de T'
      ],
      correctAnswer: 0,
      category: 'tech',
      difficulty: 'advanced'
    },
    {
      id: 'tech-6',
      question: '¿Cuál es la diferencia entre HTTP/2 y HTTP/1.1?',
      options: [
        'HTTP/2 solo funciona con HTTPS',
        'HTTP/2 permite multiplexing de requests en una sola conexión TCP',
        'HTTP/1.1 es más rápido',
        'No hay diferencia significativa'
      ],
      correctAnswer: 1,
      category: 'tech',
      difficulty: 'intermediate'
    },
    {
      id: 'tech-7',
      question: 'En seguridad web, ¿qué vulnerabilidad permite SQL Injection?',
      options: [
        'Uso de HTTPS',
        'Validación insuficiente de inputs del usuario en queries SQL',
        'Uso de cookies',
        'Falta de CSS'
      ],
      correctAnswer: 1,
      category: 'tech',
      difficulty: 'intermediate'
    },
    {
      id: 'tech-8',
      question: '¿Qué es el Virtual DOM en React y por qué mejora el rendimiento?',
      options: [
        'Una copia ligera del DOM real que permite calcular cambios mínimos antes de actualizar el DOM real',
        'Un servidor virtual que ejecuta React',
        'Un sistema de caché del navegador',
        'Una herramienta de debugging'
      ],
      correctAnswer: 0,
      category: 'tech',
      difficulty: 'advanced'
    }
  ],

  // INGENIERÍAS
  engineering: [
    {
      id: 'eng-1',
      question: 'En una viga simplemente apoyada con carga uniforme, ¿dónde se produce el momento flector máximo?',
      options: [
        'En los apoyos',
        'En el centro de la viga (L/2)',
        'A un cuarto de la longitud (L/4)',
        'No hay momento flector'
      ],
      correctAnswer: 1,
      category: 'engineering',
      difficulty: 'advanced'
    },
    {
      id: 'eng-2',
      question: '¿Qué establece la segunda ley de la termodinámica sobre la entropía?',
      options: [
        'La entropía siempre disminuye',
        'La entropía de un sistema aislado siempre aumenta o permanece constante',
        'La entropía no existe',
        'La entropía solo afecta a líquidos'
      ],
      correctAnswer: 1,
      category: 'engineering',
      difficulty: 'advanced'
    },
    {
      id: 'eng-3',
      question: 'En circuitos eléctricos, ¿qué representa la Ley de Ohm?',
      options: [
        'V = I × R (voltaje = corriente × resistencia)',
        'P = V × I',
        'Q = m × c × ΔT',
        'F = m × a'
      ],
      correctAnswer: 0,
      category: 'engineering',
      difficulty: 'intermediate'
    },
    {
      id: 'eng-4',
      question: '¿Cuál es la resistencia característica del concreto f\'c más común en construcción residencial?',
      options: [
        'f\'c = 140 kg/cm²',
        'f\'c = 210 kg/cm²',
        'f\'c = 350 kg/cm²',
        'f\'c = 500 kg/cm²'
      ],
      correctAnswer: 1,
      category: 'engineering',
      difficulty: 'intermediate'
    },
    {
      id: 'eng-5',
      question: 'En mecánica de fluidos, ¿qué establece el principio de Bernoulli?',
      options: [
        'Solo relaciona presión y velocidad',
        'La suma de energía cinética, potencial y de presión por unidad de volumen es constante en flujo ideal',
        'Solo se aplica a gases',
        'La velocidad es siempre constante'
      ],
      correctAnswer: 1,
      category: 'engineering',
      difficulty: 'advanced'
    },
    {
      id: 'eng-6',
      question: '¿Qué es el factor de seguridad en diseño estructural?',
      options: [
        'Ratio entre capacidad resistente y carga aplicada; asegura margen ante incertidumbres',
        'El peso de la estructura',
        'El costo del proyecto',
        'El tiempo de construcción'
      ],
      correctAnswer: 0,
      category: 'engineering',
      difficulty: 'intermediate'
    },
    {
      id: 'eng-7',
      question: 'En sistemas de control, ¿qué característica define a un sistema de lazo cerrado?',
      options: [
        'No tiene retroalimentación',
        'Usa retroalimentación para corregir la salida y mantenerla en el valor deseado (setpoint)',
        'Solo funciona manualmente',
        'No necesita controlador'
      ],
      correctAnswer: 1,
      category: 'engineering',
      difficulty: 'advanced'
    },
    {
      id: 'eng-8',
      question: '¿Qué representa el diagrama de cuerpo libre en estática?',
      options: [
        'Un plano arquitectónico',
        'Representación gráfica de un objeto aislado con todas las fuerzas externas que actúan sobre él',
        'Un cronograma de proyecto',
        'Un circuito eléctrico'
      ],
      correctAnswer: 1,
      category: 'engineering',
      difficulty: 'intermediate'
    }
  ],

  // SALUD Y MEDICINA
  health: [
    {
      id: 'health-1',
      question: 'Un paciente presenta taquicardia sinusal con FC de 110 lpm. ¿Cuál podría ser la causa fisiológica?',
      options: [
        'Solo ejercicio físico',
        'Fiebre, hipovolemia, dolor, estrés o hipertiroidismo',
        'Siempre indica infarto',
        'Es un valor normal en reposo'
      ],
      correctAnswer: 1,
      category: 'health',
      difficulty: 'intermediate'
    },
    {
      id: 'health-2',
      question: '¿Qué representa la Escala de Glasgow en neurología?',
      options: [
        'Nivel de dolor',
        'Nivel de consciencia (apertura ocular, respuesta verbal y motora)',
        'Presión intracraneal',
        'Función renal'
      ],
      correctAnswer: 1,
      category: 'health',
      difficulty: 'advanced'
    },
    {
      id: 'health-3',
      question: 'En farmacología, ¿qué significa el término "vida media" de un fármaco?',
      options: [
        'El tiempo que tarda en absorberse',
        'El tiempo que tarda la concentración plasmática en reducirse a la mitad',
        'La mitad de la dosis terapéutica',
        'El tiempo de caducidad del medicamento'
      ],
      correctAnswer: 1,
      category: 'health',
      difficulty: 'advanced'
    },
    {
      id: 'health-4',
      question: 'Al administrar insulina subcutánea, ¿cuál es la técnica correcta?',
      options: [
        'Masajear la zona inmediatamente después',
        'Pellizcar la piel, insertar en ángulo de 90° (o 45° si es delgado), soltar pellizco antes de inyectar',
        'Siempre usar ángulo de 45° sin pellizcar',
        'Aspirar antes de inyectar'
      ],
      correctAnswer: 1,
      category: 'health',
      difficulty: 'intermediate'
    },
    {
      id: 'health-5',
      question: '¿Cuál es la diferencia entre antisepsia y asepsia?',
      options: [
        'Son términos sinónimos',
        'Antisepsia destruye microorganismos en tejido vivo; asepsia previene su presencia',
        'Asepsia usa químicos; antisepsia no',
        'Antisepsia solo se usa en cirugía'
      ],
      correctAnswer: 1,
      category: 'health',
      difficulty: 'intermediate'
    },
    {
      id: 'health-6',
      question: 'Un paciente con diabetes tipo 2 presenta glucemia de 450 mg/dL, deshidratación y alteración mental SIN cetosis. ¿Qué condición sospecha?',
      options: [
        'Cetoacidosis diabética',
        'Estado hiperosmolar hiperglucémico',
        'Hipoglucemia severa',
        'Síndrome metabólico'
      ],
      correctAnswer: 1,
      category: 'health',
      difficulty: 'advanced'
    },
    {
      id: 'health-7',
      question: 'En la cadena de supervivencia del paro cardíaco, ¿cuál es la secuencia correcta?',
      options: [
        'Reconocimiento, RCP precoz, desfibrilación, soporte vital avanzado, cuidados post-paro',
        'Desfibrilación, RCP, llamar emergencias',
        'Solo desfibrilación y RCP',
        'Llamar emergencias y esperar'
      ],
      correctAnswer: 0,
      category: 'health',
      difficulty: 'advanced'
    },
    {
      id: 'health-8',
      question: '¿Qué indica un valor de INR entre 2-3 en un paciente anticoagulado con warfarina?',
      options: [
        'Riesgo de hemorragia grave, suspender medicamento',
        'Rango terapéutico adecuado para prevención de trombosis',
        'Subcoagulación, aumentar dosis',
        'Valor normal incluso sin anticoagulación'
      ],
      correctAnswer: 1,
      category: 'health',
      difficulty: 'advanced'
    }
  ],

  // NEGOCIOS Y ADMINISTRACIÓN
  business: [
    {
      id: 'business-1',
      question: 'Una empresa tiene costos fijos de $50,000, precio de venta unitario de $100 y costo variable unitario de $60. ¿Cuál es el punto de equilibrio en unidades?',
      options: [
        '500 unidades',
        '1,250 unidades',
        '833 unidades',
        '2,000 unidades'
      ],
      correctAnswer: 1,
      category: 'business',
      difficulty: 'advanced'
    },
    {
      id: 'business-2',
      question: '¿Qué representa el ratio de liquidez corriente y cómo se calcula?',
      options: [
        'Ventas / Activos Totales',
        'Activos Corrientes / Pasivos Corrientes (mide capacidad de pago a corto plazo)',
        'Utilidad Neta / Patrimonio',
        'EBITDA / Ventas'
      ],
      correctAnswer: 1,
      category: 'business',
      difficulty: 'advanced'
    },
    {
      id: 'business-3',
      question: 'En el análisis FODA, ¿cuál estrategia corresponde a Fortalezas-Oportunidades (FO)?',
      options: [
        'Estrategia defensiva para sobrevivir',
        'Estrategia ofensiva para crecer usando fortalezas internas con oportunidades externas',
        'Estrategia de reorientación',
        'Estrategia de salida del mercado'
      ],
      correctAnswer: 1,
      category: 'business',
      difficulty: 'intermediate'
    },
    {
      id: 'business-4',
      question: '¿Qué diferencia hay entre flujo de caja y utilidad neta?',
      options: [
        'Son exactamente lo mismo',
        'Flujo de caja es efectivo real; utilidad neta incluye ingresos/gastos devengados no cobrados/pagados',
        'Utilidad neta es siempre mayor',
        'Flujo de caja no considera impuestos'
      ],
      correctAnswer: 1,
      category: 'business',
      difficulty: 'advanced'
    },
    {
      id: 'business-5',
      question: 'En marketing digital, ¿qué métrica representa el CAC?',
      options: [
        'Costo de Adquisición de Cliente (inversión marketing/ventas ÷ clientes nuevos)',
        'Conversión de Anuncios en Compras',
        'Crecimiento Anual Compuesto',
        'Capacidad de Atención al Cliente'
      ],
      correctAnswer: 0,
      category: 'business',
      difficulty: 'advanced'
    },
    {
      id: 'business-6',
      question: '¿Qué es el Valor Actual Neto (VAN) y para qué se usa?',
      options: [
        'El precio actual de mercado de la empresa',
        'Valor presente de flujos futuros descontados menos inversión inicial; evalúa rentabilidad de proyectos',
        'El valor contable de los activos',
        'La suma de todas las ventas anuales'
      ],
      correctAnswer: 1,
      category: 'business',
      difficulty: 'advanced'
    },
    {
      id: 'business-7',
      question: 'En lean startup, ¿qué es un Producto Mínimo Viable (MVP)?',
      options: [
        'El producto más barato posible',
        'Versión con mínimas características para validar hipótesis con clientes reales',
        'Un prototipo sin funcionalidad',
        'El producto final pero sin marketing'
      ],
      correctAnswer: 1,
      category: 'business',
      difficulty: 'intermediate'
    },
    {
      id: 'business-8',
      question: '¿Qué representa el ROE (Return on Equity) y cómo se interpreta?',
      options: [
        'Ventas sobre empleados',
        'Utilidad Neta / Patrimonio; mide rentabilidad generada por cada $ de capital propio',
        'Activos / Pasivos',
        'Margen de utilidad bruta'
      ],
      correctAnswer: 1,
      category: 'business',
      difficulty: 'advanced'
    }
  ],

  // DISEÑO Y ARTE
  design: [
    {
      id: 'design-1',
      question: 'En tipografía, ¿qué diferencia existe entre tracking y kerning?',
      options: [
        'Son lo mismo',
        'Tracking ajusta espacio entre todos los caracteres; kerning ajusta espacio entre pares específicos',
        'Tracking es para títulos; kerning para párrafos',
        'Tracking es automático; kerning es manual'
      ],
      correctAnswer: 1,
      category: 'design',
      difficulty: 'advanced'
    },
    {
      id: 'design-2',
      question: '¿Cuál es la diferencia entre modo de color RGB y CMYK?',
      options: [
        'RGB es para pantallas (luz aditiva); CMYK es para impresión (pigmentos sustractivos)',
        'RGB es más antiguo que CMYK',
        'CMYK tiene más colores que RGB',
        'Son intercambiables sin diferencia'
      ],
      correctAnswer: 0,
      category: 'design',
      difficulty: 'intermediate'
    },
    {
      id: 'design-3',
      question: 'En diseño web, ¿qué es un grid system de 12 columnas?',
      options: [
        'Una plantilla que divide el layout en 12 columnas verticales para alinear elementos',
        'Un sistema de 12 páginas',
        'Una paleta de 12 colores',
        'Un conjunto de 12 fuentes'
      ],
      correctAnswer: 0,
      category: 'design',
      difficulty: 'intermediate'
    },
    {
      id: 'design-4',
      question: '¿Qué principio de Gestalt describe que elementos cercanos se perciben como un grupo?',
      options: [
        'Semejanza',
        'Proximidad',
        'Continuidad',
        'Cierre'
      ],
      correctAnswer: 1,
      category: 'design',
      difficulty: 'advanced'
    },
    {
      id: 'design-5',
      question: 'En Adobe Illustrator, ¿cuál es la diferencia entre imágenes vectoriales y rasterizadas?',
      options: [
        'Vectoriales usan píxeles; rasterizadas usan ecuaciones matemáticas',
        'Vectoriales usan ecuaciones matemáticas y escalan sin perder calidad; rasterizadas usan píxeles',
        'Son exactamente iguales',
        'Vectoriales solo sirven para logos'
      ],
      correctAnswer: 1,
      category: 'design',
      difficulty: 'intermediate'
    },
    {
      id: 'design-6',
      question: '¿Qué es el "golden ratio" (proporción áurea) en diseño?',
      options: [
        'Un color dorado específico',
        'Proporción matemática (~1.618) usada para crear composiciones armoniosas',
        'El tamaño ideal de fuente',
        'Una técnica de fotografía'
      ],
      correctAnswer: 1,
      category: 'design',
      difficulty: 'advanced'
    },
    {
      id: 'design-7',
      question: 'En UI/UX, ¿qué es un wireframe?',
      options: [
        'El diseño final con colores',
        'Esquema básico de baja fidelidad que muestra estructura y jerarquía de contenido',
        'Un prototipo funcional completo',
        'Una imagen de alta resolución'
      ],
      correctAnswer: 1,
      category: 'design',
      difficulty: 'intermediate'
    },
    {
      id: 'design-8',
      question: '¿Qué significa que un color sea "análogo" en el círculo cromático?',
      options: [
        'Colores opuestos en el círculo',
        'Colores adyacentes o cercanos en el círculo cromático',
        'Variaciones de un solo color',
        'Colores en blanco y negro'
      ],
      correctAnswer: 1,
      category: 'design',
      difficulty: 'intermediate'
    }
  ],

  // EDUCACIÓN - PREGUNTAS TÉCNICAS AVANZADAS
  education: [
    {
      id: 'education-1',
      question: 'Según Piaget, ¿en qué etapa del desarrollo cognitivo un niño de 8 años puede realizar operaciones mentales reversibles?',
      options: [
        'Sensoriomotriz',
        'Preoperacional',
        'Operaciones Concretas',
        'Operaciones Formales'
      ],
      correctAnswer: 2,
      category: 'education',
      difficulty: 'intermediate'
    },
    {
      id: 'education-2',
      question: 'En la Zona de Desarrollo Próximo (ZDP) de Vygotsky, ¿qué rol cumple el andamiaje?',
      options: [
        'Evaluar el conocimiento previo del estudiante',
        'Proveer apoyo temporal que se retira gradualmente',
        'Establecer límites disciplinarios en el aula',
        'Medir el coeficiente intelectual'
      ],
      correctAnswer: 1,
      category: 'education',
      difficulty: 'advanced'
    },
    {
      id: 'education-3',
      question: '¿Cuál es la diferencia entre evaluación formativa y sumativa?',
      options: [
        'Formativa es durante el proceso, sumativa al final',
        'Formativa es oral, sumativa es escrita',
        'Formativa usa rúbricas, sumativa usa exámenes',
        'No hay diferencia significativa'
      ],
      correctAnswer: 0,
      category: 'education',
      difficulty: 'intermediate'
    },
    {
      id: 'education-4',
      question: 'En el Diseño Universal para el Aprendizaje (DUA), ¿cuáles son los tres principios fundamentales?',
      options: [
        'Motivación, Práctica y Evaluación',
        'Representación, Acción/Expresión e Implicación',
        'Planificación, Ejecución y Retroalimentación',
        'Observación, Reflexión y Aplicación'
      ],
      correctAnswer: 1,
      category: 'education',
      difficulty: 'advanced'
    },
    {
      id: 'education-5',
      question: 'Un estudiante con dislexia requiere adaptaciones curriculares. ¿Cuál intervención es más apropiada?',
      options: [
        'Aumentar el tiempo de lectura en voz alta frente a la clase',
        'Proveer textos con fuentes específicas y mayor tiempo en evaluaciones',
        'Reducir la cantidad de contenido a aprender',
        'Asignarlo a un grupo de nivel inferior'
      ],
      correctAnswer: 1,
      category: 'education',
      difficulty: 'advanced'
    },
    {
      id: 'education-6',
      question: 'Al planificar una clase bajo el modelo de Aula Invertida (Flipped Classroom), ¿qué actividad debe realizarse EN CASA?',
      options: [
        'Resolución de problemas complejos con apoyo del docente',
        'Trabajo colaborativo en proyectos grupales',
        'Visualización de videos explicativos y lectura de material',
        'Evaluación sumativa del tema'
      ],
      correctAnswer: 2,
      category: 'education',
      difficulty: 'advanced'
    },
    {
      id: 'education-7',
      question: 'Según Bloom, ¿cuál es el nivel cognitivo MÁS ALTO de su taxonomía revisada?',
      options: [
        'Analizar',
        'Evaluar',
        'Crear',
        'Aplicar'
      ],
      correctAnswer: 2,
      category: 'education',
      difficulty: 'intermediate'
    },
    {
      id: 'education-8',
      question: 'En disciplina positiva, ante un conflicto entre dos estudiantes, ¿cuál es el enfoque más efectivo?',
      options: [
        'Castigar a ambos por igual para ser justo',
        'Facilitar una reunión de resolución de conflictos donde ambos expresen sus perspectivas',
        'Separar a los estudiantes y prohibir su interacción',
        'Llamar a los padres inmediatamente'
      ],
      correctAnswer: 1,
      category: 'education',
      difficulty: 'advanced'
    }
  ],

  // DERECHO
  law: [
    {
      id: 'law-1',
      question: 'En derecho penal, ¿qué diferencia hay entre dolo y culpa?',
      options: [
        'Dolo es intencional; culpa es por negligencia o imprudencia sin intención',
        'Son lo mismo',
        'Dolo es menos grave que culpa',
        'Culpa solo aplica en derecho civil'
      ],
      correctAnswer: 0,
      category: 'law',
      difficulty: 'intermediate'
    },
    {
      id: 'law-2',
      question: '¿Qué establece el principio de legalidad penal "nullum crimen sine lege"?',
      options: [
        'Todo acto es delito',
        'No hay delito ni pena sin ley previa que lo establezca',
        'Las leyes son retroactivas',
        'El juez crea la ley'
      ],
      correctAnswer: 1,
      category: 'law',
      difficulty: 'advanced'
    },
    {
      id: 'law-3',
      question: 'En derecho procesal, ¿qué es la carga de la prueba?',
      options: [
        'El peso de los documentos',
        'Obligación de demostrar los hechos alegados; generalmente quien afirma debe probar',
        'Solo el fiscal debe probar',
        'Nadie tiene obligación de probar'
      ],
      correctAnswer: 1,
      category: 'law',
      difficulty: 'intermediate'
    },
    {
      id: 'law-4',
      question: '¿Qué es un hábeas corpus?',
      options: [
        'Un tipo de contrato',
        'Recurso para proteger la libertad personal ante detención ilegal o arbitraria',
        'Una pena de cárcel',
        'Un documento notarial'
      ],
      correctAnswer: 1,
      category: 'law',
      difficulty: 'advanced'
    },
    {
      id: 'law-5',
      question: 'En derecho constitucional, ¿qué es la jerarquía normativa (pirámide de Kelsen)?',
      options: [
        'Todas las normas tienen igual valor',
        'Sistema donde la Constitución está en la cúspide y las demás normas deben subordinarse a ella',
        'Solo existen leyes ordinarias',
        'Los decretos son superiores a la Constitución'
      ],
      correctAnswer: 1,
      category: 'law',
      difficulty: 'advanced'
    },
    {
      id: 'law-6',
      question: '¿Qué diferencia hay entre derecho objetivo y derecho subjetivo?',
      options: [
        'Objetivo es el conjunto de normas; subjetivo es la facultad de exigir su cumplimiento',
        'Son sinónimos',
        'Subjetivo no existe en derecho',
        'Objetivo depende de opiniones'
      ],
      correctAnswer: 0,
      category: 'law',
      difficulty: 'intermediate'
    },
    {
      id: 'law-7',
      question: 'En contratos, ¿qué significa que un contrato sea bilateral?',
      options: [
        'Firmado por dos personas',
        'Genera obligaciones recíprocas para ambas partes',
        'Solo tiene dos cláusulas',
        'Dura dos años'
      ],
      correctAnswer: 1,
      category: 'law',
      difficulty: 'intermediate'
    },
    {
      id: 'law-8',
      question: '¿Qué es la prescripción en derecho civil?',
      options: [
        'Una receta médica',
        'Modo de adquirir o extinguir derechos por el paso del tiempo',
        'Una orden judicial',
        'Un tipo de sanción'
      ],
      correctAnswer: 1,
      category: 'law',
      difficulty: 'advanced'
    }
  ],

  // COMUNICACIÓN
  communication: [
    {
      id: 'comm-1',
      question: 'En periodismo, ¿qué estructura sigue la pirámide invertida?',
      options: [
        'Detalles primero, luego lo importante',
        'Información más importante primero, detalles después (de mayor a menor relevancia)',
        'Solo se usa en deportes',
        'Cronología estricta de eventos'
      ],
      correctAnswer: 1,
      category: 'communication',
      difficulty: 'intermediate'
    },
    {
      id: 'comm-2',
      question: '¿Qué diferencia hay entre géneros informativos y de opinión en periodismo?',
      options: [
        'No hay diferencia',
        'Informativos presentan hechos objetivamente; opinión incluye análisis y juicios del autor',
        'Informativos son más largos',
        'Opinión solo se publica los domingos'
      ],
      correctAnswer: 1,
      category: 'communication',
      difficulty: 'intermediate'
    },
    {
      id: 'comm-3',
      question: 'En comunicación estratégica, ¿qué es un stakeholder?',
      options: [
        'Solo los accionistas de una empresa',
        'Cualquier individuo o grupo afectado o que afecta a la organización',
        'Solo los clientes',
        'Solo los empleados'
      ],
      correctAnswer: 1,
      category: 'communication',
      difficulty: 'intermediate'
    },
    {
      id: 'comm-4',
      question: '¿Qué establece la teoría de la agenda setting en comunicación?',
      options: [
        'Los medios dicen a la gente qué pensar',
        'Los medios influyen en sobre qué temas piensa el público (no qué pensar, sino en qué pensar)',
        'La audiencia controla totalmente a los medios',
        'Los medios no tienen influencia'
      ],
      correctAnswer: 1,
      category: 'communication',
      difficulty: 'advanced'
    },
    {
      id: 'comm-5',
      question: 'En producción audiovisual, ¿qué es el plano contraplano?',
      options: [
        'Un error de continuidad',
        'Técnica que alterna tomas de dos sujetos, típicamente en diálogos',
        'Un tipo de iluminación',
        'Una transición de video'
      ],
      correctAnswer: 1,
      category: 'communication',
      difficulty: 'intermediate'
    },
    {
      id: 'comm-6',
      question: '¿Qué es el copywriting en publicidad?',
      options: [
        'Copiar textos de otros',
        'Redacción persuasiva de textos publicitarios para motivar acción',
        'Diseño gráfico',
        'Edición de video'
      ],
      correctAnswer: 1,
      category: 'communication',
      difficulty: 'intermediate'
    },
    {
      id: 'comm-7',
      question: 'En relaciones públicas, ¿qué es la gestión de crisis?',
      options: [
        'Solo reaccionar cuando hay problemas',
        'Estrategia para prevenir, preparar y responder a eventos que amenazan la reputación',
        'Despedir empleados',
        'Cerrar redes sociales'
      ],
      correctAnswer: 1,
      category: 'communication',
      difficulty: 'advanced'
    },
    {
      id: 'comm-8',
      question: '¿Qué es el funnel de conversión en marketing digital?',
      options: [
        'Una herramienta física',
        'Modelo del recorrido del cliente desde conocimiento hasta conversión (AIDA: Atención, Interés, Deseo, Acción)',
        'Un tipo de gráfico',
        'Una red social'
      ],
      correctAnswer: 1,
      category: 'communication',
      difficulty: 'advanced'
    }
  ],

  // CIENCIAS (Biología, Química, Física, Matemáticas)
  sciences: [
    {
      id: 'science-1',
      question: 'En genética mendeliana, si se cruzan dos heterocigotos (Aa x Aa), ¿cuál es la proporción fenotípica esperada?',
      options: [
        '1:1',
        '3:1 (dominante:recesivo)',
        '2:1',
        '4:0'
      ],
      correctAnswer: 1,
      category: 'sciences',
      difficulty: 'intermediate'
    },
    {
      id: 'science-2',
      question: '¿Qué representa el número de Avogadro en química?',
      options: [
        'La masa atómica',
        '6.022 × 10²³ entidades (átomos, moléculas) en un mol de sustancia',
        'El número atómico',
        'La densidad'
      ],
      correctAnswer: 1,
      category: 'sciences',
      difficulty: 'advanced'
    },
    {
      id: 'science-3',
      question: 'En el método científico, ¿qué es una variable de control?',
      options: [
        'La variable que se manipula intencionalmente',
        'Factores que se mantienen constantes para aislar el efecto de la variable independiente',
        'El resultado que se mide',
        'No existen variables de control'
      ],
      correctAnswer: 1,
      category: 'sciences',
      difficulty: 'intermediate'
    },
    {
      id: 'science-4',
      question: '¿Qué establece la segunda ley de Newton?',
      options: [
        'Inercia',
        'F = m × a (fuerza = masa × aceleración)',
        'Acción y reacción',
        'Gravitación universal'
      ],
      correctAnswer: 1,
      category: 'sciences',
      difficulty: 'intermediate'
    },
    {
      id: 'science-5',
      question: 'En ecología, ¿qué es la sucesión ecológica primaria?',
      options: [
        'Cambio estacional de especies',
        'Colonización y desarrollo de comunidades en áreas sin vida previa (ej: roca volcánica)',
        'Migración de animales',
        'Extinción de especies'
      ],
      correctAnswer: 1,
      category: 'sciences',
      difficulty: 'advanced'
    },
    {
      id: 'science-6',
      question: 'En matemáticas, ¿qué es una derivada?',
      options: [
        'La suma de funciones',
        'Tasa de cambio instantánea de una función; pendiente de la recta tangente',
        'El área bajo la curva',
        'Un número primo'
      ],
      correctAnswer: 1,
      category: 'sciences',
      difficulty: 'advanced'
    },
    {
      id: 'science-7',
      question: '¿Qué es la fotosíntesis y dónde ocurre en las células vegetales?',
      options: [
        'Respiración celular en mitocondrias',
        'Proceso que convierte luz, CO₂ y H₂O en glucosa y O₂; ocurre en cloroplastos',
        'Digestión en lisosomas',
        'Síntesis de proteínas en ribosomas'
      ],
      correctAnswer: 1,
      category: 'sciences',
      difficulty: 'intermediate'
    },
    {
      id: 'science-8',
      question: 'En química orgánica, ¿qué grupo funcional caracteriza a los alcoholes?',
      options: [
        'Grupo carbonilo (C=O)',
        'Grupo hidroxilo (-OH) unido a carbono saturado',
        'Grupo amino (-NH₂)',
        'Grupo carboxilo (-COOH)'
      ],
      correctAnswer: 1,
      category: 'sciences',
      difficulty: 'intermediate'
    }
  ],

  // AGRICULTURA Y AGRONOMÍA
  agriculture: [
    {
      id: 'agri-1',
      question: '¿Qué es la rotación de cultivos y por qué es importante?',
      options: [
        'Plantar el mismo cultivo siempre',
        'Alternar cultivos en un terreno para mejorar fertilidad, controlar plagas y enfermedades',
        'Regar los cultivos',
        'Solo usar fertilizantes químicos'
      ],
      correctAnswer: 1,
      category: 'agriculture',
      difficulty: 'intermediate'
    },
    {
      id: 'agri-2',
      question: 'En suelos, ¿qué representa el pH y cuál es el rango óptimo para la mayoría de cultivos?',
      options: [
        'La humedad; 0-5',
        'La acidez/alcalinidad; generalmente 6.0-7.5 (ligeramente ácido a neutro)',
        'La temperatura; 10-20',
        'El nitrógeno; 20-30'
      ],
      correctAnswer: 1,
      category: 'agriculture',
      difficulty: 'intermediate'
    },
    {
      id: 'agri-3',
      question: '¿Qué son los macronutrientes primarios (NPK) en fertilización?',
      options: [
        'Agua, luz y aire',
        'Nitrógeno, Fósforo y Potasio (elementos esenciales en mayor cantidad)',
        'Solo nitrógeno',
        'Vitaminas para plantas'
      ],
      correctAnswer: 1,
      category: 'agriculture',
      difficulty: 'intermediate'
    },
    {
      id: 'agri-4',
      question: '¿Qué es el Manejo Integrado de Plagas (MIP)?',
      options: [
        'Solo usar pesticidas químicos',
        'Estrategia que combina métodos biológicos, culturales, físicos y químicos para control sostenible',
        'Eliminar todas las plantas',
        'No hacer nada contra las plagas'
      ],
      correctAnswer: 1,
      category: 'agriculture',
      difficulty: 'advanced'
    },
    {
      id: 'agri-5',
      question: 'En riego, ¿qué es el riego por goteo y cuál es su ventaja?',
      options: [
        'Inundar todo el campo',
        'Sistema que aplica agua gota a gota en la raíz; ahorra agua y reduce enfermedades',
        'Regar manualmente',
        'Esperar solo la lluvia'
      ],
      correctAnswer: 1,
      category: 'agriculture',
      difficulty: 'intermediate'
    },
    {
      id: 'agri-6',
      question: '¿Qué es la capacidad de campo en suelos?',
      options: [
        'El tamaño del terreno',
        'Cantidad de agua que retiene el suelo después de drenar el exceso por gravedad',
        'El número de plantas por hectárea',
        'La profundidad del suelo'
      ],
      correctAnswer: 1,
      category: 'agriculture',
      difficulty: 'advanced'
    },
    {
      id: 'agri-7',
      question: '¿Qué es un cultivo de cobertura?',
      options: [
        'Plantar bajo invernadero',
        'Plantas cultivadas para proteger el suelo, mejorar fertilidad y controlar erosión',
        'Solo usar mulch plástico',
        'Cultivar de noche'
      ],
      correctAnswer: 1,
      category: 'agriculture',
      difficulty: 'intermediate'
    },
    {
      id: 'agri-8',
      question: 'En fisiología vegetal, ¿qué es la vernalización?',
      options: [
        'Podar las plantas',
        'Requerimiento de frío para inducir floración en algunas especies',
        'Regar abundantemente',
        'Fertilizar en primavera'
      ],
      correctAnswer: 1,
      category: 'agriculture',
      difficulty: 'advanced'
    }
  ],

  // HOTELERÍA Y TURISMO
  hospitality: [
    {
      id: 'hosp-1',
      question: 'En hotelería, ¿qué significa el término "overbooking"?',
      options: [
        'Limpiar demasiadas habitaciones',
        'Vender más reservas que habitaciones disponibles, previendo cancelaciones',
        'Cobrar de más',
        'Reservar por internet'
      ],
      correctAnswer: 1,
      category: 'hospitality',
      difficulty: 'intermediate'
    },
    {
      id: 'hosp-2',
      question: '¿Qué es el Revenue Management (gestión de ingresos) en hotelería?',
      options: [
        'Solo contar el dinero',
        'Estrategia de precios dinámicos basada en demanda para maximizar ingresos',
        'Reducir costos operativos',
        'Contratar más personal'
      ],
      correctAnswer: 1,
      category: 'hospitality',
      difficulty: 'advanced'
    },
    {
      id: 'hosp-3',
      question: 'En turismo, ¿qué es un paquete turístico?',
      options: [
        'Solo el boleto de avión',
        'Combinación de servicios (transporte, alojamiento, tours) vendidos como unidad',
        'Un regalo para turistas',
        'Solo el hospedaje'
      ],
      correctAnswer: 1,
      category: 'hospitality',
      difficulty: 'basic'
    },
    {
      id: 'hosp-4',
      question: '¿Qué son las "amenities" en un hotel?',
      options: [
        'Solo las toallas',
        'Productos y servicios complementarios (shampoo, wifi, gimnasio, etc.) que mejoran la experiencia',
        'El personal del hotel',
        'La tarifa de la habitación'
      ],
      correctAnswer: 1,
      category: 'hospitality',
      difficulty: 'basic'
    },
    {
      id: 'hosp-5',
      question: 'En restaurantes, ¿qué es el sistema FIFO?',
      options: [
        'First In, First Out (primero en entrar, primero en salir); rotación de inventario',
        'Un tipo de menú',
        'Una marca de refrigeradores',
        'Un método de cocción'
      ],
      correctAnswer: 0,
      category: 'hospitality',
      difficulty: 'intermediate'
    },
    {
      id: 'hosp-6',
      question: '¿Qué es el turismo sostenible?',
      options: [
        'Solo turismo económico',
        'Turismo que minimiza impacto ambiental, respeta cultura local y genera beneficios económicos equitativos',
        'Viajar solo en verano',
        'Turismo de lujo'
      ],
      correctAnswer: 1,
      category: 'hospitality',
      difficulty: 'intermediate'
    },
    {
      id: 'hosp-7',
      question: 'En servicio de alimentos, ¿qué es la mise en place?',
      options: [
        'El nombre del menú',
        'Preparación y organización de ingredientes, utensilios y equipo antes del servicio',
        'Un tipo de plato francés',
        'La cuenta final'
      ],
      correctAnswer: 1,
      category: 'hospitality',
      difficulty: 'intermediate'
    },
    {
      id: 'hosp-8',
      question: '¿Qué es un "walk-in" guest en hotelería?',
      options: [
        'Un huésped que hace ejercicio',
        'Cliente que llega sin reserva previa buscando alojamiento',
        'Personal que entra a trabajar',
        'Un tipo de habitación'
      ],
      correctAnswer: 1,
      category: 'hospitality',
      difficulty: 'basic'
    }
  ],

  // OFICIOS Y TÉCNICAS
  trades: [
    {
      id: 'trade-1',
      question: 'En electricidad, ¿qué medida de seguridad es fundamental antes de trabajar en un circuito?',
      options: [
        'Trabajar con el circuito energizado',
        'Desenergizar, verificar ausencia de voltaje, bloquear y etiquetar (LOTO)',
        'Solo usar guantes',
        'Trabajar rápido'
      ],
      correctAnswer: 1,
      category: 'trades',
      difficulty: 'advanced'
    },
    {
      id: 'trade-2',
      question: 'En soldadura, ¿qué diferencia hay entre soldadura MIG y TIG?',
      options: [
        'No hay diferencia',
        'MIG usa alambre consumible con gas inerte; TIG usa electrodo de tungsteno no consumible',
        'MIG es para aluminio; TIG para acero',
        'Solo cambia el color'
      ],
      correctAnswer: 1,
      category: 'trades',
      difficulty: 'advanced'
    },
    {
      id: 'trade-3',
      question: 'En carpintería, ¿qué es una espiga y para qué se usa?',
      options: [
        'Una herramienta eléctrica',
        'Saliente de madera que encaja en mortaja; usado en uniones tradicionales de carpintería',
        'Un tipo de barniz',
        'Una medida de longitud'
      ],
      correctAnswer: 1,
      category: 'trades',
      difficulty: 'intermediate'
    },
    {
      id: 'trade-4',
      question: 'En plomería, ¿qué es un sifón y cuál es su función?',
      options: [
        'Una llave de paso',
        'Tubería en forma de U que retiene agua para evitar que gases de drenaje entren a la habitación',
        'Un tipo de tubo recto',
        'Una herramienta de corte'
      ],
      correctAnswer: 1,
      category: 'trades',
      difficulty: 'intermediate'
    },
    {
      id: 'trade-5',
      question: 'En mecánica automotriz, ¿qué indica la luz del "check engine"?',
      options: [
        'Solo que falta aceite',
        'Sistema OBD detectó falla en motor/emisiones; requiere diagnóstico con escáner',
        'Siempre es grave y hay que apagar el auto',
        'Solo indica mantenimiento programado'
      ],
      correctAnswer: 1,
      category: 'trades',
      difficulty: 'intermediate'
    },
    {
      id: 'trade-6',
      question: 'En construcción, ¿qué es el nivel de burbuja y para qué se usa?',
      options: [
        'Una herramienta para medir volumen',
        'Herramienta que verifica si una superficie está horizontal o vertical usando burbujas en líquido',
        'Un tipo de cemento',
        'Una escalera'
      ],
      correctAnswer: 1,
      category: 'trades',
      difficulty: 'basic'
    },
    {
      id: 'trade-7',
      question: 'En refrigeración y aire acondicionado, ¿qué es el ciclo de refrigeración?',
      options: [
        'Solo enfriar el aire',
        'Proceso de compresión, condensación, expansión y evaporación del refrigerante',
        'Prender y apagar el equipo',
        'Cambiar el filtro'
      ],
      correctAnswer: 1,
      category: 'trades',
      difficulty: 'advanced'
    },
    {
      id: 'trade-8',
      question: 'En pintura profesional, ¿por qué es importante aplicar imprimante (primer) antes de pintar?',
      options: [
        'Solo por estética',
        'Sella la superficie, mejora adherencia, uniformiza absorción y aumenta durabilidad de la pintura',
        'Para usar más producto',
        'No es necesario'
      ],
      correctAnswer: 1,
      category: 'trades',
      difficulty: 'intermediate'
    }
  ],

  // Default para categorías no específicas
  default: [
    {
      id: 'default-1',
      question: '¿Cuál es tu principal motivación para estudiar esta carrera?',
      options: [
        'Pasión por el tema',
        'Oportunidades laborales',
        'Salario potencial',
        'Recomendación familiar'
      ],
      correctAnswer: 0,
      category: 'default',
      difficulty: 'basic'
    },
    {
      id: 'default-2',
      question: '¿Cómo prefieres aprender?',
      options: [
        'Práctica y proyectos',
        'Teoría y lecturas',
        'Videos y tutoriales',
        'Discusiones grupales'
      ],
      correctAnswer: 0,
      category: 'default',
      difficulty: 'basic'
    },
    {
      id: 'default-3',
      question: '¿Cuánto tiempo dedicas al estudio semanal?',
      options: [
        'Menos de 5 horas',
        '5-10 horas',
        '10-20 horas',
        'Más de 20 horas'
      ],
      correctAnswer: 2,
      category: 'default',
      difficulty: 'basic'
    }
  ]
};

// Preguntas específicas de Obstetricia
const obstetricQuestions: AssessmentQuestion[] = [
  {
    id: 'obs-1',
    question: '¿Cuál es la duración normal del embarazo a término?',
    options: [
      '36 semanas de gestación',
      '40 semanas de gestación (280 días)',
      '45 semanas de gestación',
      '32 semanas de gestación'
    ],
    correctAnswer: 1,
    category: 'obstetrics',
    difficulty: 'basic'
  },
  {
    id: 'obs-2',
    question: '¿Qué maniobra se utiliza para evaluar la presentación y posición fetal?',
    options: [
      'Maniobra de Heimlich',
      'Maniobra de Valsalva',
      'Maniobras de Leopold',
      'Maniobra de Credé'
    ],
    correctAnswer: 2,
    category: 'obstetrics',
    difficulty: 'intermediate'
  },
  {
    id: 'obs-3',
    question: '¿Cuál es el score de Apgar y qué evalúa?',
    options: [
      'Escala del 1-5 que evalúa el peso del recién nacido',
      'Escala del 0-10 que evalúa frecuencia cardiaca, respiración, tono muscular, irritabilidad refleja y color',
      'Escala del 1-8 que evalúa solo la frecuencia cardiaca neonatal',
      'Escala del 0-10 que evalúa exclusivamente la edad gestacional'
    ],
    correctAnswer: 1,
    category: 'obstetrics',
    difficulty: 'intermediate'
  },
  {
    id: 'obs-4',
    question: '¿Qué es la preeclampsia y cuál es su criterio diagnóstico principal?',
    options: [
      'Infección urinaria en el embarazo con fiebre mayor a 38°C',
      'Hipertensión arterial mayor a 140/90 mmHg después de las 20 semanas con proteinuria',
      'Diabetes gestacional con glicemia mayor a 126 mg/dl en ayunas',
      'Hemorragia vaginal en el tercer trimestre del embarazo'
    ],
    correctAnswer: 1,
    category: 'obstetrics',
    difficulty: 'advanced'
  },
  {
    id: 'obs-5',
    question: '¿Cuáles son los tres períodos del trabajo de parto en su orden correcto?',
    options: [
      'Expulsivo, dilatación y alumbramiento',
      'Alumbramiento, expulsivo y dilatación',
      'Dilatación, expulsivo y alumbramiento',
      'Dilatación, alumbramiento y expulsivo'
    ],
    correctAnswer: 2,
    category: 'obstetrics',
    difficulty: 'basic'
  },
  {
    id: 'obs-6',
    question: '¿Qué es el líquido amniótico meconial y qué riesgo representa?',
    options: [
      'Líquido de color amarillo, indica embarazo gemelar',
      'Líquido con meconio fetal que indica sufrimiento fetal y riesgo de síndrome de aspiración meconial',
      'Líquido excesivo que indica polihidramnios sin complicaciones',
      'Líquido de color claro que indica rotura prematura de membranas'
    ],
    correctAnswer: 1,
    category: 'obstetrics',
    difficulty: 'advanced'
  },
  {
    id: 'obs-7',
    question: '¿Cuál es la técnica correcta para la reanimación neonatal básica?',
    options: [
      'Inicio inmediato de compresiones torácicas sin evaluación previa',
      'Secuencia: secar, estimular, posicionar vía aérea, evaluar respiración y frecuencia cardiaca, oxígeno si necesario',
      'Administrar adrenalina intramuscular de forma inmediata',
      'Intubar al recién nacido de forma rutinaria en todos los casos'
    ],
    correctAnswer: 1,
    category: 'obstetrics',
    difficulty: 'advanced'
  },
  {
    id: 'obs-8',
    question: '¿Qué es la lactancia materna exclusiva según la OMS y hasta qué edad se recomienda?',
    options: [
      'Solo leche materna sin ningún otro alimento ni líquido hasta los 6 meses de vida',
      'Leche materna combinada con fórmula hasta los 3 meses',
      'Leche materna con agua y jugos hasta los 4 meses',
      'Cualquier tipo de leche materna o artificial hasta el año de vida'
    ],
    correctAnswer: 0,
    category: 'obstetrics',
    difficulty: 'basic'
  }
];

// Agregar preguntas de obstetricia al registro
(assessmentQuestions as Record<string, AssessmentQuestion[]>)['obstetrics'] = obstetricQuestions;

// Función para obtener preguntas según categoría de carrera
export const getQuestionsByCareerCategory = (categoryId: string): AssessmentQuestion[] => {
  return (assessmentQuestions as Record<string, AssessmentQuestion[]>)[categoryId] || assessmentQuestions.default;
};
