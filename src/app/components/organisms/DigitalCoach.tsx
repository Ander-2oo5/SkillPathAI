import React, { useState, useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Bot, X, Send, Volume2, VolumeX, Sparkles, Loader2 } from 'lucide-react';
import { SPButton } from '../atoms/SPButton';
import { SPInput } from '../atoms/SPInput';
import { cn } from '../../../lib/utils';
import { useOnboarding } from '../../context/OnboardingContext';
import { api } from '../../../lib/api';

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
  const [isStreaming, setIsStreaming] = useState(false);
  const [streamingText, setStreamingText] = useState('');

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

  const handleSendMessage = async () => {
    if (!inputValue.trim() || isStreaming) return;

    const questionText = inputValue;
    const userMessage: Message = {
      id: messages.length + 1,
      text: questionText,
      sender: 'user',
      timestamp: new Date(),
    };

    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    setInputValue('');
    setIsStreaming(true);
    setStreamingText('');

    try {
      const chatMessages = updatedMessages.map((m) => ({
        role: m.sender === 'user' ? 'user' as const : 'assistant' as const,
        content: m.text,
      }));

      const res = await api.ai.coach.chat(chatMessages);

      if (!res.ok || !res.body) {
        throw new Error('Error en la respuesta del servidor');
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let accumulatedText = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value, { stream: true });
        accumulatedText += chunk;
        setStreamingText(accumulatedText);
      }

      const coachResponse: Message = {
        id: messages.length + 2,
        text: accumulatedText,
        sender: 'coach',
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, coachResponse]);
      setStreamingText('');
      speak(accumulatedText);
    } catch {
      const errorResponse: Message = {
        id: messages.length + 2,
        text: 'Lo siento, hubo un error al procesar tu pregunta. Por favor intenta de nuevo.',
        sender: 'coach',
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorResponse]);
    } finally {
      setIsStreaming(false);
      setStreamingText('');
    }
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

            {/* Streaming response */}
            {isStreaming && streamingText && (
              <div className="flex gap-2 justify-start">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 shadow-md"
                  style={{ backgroundColor: theme.accent }}
                >
                  <Bot className="w-4 h-4 text-[#0052B4]" />
                </div>
                <div
                  className="max-w-[75%] rounded-2xl px-5 py-3 shadow-sm text-[#1A1A1A] rounded-bl-sm"
                  style={{ backgroundColor: theme.accent }}
                >
                  <p className="text-sm leading-relaxed">{streamingText}</p>
                  <span className="inline-flex gap-0.5 mt-1">
                    <span className="w-1 h-3 bg-[#0052B4] rounded-full animate-pulse" />
                    <span className="w-1 h-4 bg-[#0052B4] rounded-full animate-pulse delay-75" />
                    <span className="w-1 h-3 bg-[#0052B4] rounded-full animate-pulse delay-150" />
                  </span>
                </div>
              </div>
            )}

            {/* Loading indicator */}
            {isStreaming && !streamingText && (
              <div className="flex gap-2 justify-start">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 shadow-md"
                  style={{ backgroundColor: theme.accent }}
                >
                  <Bot className="w-4 h-4 text-[#0052B4]" />
                </div>
                <div
                  className="max-w-[75%] rounded-2xl px-5 py-3 shadow-sm text-[#1A1A1A] rounded-bl-sm"
                  style={{ backgroundColor: theme.accent }}
                >
                  <Loader2 className="w-5 h-5 animate-spin text-[#0052B4]" />
                </div>
              </div>
            )}

            {/* Suggested Questions */}
            {messages.length === 1 && !isStreaming && (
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
