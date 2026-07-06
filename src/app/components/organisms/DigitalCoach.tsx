import React, { useState, useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Bot, X, Send, Volume2, VolumeX, Sparkles } from 'lucide-react';
import { SPButton } from '../atoms/SPButton';
import { SPInput } from '../atoms/SPInput';
import { cn } from '../../../lib/utils';
import { useOnboarding } from '../../context/OnboardingContext';

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'coach';
  timestamp: Date;
}

// Colores personalizados por categoría de carrera
const categoryThemes: Record<string, { primary: string; secondary: string; accent: string; icon: string }> = {
  tech: { primary: '#0052B4', secondary: '#0B192C', accent: '#E0F2FE', icon: '💻' },
  engineering: { primary: '#0052B4', secondary: '#0B192C', accent: '#E0F2FE', icon: '⚙️' },
  health: { primary: '#0052B4', secondary: '#0B192C', accent: '#E0F2FE', icon: '🏥' },
  business: { primary: '#0052B4', secondary: '#0B192C', accent: '#E0F2FE', icon: '💼' },
  design: { primary: '#0052B4', secondary: '#0B192C', accent: '#E0F2FE', icon: '🎨' },
  education: { primary: '#0052B4', secondary: '#0B192C', accent: '#E0F2FE', icon: '📚' },
  law: { primary: '#0052B4', secondary: '#0B192C', accent: '#E0F2FE', icon: '⚖️' },
  communication: { primary: '#0052B4', secondary: '#0B192C', accent: '#E0F2FE', icon: '📡' },
  sciences: { primary: '#0052B4', secondary: '#0B192C', accent: '#E0F2FE', icon: '🔬' },
  agriculture: { primary: '#0052B4', secondary: '#0B192C', accent: '#E0F2FE', icon: '🌾' },
  hospitality: { primary: '#0052B4', secondary: '#0B192C', accent: '#E0F2FE', icon: '🍽️' },
  trades: { primary: '#0052B4', secondary: '#0B192C', accent: '#E0F2FE', icon: '🔨' },
  default: { primary: '#0052B4', secondary: '#0B192C', accent: '#E0F2FE', icon: '🎯' }
};

export const DigitalCoach: React.FC = () => {
  const { onboardingData } = useOnboarding();
  const [isOpen, setIsOpen] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: `¡Hola! Soy tu Coach Digital de SkillPath AI${onboardingData.selectedCareer ? ` especializado en ${onboardingData.selectedCareer.name}` : ''}. ¿En qué puedo ayudarte hoy?`,
      sender: 'coach',
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');

  const category = onboardingData.selectedCareer?.category || 'default';
  const theme = categoryThemes[category] || categoryThemes.default;

  // Auto-scroll al final de los mensajes
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Función para convertir texto a voz
  const speak = (text: string) => {
    if (!voiceEnabled || !window.speechSynthesis) return;

    // Cancelar cualquier síntesis en curso
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'es-ES';
    utterance.rate = 0.95;
    utterance.pitch = 1.0;

    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    window.speechSynthesis.speak(utterance);
  };

  // Detener síntesis de voz
  const stopSpeaking = () => {
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
  };

  const toggleVoice = () => {
    if (voiceEnabled) {
      stopSpeaking();
    }
    setVoiceEnabled(!voiceEnabled);
  };

  const suggestedQuestions = [
    '¿Qué habilidad debo aprender primero?',
    '¿Cómo puedo mejorar mi empleabilidad?',
    'Necesito motivación para continuar',
    'Recomiéndame un proyecto práctico'
  ];

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: messages.length + 1,
      text: inputValue,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages([...messages, userMessage]);
    const questionText = inputValue;
    setInputValue('');

    // Simular respuesta del coach
    setTimeout(() => {
      const responseText = getCoachResponse(questionText);
      const coachResponse: Message = {
        id: messages.length + 2,
        text: responseText,
        sender: 'coach',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, coachResponse]);

      // Hablar la respuesta si la voz está activada
      speak(responseText);
    }, 1000);
  };

  const getCoachResponse = (question: string): string => {
    const lowerQ = question.toLowerCase();
    const category = onboardingData.selectedCareer?.category || 'default';
    const careerName = onboardingData.selectedCareer?.name || 'tu área';

    // Respuestas específicas por categoría
    const responses: Record<string, {
      habilidad: string;
      empleabilidad: string;
      motivacion: string;
      proyecto: string;
    }> = {
      tech: {
        habilidad: 'Basándome en tu perfil en Tecnología, te recomiendo enfocarte en dominar estructuras de datos y algoritmos. Es fundamental para entrevistas técnicas y resolver problemas complejos.',
        empleabilidad: 'Para mejorar tu empleabilidad en Tech: 1) Construye un portafolio en GitHub con 3-5 proyectos completos, 2) Practica algoritmos en LeetCode/HackerRank, 3) Contribuye a proyectos open-source.',
        motivacion: '¡Vas muy bien en tu camino en Tecnología! Cada línea de código que escribes te acerca más a tu objetivo. Los mejores desarrolladores no nacieron sabiendo, aprendieron con persistencia. ¡Tú puedes!',
        proyecto: 'Te recomiendo crear una aplicación Full-Stack: frontend con React/Vue, backend con Node.js/Python, base de datos SQL/NoSQL, y despliégala en la nube. Esto demuestra habilidades completas.'
      },
      education: {
        habilidad: `Basándome en tu perfil en ${careerName}, te recomiendo dominar planificación de clases con objetivos SMART y metodologías activas. Es fundamental para destacar como docente efectivo.`,
        empleabilidad: 'Para mejorar tu empleabilidad en Educación: 1) Crea un portafolio con planes de clase y material didáctico, 2) Obtén certificaciones en tecnología educativa, 3) Practica metodologías innovadoras como aula invertida.',
        motivacion: '¡Excelente progreso en Educación! Cada estudiante que impactas positivamente es un logro invaluable. Los grandes docentes transforman vidas. ¡Sigue adelante, educador!',
        proyecto: 'Diseña una unidad didáctica completa de 2 semanas: objetivos de aprendizaje, actividades diarias, material didáctico interactivo, rúbricas de evaluación. Aplícala en práctica docente.'
      },
      health: {
        habilidad: `Para ${careerName}, te recomiendo dominar protocolos de bioseguridad y farmacología básica. Son competencias esenciales antes de procedimientos clínicos avanzados.`,
        empleabilidad: 'Para mejorar tu empleabilidad en Salud: 1) Practica casos clínicos simulados, 2) Obtén certificaciones (BLS, ACLS según tu área), 3) Realiza rotaciones en diferentes especialidades.',
        motivacion: '¡Vas muy bien en tu camino en Salud! Cada protocolo que dominas salva vidas. Los profesionales de salud son héroes cotidianos. ¡Tu dedicación hace la diferencia!',
        proyecto: 'Desarrolla un estudio de caso clínico completo: anamnesis, exploración física, diagnóstico diferencial, plan de tratamiento y seguimiento. Presenta con evidencia científica.'
      },
      business: {
        habilidad: `Para ${careerName}, te recomiendo dominar análisis financiero con ratios y Excel avanzado. Son habilidades críticas para toma de decisiones empresariales.`,
        empleabilidad: 'Para mejorar tu empleabilidad en Negocios: 1) Domina Excel con tablas dinámicas y macros, 2) Obtén certificaciones (Google Analytics, HubSpot), 3) Desarrolla casos de negocio reales.',
        motivacion: '¡Excelente progreso en Administración! Cada análisis que haces te prepara para liderar empresas. Los grandes empresarios empezaron como estudiantes dedicados. ¡Adelante!',
        proyecto: 'Desarrolla un plan de negocios completo: análisis FODA, modelo Canvas, proyecciones financieras a 3 años, estrategia de marketing. Presenta como pitch de inversión.'
      },
      engineering: {
        habilidad: `Para ${careerName}, te recomiendo dominar cálculos de resistencia de materiales y software CAD. Son competencias esenciales para cualquier proyecto de ingeniería.`,
        empleabilidad: 'Para mejorar tu empleabilidad en Ingeniería: 1) Domina software CAD (AutoCAD, SolidWorks), 2) Desarrolla proyectos técnicos con memorias de cálculo, 3) Obtén certificaciones profesionales.',
        motivacion: '¡Vas muy bien en Ingeniería! Cada cálculo preciso construye un futuro seguro. Los grandes ingenieros transforman ideas en realidad. ¡Tu trabajo importa!',
        proyecto: 'Diseña un proyecto completo: planos estructurales, memorias de cálculo, especificaciones técnicas, presupuesto y cronograma. Sigue normativas locales vigentes.'
      },
      design: {
        habilidad: `Para ${careerName}, te recomiendo dominar principios de composición visual y herramientas Adobe. Son fundamentales para comunicar ideas efectivamente.`,
        empleabilidad: 'Para mejorar tu empleabilidad en Diseño: 1) Crea portafolio en Behance/Dribbble con 5-10 proyectos, 2) Domina Adobe Suite completo, 3) Especialízate en UX/UI o Motion Graphics.',
        motivacion: '¡Excelente creatividad en Diseño! Cada proyecto que creas inspira y comunica. Los grandes diseñadores cambian cómo vemos el mundo. ¡Sigue creando!',
        proyecto: 'Desarrolla un proyecto de identidad visual completa: logotipo, paleta de colores, tipografía, papelería, aplicaciones digitales y manual de marca.'
      },
      law: {
        habilidad: `Para ${careerName}, te recomiendo dominar metodología jurídica y redacción de escritos. Son habilidades esenciales para ejercer el derecho efectivamente.`,
        empleabilidad: 'Para mejorar tu empleabilidad en Derecho: 1) Practica redacción de demandas y recursos, 2) Analiza jurisprudencia relevante, 3) Desarrolla habilidades de litigación oral.',
        motivacion: '¡Excelente progreso en Derecho! Cada caso que estudias defiende la justicia. Los grandes abogados transforman la sociedad. ¡Tu conocimiento marca la diferencia!',
        proyecto: 'Analiza un caso jurídico completo: hechos, normativa aplicable, jurisprudencia, argumentación legal, redacta demanda o recurso con fundamentación rigurosa.'
      },
      communication: {
        habilidad: `Para ${careerName}, te recomiendo dominar redacción periodística con estructura de pirámide invertida y producción audiovisual. Son competencias clave en comunicación moderna.`,
        empleabilidad: 'Para mejorar tu empleabilidad en Comunicación: 1) Crea portafolio multimedia (escrito, audio, video), 2) Domina software de edición (Premiere, Photoshop), 3) Publica en medios digitales.',
        motivacion: '¡Vas muy bien en Comunicación! Cada historia que cuentas informa y transforma. Los grandes comunicadores dan voz a quien no la tiene. ¡Sigue comunicando!',
        proyecto: 'Produce un reportaje multimedia completo: investigación, entrevistas, redacción, fotografía, video editado. Publica en plataforma digital con estrategia de difusión.'
      },
      sciences: {
        habilidad: `Para ${careerName}, te recomiendo dominar método científico con diseño experimental riguroso y técnicas de laboratorio. Son fundamentales para investigación de calidad.`,
        empleabilidad: 'Para mejorar tu empleabilidad en Ciencias: 1) Participa en proyectos de investigación, 2) Publica en revistas científicas, 3) Domina análisis estadístico (R, Python).',
        motivacion: '¡Excelente en Ciencias! Cada experimento que diseñas expande el conocimiento humano. Los grandes científicos hacen preguntas valientes. ¡Sigue investigando!',
        proyecto: 'Diseña experimento científico completo: hipótesis, variables, metodología, análisis estadístico, conclusiones. Presenta resultados en formato paper científico.'
      },
      agriculture: {
        habilidad: `Para ${careerName}, te recomiendo dominar manejo integrado de plagas y análisis de suelos. Son competencias críticas para producción agrícola sostenible.`,
        empleabilidad: 'Para mejorar tu empleabilidad en Agricultura: 1) Practica con análisis de suelos reales, 2) Diseña planes de cultivo completos, 3) Obtén certificaciones en agricultura orgánica/sostenible.',
        motivacion: '¡Vas muy bien en Agricultura! Cada cultivo que planificas alimenta a familias. Los grandes agrónomos nutren al mundo. ¡Tu trabajo es esencial!',
        proyecto: 'Desarrolla plan agrícola completo: preparación de suelo, cultivo seleccionado, calendario de fertilización/riego, manejo de plagas, proyección de costos y rendimiento.'
      },
      hospitality: {
        habilidad: `Para ${careerName}, te recomiendo dominar protocolos de servicio al cliente y gestión de operaciones. Son fundamentales para experiencias memorables en hospitalidad.`,
        empleabilidad: 'Para mejorar tu empleabilidad en Hotelería/Turismo: 1) Practica estándares de servicio 5 estrellas, 2) Aprende revenue management, 3) Domina idiomas extranjeros (inglés mínimo).',
        motivacion: '¡Excelente en Hospitalidad! Cada huésped que atiendes crea memorias inolvidables. Los grandes profesionales de turismo transforman experiencias. ¡Sigue brillando!',
        proyecto: 'Diseña propuesta de servicio completa: protocolo de atención, menú con costeo, estrategia de revenue management, plan de marketing turístico.'
      },
      trades: {
        habilidad: `Para ${careerName}, te recomiendo dominar lectura de planos técnicos y normas de seguridad. Son competencias esenciales para trabajo profesional de calidad.`,
        empleabilidad: 'Para mejorar tu empleabilidad en Oficios: 1) Obtén certificaciones técnicas oficiales, 2) Practica con proyectos reales supervisados, 3) Domina normativas y códigos vigentes.',
        motivacion: '¡Vas muy bien en tu Oficio! Cada trabajo que realizas construye infraestructura real. Los grandes técnicos son la base de la sociedad. ¡Tu habilidad vale oro!',
        proyecto: 'Ejecuta proyecto técnico completo: lectura de planos, cálculo de materiales, procedimiento según normativa, instalación/construcción, pruebas de verificación.'
      },
      default: {
        habilidad: 'Basándome en tu perfil, te recomiendo enfocarte en completar los módulos fundamentales primero. Esto creará una base sólida para habilidades más avanzadas.',
        empleabilidad: 'Para mejorar tu empleabilidad: 1) Construye un portafolio con proyectos reales, 2) Obtén certificaciones relevantes, 3) Practica habilidades constantemente.',
        motivacion: '¡Vas muy bien! Ya completaste el 74% de tu ruta. Recuerda que cada paso te acerca más a tu objetivo. La persistencia es clave del éxito. ¡Tú puedes!',
        proyecto: 'Te recomiendo desarrollar un proyecto práctico que demuestre tus habilidades principales. Documéntalo bien y agrégalo a tu portafolio profesional.'
      }
    };

    const categoryResponses = responses[category] || responses.default;

    if (lowerQ.includes('habilidad') || lowerQ.includes('aprender')) {
      return categoryResponses.habilidad;
    }
    if (lowerQ.includes('empleabilidad') || lowerQ.includes('mejorar')) {
      return categoryResponses.empleabilidad;
    }
    if (lowerQ.includes('motivación') || lowerQ.includes('motivacion') || lowerQ.includes('continuar')) {
      return categoryResponses.motivacion;
    }
    if (lowerQ.includes('proyecto')) {
      return categoryResponses.proyecto;
    }

    return `Entiendo tu pregunta sobre ${careerName}. Basándome en tu progreso actual y objetivos, te sugiero revisar tu Dashboard donde tengo recomendaciones personalizadas para ti.`;
  };

  const handleQuestionClick = (question: string) => {
    setInputValue(question);
  };

  return (
    <AnimatePresence>
      {/* Floating Button */}
      {!isOpen && (
        <motion.button
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          exit={{ scale: 0 }}
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 w-16 h-16 rounded-full shadow-lg hover:shadow-2xl transition-all flex items-center justify-center z-50 group animate-pulse hover:animate-none"
          style={{
            background: `linear-gradient(135deg, ${theme.primary} 0%, ${theme.secondary} 100%)`
          }}
        >
          <Bot className="w-8 h-8 text-white group-hover:scale-110 transition-transform" />
          <div className="absolute -top-2 -right-2 w-3 h-3 bg-[#00C853] rounded-full border-2 border-white" />
          <div className="absolute inset-0 rounded-full animate-ping opacity-20" style={{ backgroundColor: theme.primary }} />
        </motion.button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="fixed bottom-6 right-6 w-[420px] h-[650px] bg-white rounded-3xl shadow-2xl border border-[rgba(0,0,0,0.1)] flex flex-col z-50 animate-in slide-in-from-bottom-4 duration-300">
          {/* Header */}
          <div
            className="p-5 rounded-t-3xl flex items-center justify-between relative overflow-hidden"
            style={{
              background: `linear-gradient(135deg, ${theme.primary} 0%, ${theme.secondary} 100%)`
            }}
          >
            <div className="absolute inset-0 opacity-10">
              <Sparkles className="absolute top-2 right-4 w-6 h-6 text-white animate-pulse" />
              <Sparkles className="absolute bottom-4 right-12 w-4 h-4 text-white animate-pulse delay-150" />
            </div>
            <div className="flex items-center gap-3 relative z-10">
              <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border-2 border-white/30 shadow-lg">
                <Bot className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-white text-lg flex items-center gap-2">
                  Coach Digital
                  {isSpeaking && (
                    <span className="inline-flex gap-0.5">
                      <span className="w-1 h-3 bg-white rounded-full animate-pulse" />
                      <span className="w-1 h-4 bg-white rounded-full animate-pulse delay-75" />
                      <span className="w-1 h-3 bg-white rounded-full animate-pulse delay-150" />
                    </span>
                  )}
                </h3>
                <p className="text-xs text-white/90 flex items-center gap-1">
                  <span className="w-2 h-2 bg-[#00C853] rounded-full animate-pulse" />
                  {onboardingData.selectedCareer?.name || 'Asistente Personal'}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 relative z-10">
              <button
                onClick={toggleVoice}
                className={cn(
                  "text-white hover:bg-white/20 rounded-lg p-2 transition-all",
                  voiceEnabled && "bg-white/20"
                )}
                title={voiceEnabled ? "Desactivar voz" : "Activar voz"}
              >
                {voiceEnabled ? (
                  <Volume2 className="w-5 h-5" />
                ) : (
                  <VolumeX className="w-5 h-5" />
                )}
              </button>
              <button
                onClick={() => {
                  stopSpeaking();
                  setIsOpen(false);
                }}
                className="text-white hover:bg-white/20 rounded-lg p-2 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-gradient-to-b from-white to-gray-50/30">
            {messages.map((message, index) => (
              <div
                key={message.id}
                className={cn(
                  'flex gap-2 animate-in fade-in slide-in-from-bottom-2',
                  message.sender === 'user' ? 'justify-end' : 'justify-start'
                )}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {message.sender === 'coach' && (
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 shadow-md"
                    style={{ backgroundColor: theme.accent }}
                  >
                    <Bot className="w-4 h-4 text-[#0052B4]" />
                  </div>
                )}
                <div
                  className={cn(
                    'max-w-[75%] rounded-2xl px-5 py-3 shadow-sm',
                    message.sender === 'user'
                      ? 'text-white rounded-br-sm'
                      : 'text-[#1A1A1A] rounded-bl-sm'
                  )}
                  style={{
                    backgroundColor: message.sender === 'user' ? theme.primary : theme.accent
                  }}
                >
                  <p className="text-sm leading-relaxed">{message.text}</p>
                  <p className={cn(
                    "text-xs mt-1",
                    message.sender === 'user' ? 'text-white/70' : 'text-gray-500'
                  )}>
                    {message.timestamp.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>
            ))}

            {/* Suggested Questions */}
            {messages.length === 1 && (
              <div className="space-y-3 pt-4">
                <p className="text-xs font-semibold text-[#404040] text-center mb-3 flex items-center justify-center gap-2">
                  <Sparkles className="w-4 h-4" style={{ color: theme.primary }} />
                  Preguntas sugeridas
                </p>
                {suggestedQuestions.map((question, index) => (
                  <button
                    key={index}
                    onClick={() => handleQuestionClick(question)}
                    className="w-full text-left p-4 rounded-xl border-2 transition-all text-sm text-[#1A1A1A] hover:shadow-md hover:scale-[1.02] active:scale-95"
                    style={{
                      borderColor: theme.accent,
                      backgroundColor: 'white'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = theme.primary;
                      e.currentTarget.style.backgroundColor = theme.accent;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = theme.accent;
                      e.currentTarget.style.backgroundColor = 'white';
                    }}
                  >
                    <span className="font-medium">{question}</span>
                  </button>
                ))}
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-4 border-t border-[rgba(0,0,0,0.1)] bg-white rounded-b-3xl">
            <div className="flex gap-3">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Escribe tu pregunta..."
                className="flex-1 px-5 py-3 rounded-xl border-2 focus:outline-none transition-all text-sm"
                style={{
                  borderColor: theme.accent,
                  backgroundColor: 'white'
                }}
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = theme.primary;
                  e.currentTarget.style.backgroundColor = theme.accent;
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = theme.accent;
                  e.currentTarget.style.backgroundColor = 'white';
                }}
              />
              <button
                onClick={handleSendMessage}
                disabled={!inputValue.trim()}
                className="text-white p-3 rounded-xl hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all hover:scale-105 active:scale-95"
                style={{
                  background: `linear-gradient(135deg, ${theme.primary} 0%, ${theme.secondary} 100%)`
                }}
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
