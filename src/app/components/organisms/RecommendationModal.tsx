import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Lightbulb, CheckCircle } from 'lucide-react';
import { SPButton } from '../atoms/SPButton';
import { useNavigate } from 'react-router';
import { useOnboarding } from '../../context/OnboardingContext';

interface RecommendationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const getCareerRecommendations = (careerId?: string, category?: string) => {
  // Recomendaciones por categoría de carrera (todas las 12 categorías)
  const recommendationsByCategory: Record<string, Array<{
    title: string;
    description: string;
    priority: 'high' | 'medium';
    route: string;
  }>> = {
    tech: [
      {
        title: 'Completa el módulo de Fundamentos',
        description: 'Practica algoritmos y estructuras de datos con 5 ejercicios diarios. Esto fortalece tu base antes de frameworks avanzados.',
        priority: 'high',
        route: '/learning-path'
      },
      {
        title: 'Construye un Proyecto Full-Stack',
        description: 'Desarrolla una aplicación completa desde cero. Incluye frontend, backend, base de datos y deployment en la nube.',
        priority: 'high',
        route: '/settings'
      },
      {
        title: 'Practica con LeetCode/HackerRank',
        description: 'Resuelve 3 problemas Medium por semana. Esto es crucial para entrevistas técnicas y mejora tu pensamiento algorítmico.',
        priority: 'medium',
        route: '/assessment'
      }
    ],
    education: [
      {
        title: 'Domina la Planificación de Clases',
        description: 'Diseña 5 planes de clase completos con objetivos, actividades y evaluación. Practica diferentes metodologías de enseñanza.',
        priority: 'high',
        route: '/learning-path'
      },
      {
        title: 'Crea Material Didáctico Interactivo',
        description: 'Desarrolla recursos educativos digitales usando Canva, PowerPoint o herramientas interactivas para diferentes niveles.',
        priority: 'high',
        route: '/settings'
      },
      {
        title: 'Estudia Casos de Manejo de Aula',
        description: 'Analiza situaciones reales de comportamiento y diseña estrategias de intervención basadas en disciplina positiva.',
        priority: 'medium',
        route: '/review'
      }
    ],
    health: [
      {
        title: 'Practica Protocolos Clínicos',
        description: 'Repasa y practica procedimientos básicos: asepsia, signos vitales, administración de medicamentos. La bioseguridad es fundamental.',
        priority: 'high',
        route: '/learning-path'
      },
      {
        title: 'Memoriza Farmacología Esencial',
        description: 'Estudia las 50 interacciones medicamentosas más críticas. Usa flashcards para memorizar dosis y contraindicaciones.',
        priority: 'high',
        route: '/review'
      },
      {
        title: 'Simula Casos Clínicos',
        description: 'Practica con 10 casos clínicos de diferentes especialidades. Desarrolla anamnesis, exploración física y diagnóstico diferencial.',
        priority: 'medium',
        route: '/assessment'
      }
    ],
    business: [
      {
        title: 'Analiza Estados Financieros Reales',
        description: 'Descarga reportes de 3 empresas públicas y calcula ratios de liquidez, rentabilidad y endeudamiento. Compara con competidores.',
        priority: 'high',
        route: '/learning-path'
      },
      {
        title: 'Domina Excel Avanzado',
        description: 'Practica con tablas dinámicas, macros y dashboards usando datasets reales. Crea KPIs empresariales automatizados.',
        priority: 'high',
        route: '/assessment'
      },
      {
        title: 'Diseña un Plan de Negocios Completo',
        description: 'Desarrolla modelo Canvas, análisis FODA, proyecciones financieras y estrategia de marketing para un emprendimiento.',
        priority: 'medium',
        route: '/settings'
      }
    ],
    engineering: [
      {
        title: 'Resuelve Problemas de Cálculo',
        description: 'Practica 15 ejercicios de resistencia de materiales, termodinámica o circuitos (según tu especialidad). Domina las bases.',
        priority: 'high',
        route: '/learning-path'
      },
      {
        title: 'Domina Software de Diseño CAD',
        description: 'Diseña 3 proyectos completos en AutoCAD/SolidWorks/CATIA con planos, acotaciones y especificaciones técnicas.',
        priority: 'high',
        route: '/settings'
      },
      {
        title: 'Estudia Normas y Códigos',
        description: 'Memoriza requisitos de normativas técnicas de tu especialidad. Esto es esencial para el ejercicio profesional.',
        priority: 'medium',
        route: '/review'
      }
    ],
    design: [
      {
        title: 'Crea un Portafolio Profesional',
        description: 'Diseña 5 proyectos completos de alta calidad mostrando tu rango creativo. Publícalos en Behance o Dribbble.',
        priority: 'high',
        route: '/settings'
      },
      {
        title: 'Domina Herramientas Adobe',
        description: 'Practica técnicas avanzadas en Photoshop, Illustrator o After Effects. Replica 10 diseños profesionales para mejorar.',
        priority: 'high',
        route: '/learning-path'
      },
      {
        title: 'Estudia Principios de Diseño',
        description: 'Analiza 20 diseños profesionales identificando composición, jerarquía visual, color y tipografía. Aplica lo aprendido.',
        priority: 'medium',
        route: '/review'
      }
    ],
    law: [
      {
        title: 'Practica Redacción de Escritos Jurídicos',
        description: 'Redacta 5 demandas, recursos o contratos aplicando metodología jurídica. Revisa jurisprudencia relevante para fundamentar.',
        priority: 'high',
        route: '/learning-path'
      },
      {
        title: 'Memoriza Normativa Fundamental',
        description: 'Estudia artículos clave de la Constitución y códigos principales de tu jurisdicción. Usa flashcards para retención.',
        priority: 'high',
        route: '/review'
      },
      {
        title: 'Analiza Casos Jurisprudenciales',
        description: 'Estudia 10 sentencias emblemáticas de tu área de interés. Identifica ratio decidendi y obiter dicta.',
        priority: 'medium',
        route: '/assessment'
      }
    ],
    communication: [
      {
        title: 'Crea un Portafolio Multimedia',
        description: 'Produce 5 piezas periodísticas/publicitarias en diferentes formatos: escrito, audio, video. Publica en medios o portfolio digital.',
        priority: 'high',
        route: '/settings'
      },
      {
        title: 'Practica Redacción Periodística',
        description: 'Escribe 10 notas siguiendo estructura de pirámide invertida. Aplica las 5W y verifica todas tus fuentes.',
        priority: 'high',
        route: '/learning-path'
      },
      {
        title: 'Desarrolla Habilidades Audiovisuales',
        description: 'Produce 3 videos cortos aplicando principios de narrativa, edición y postproducción. Practica con software profesional.',
        priority: 'medium',
        route: '/assessment'
      }
    ],
    sciences: [
      {
        title: 'Diseña Experimentos Completos',
        description: 'Desarrolla 5 diseños experimentales con hipótesis, variables, control y análisis estadístico. Practica método científico riguroso.',
        priority: 'high',
        route: '/learning-path'
      },
      {
        title: 'Domina Técnicas de Laboratorio',
        description: 'Practica protocolos de biología molecular, química analítica o biotecnología según tu especialidad. Sigue normas de bioseguridad.',
        priority: 'high',
        route: '/assessment'
      },
      {
        title: 'Lee Artículos Científicos',
        description: 'Analiza 10 papers recientes de revistas indexadas en tu área. Identifica metodología, resultados y conclusiones. Practica pensamiento crítico.',
        priority: 'medium',
        route: '/review'
      }
    ],
    agriculture: [
      {
        title: 'Diseña un Plan de Cultivo Completo',
        description: 'Desarrolla planificación agrícola desde preparación de suelo hasta cosecha. Incluye fertilización, riego, control de plagas y proyección de costos.',
        priority: 'high',
        route: '/learning-path'
      },
      {
        title: 'Practica Manejo Integrado de Plagas',
        description: 'Identifica 20 plagas comunes y diseña estrategias MIP con control biológico, cultural y químico responsable.',
        priority: 'high',
        route: '/assessment'
      },
      {
        title: 'Analiza Suelos y Fertilidad',
        description: 'Interpreta 5 análisis de suelo reales. Calcula requerimientos de NPK y diseña plan de enmiendas y fertilización.',
        priority: 'medium',
        route: '/review'
      }
    ],
    hospitality: [
      {
        title: 'Practica Protocolos de Servicio',
        description: 'Simula 10 situaciones de atención al cliente (check-in, quejas, upselling). Aplica técnicas de servicio 5 estrellas.',
        priority: 'high',
        route: '/learning-path'
      },
      {
        title: 'Diseña Menús y Costeo',
        description: 'Crea 3 menús completos con fichas técnicas, costos de ingredientes, pricing y márgenes de utilidad.',
        priority: 'high',
        route: '/assessment'
      },
      {
        title: 'Estudia Revenue Management',
        description: 'Analiza estrategias de precios dinámicos en hotelería. Practica con simuladores de ocupación y optimización de ingresos.',
        priority: 'medium',
        route: '/settings'
      }
    ],
    trades: [
      {
        title: 'Practica Lectura de Planos',
        description: 'Interpreta 10 planos técnicos (eléctricos, mecánicos o estructurales según tu oficio). Identifica simbología y especificaciones.',
        priority: 'high',
        route: '/learning-path'
      },
      {
        title: 'Perfecciona Técnicas de tu Oficio',
        description: 'Practica procedimientos técnicos específicos (soldadura, instalaciones eléctricas, plomería). Sigue normas de seguridad estrictamente.',
        priority: 'high',
        route: '/assessment'
      },
      {
        title: 'Obtén Certificaciones Técnicas',
        description: 'Prepárate para certificaciones profesionales de tu área. Estudia códigos, normativas y requisitos de seguridad.',
        priority: 'medium',
        route: '/review'
      }
    ]
  };

  return recommendationsByCategory[category || 'tech'] || recommendationsByCategory.tech;
};

export const RecommendationModal: React.FC<RecommendationModalProps> = ({
  isOpen,
  onClose
}) => {
  const navigate = useNavigate();
  const { onboardingData } = useOnboarding();

  const recommendations = getCareerRecommendations(
    onboardingData.selectedCareer?.id,
    onboardingData.selectedCareer?.category
  );

  return (
    <AnimatePresence>
      {isOpen && (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-6"
      >
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
        className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
      >
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-[#0052B4] to-[#0B192C] p-6 flex items-center justify-between rounded-t-2xl">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
              <Lightbulb className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="font-bold text-xl text-white">Recomendaciones para {onboardingData.selectedCareer?.name || 'tu carrera'}</h2>
              <p className="text-sm text-white/80">Basadas en tu progreso y objetivos</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-white/80 hover:text-white transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4">
          {recommendations.map((rec, index) => (
            <div
              key={index}
              className="bg-[#F8F9FA] rounded-xl p-5 border-l-4 border-[#0052B4]"
            >
              <div className="flex items-start justify-between mb-3">
                <h3 className="font-bold text-[#1A1A1A]">{rec.title}</h3>
                {rec.priority === 'high' && (
                  <span className="bg-[#DC2626] text-white text-xs px-2 py-1 rounded-full font-semibold">
                    PRIORITARIA
                  </span>
                )}
              </div>
              <p className="text-sm text-[#404040] mb-4">{rec.description}</p>
              <SPButton variant="primary" size="sm" onClick={() => {
                onClose();
                navigate(rec.route);
              }}>
                Ir Ahora
              </SPButton>
            </div>
          ))}

          {/* Summary */}
          <div className="bg-gradient-to-br from-[#F0F7FF] to-[#E0F2FE] rounded-xl p-5 mt-6">
            <div className="flex items-start gap-3">
              <CheckCircle className="w-6 h-6 text-[#0052B4] flex-shrink-0" />
              <div>
                <h4 className="font-bold text-[#1A1A1A] mb-2">¿Por qué estas recomendaciones?</h4>
                <p className="text-sm text-[#404040]">
                  {onboardingData.selectedCareer
                    ? `Estas recomendaciones están diseñadas específicamente para ${onboardingData.userType === 'student' ? 'estudiantes' : 'profesionales'} de ${onboardingData.selectedCareer.name}. Nuestro algoritmo analiza tu progreso y las competencias más demandadas en tu campo.`
                    : 'Nuestro algoritmo analiza tu progreso, tus objetivos, y las mejores prácticas de aprendizaje para sugerirte los siguientes pasos más efectivos.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
      </motion.div>
      )}
    </AnimatePresence>
  );
};
