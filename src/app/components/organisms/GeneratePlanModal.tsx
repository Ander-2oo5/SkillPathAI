import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router';
import { X, Sparkles, Target, Clock, TrendingUp } from 'lucide-react';
import { SPButton } from '../atoms/SPButton';

interface GeneratePlanModalProps {
  isOpen: boolean;
  onClose: () => void;
  context?: string;
}

export const GeneratePlanModal: React.FC<GeneratePlanModalProps> = ({
  isOpen,
  onClose,
  context = 'general'
}) => {
  const navigate = useNavigate();
  const [generating, setGenerating] = React.useState(false);

  const handleGenerate = async () => {
    setGenerating(true);

    // Simular generación de plan
    await new Promise(resolve => setTimeout(resolve, 2000));

    setGenerating(false);
    onClose();
    navigate('/onboarding-result');
  };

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
        <div className="sticky top-0 bg-white border-b border-[rgba(0,0,0,0.1)] p-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-[#0052B4] to-[#0B192C] rounded-xl flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="font-bold text-xl text-[#1A1A1A]">Generar Plan Personalizado</h2>
              <p className="text-sm text-[#404040]">Potenciado por IA</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-[#404040] hover:text-[#1A1A1A] transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* AI Info */}
          <div className="bg-gradient-to-br from-[#F0F7FF] to-[#E0F2FE] rounded-xl p-6 border border-[#0052B4]/20">
            <h3 className="font-bold text-[#1A1A1A] mb-3">¿Qué incluye tu plan?</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <Target className="w-5 h-5 text-[#0052B4] flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-[#1A1A1A] text-sm">Objetivos Personalizados</p>
                  <p className="text-xs text-[#404040]">Basados en tu perfil y experiencia</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-[#0052B4] flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-[#1A1A1A] text-sm">Cronograma Realista</p>
                  <p className="text-xs text-[#404040]">Adaptado a tu disponibilidad de tiempo</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <TrendingUp className="w-5 h-5 text-[#0052B4] flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-[#1A1A1A] text-sm">Ruta Optimizada</p>
                  <p className="text-xs text-[#404040]">Secuencia de aprendizaje basada en datos del mercado</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Context Info */}
          {context !== 'general' && (
            <div className="bg-[#F8F9FA] rounded-xl p-4">
              <p className="text-sm text-[#404040]">
                <strong className="text-[#1A1A1A]">Contexto:</strong>{' '}
                {context === 'simulator' && 'Generaremos un plan para cerrar las brechas de habilidades identificadas.'}
                {context === 'analysis' && 'Crearemos una ruta enfocada en las habilidades más demandadas del mercado.'}
                {context === 'assessment' && 'Tu plan se ajustará según los resultados de tu evaluación.'}
              </p>
            </div>
          )}

          {/* Action */}
          <div className="flex gap-3">
            <SPButton variant="secondary" onClick={onClose} className="flex-1">
              Cancelar
            </SPButton>
            <SPButton
              variant="success"
              onClick={handleGenerate}
              className="flex-1"
              disabled={generating}
            >
              {generating ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                  Generando...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 mr-2" />
                  Generar Mi Plan
                </>
              )}
            </SPButton>
          </div>
        </div>
      </motion.div>
      </motion.div>
      )}
    </AnimatePresence>
  );
};
