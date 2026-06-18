import React, { useState } from 'react';
import { AppSidebar } from '../components/organisms/AppSidebar';
import { SPButton } from '../components/atoms/SPButton';
import { GeneratePlanModal } from '../components/organisms/GeneratePlanModal';
import { useOnboarding } from '../context/OnboardingContext';
import { getFlashcardsByCareer } from '../data/careerContent';
import { CheckCircle, XCircle, ThumbsUp, ThumbsDown, Sparkles } from 'lucide-react';

export const ReviewPage: React.FC = () => {
  const { onboardingData } = useOnboarding();
  const [currentCard, setCurrentCard] = useState(0);
  const [showGeneratePlan, setShowGeneratePlan] = useState(false);
  const [userAnswer, setUserAnswer] = useState('');
  const [validationResult, setValidationResult] = useState<{
    isCorrect: boolean;
    feedback: string;
  } | null>(null);
  const [masteredCount, setMasteredCount] = useState(0);
  const [reviewCount, setReviewCount] = useState(0);

  const flashcards = getFlashcardsByCareer(onboardingData.selectedCareer?.category || 'default');

  const card = flashcards[currentCard];
  const progress = ((currentCard + 1) / flashcards.length) * 100;

  const validateAnswer = () => {
    if (!userAnswer.trim()) {
      return;
    }

    // Simple AI-like validation: check if key concepts from the answer are in user's response
    const correctAnswer = card.answer.toLowerCase();
    const userResponse = userAnswer.toLowerCase();

    // Extract key terms from the correct answer (words longer than 4 chars)
    const keyTerms = correctAnswer
      .split(/[\s,.:;!?()]+/)
      .filter(word => word.length > 4);

    // Check how many key terms are present in user's answer
    const matchedTerms = keyTerms.filter(term => userResponse.includes(term));
    const matchRate = keyTerms.length > 0 ? matchedTerms.length / keyTerms.length : 0;

    // Consider correct if more than 60% of key terms are present
    const isCorrect = matchRate > 0.6;

    setValidationResult({
      isCorrect,
      feedback: isCorrect
        ? `¡Excelente! Tu respuesta captura los conceptos clave: ${matchedTerms.slice(0, 3).join(', ')}. ${card.answer}`
        : `Tu respuesta está incompleta. La respuesta correcta incluye: ${card.answer}`
    });
  };

  const handleNext = (mastered: boolean) => {
    if (mastered) {
      setMasteredCount(masteredCount + 1);
    } else {
      setReviewCount(reviewCount + 1);
    }

    if (currentCard < flashcards.length - 1) {
      setCurrentCard(currentCard + 1);
      setUserAnswer('');
      setValidationResult(null);
    }
  };

  return (
    <div className="flex min-h-screen bg-[#F8F9FA]">
      <AppSidebar />

      <main className="flex-1 ml-72 p-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-[#1A1A1A] mb-2">
              Repaso Diario de {onboardingData.selectedCareer?.name || 'tu área'}
            </h1>
            <p className="text-[#404040]">
              {onboardingData.selectedCareer
                ? `Fortalece tu conocimiento en ${onboardingData.selectedCareer.name} con flashcards personalizadas`
                : 'Fortalece tu retención con micro-repasos interactivos'}
            </p>
          </div>

          {/* Progress */}
          <div className="bg-white rounded-xl p-6 border border-[rgba(0,0,0,0.1)] mb-6">
            <div className="flex items-center justify-between mb-3">
              <span className="font-semibold text-[#1A1A1A]">
                Tarjeta {currentCard + 1} de {flashcards.length}
              </span>
              <span className="text-[#0052B4] font-bold">{Math.round(progress)}%</span>
            </div>
            <div className="w-full bg-[#F8F9FA] rounded-full h-2 overflow-hidden">
              <div
                className="bg-gradient-to-r from-[#0052B4] to-[#00C853] h-full rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {/* Interactive Flashcard */}
          <div className="bg-white rounded-2xl p-8 border border-[rgba(0,0,0,0.1)] mb-6">
            {/* Question */}
            <div className="mb-6">
              <div className="flex items-center gap-2 mb-3">
                <Sparkles className="w-5 h-5 text-[#0052B4]" />
                <h3 className="font-semibold text-[#404040]">Pregunta</h3>
              </div>
              <p className="text-2xl font-bold text-[#1A1A1A]">
                {card.question}
              </p>
            </div>

            {/* Answer Input */}
            <div className="mb-4">
              <label className="block font-semibold text-[#1A1A1A] mb-3">
                Tu Respuesta
              </label>
              <textarea
                value={userAnswer}
                onChange={(e) => setUserAnswer(e.target.value)}
                placeholder="Escribe tu respuesta aquí..."
                disabled={validationResult !== null}
                className="w-full p-4 border border-[rgba(0,0,0,0.1)] rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-[#0052B4] transition-all disabled:bg-[#F8F9FA] disabled:cursor-not-allowed"
                rows={4}
              />
            </div>

            {/* Validate Button */}
            {!validationResult && (
              <SPButton
                variant="primary"
                onClick={validateAnswer}
                disabled={!userAnswer.trim()}
                className="w-full"
              >
                Validar con IA
              </SPButton>
            )}

            {/* Validation Feedback */}
            {validationResult && (
              <div className={`mt-4 p-6 rounded-xl ${
                validationResult.isCorrect
                  ? 'bg-[#DCFCE7] border border-[#00C853]'
                  : 'bg-[#FEE2E2] border border-[#DC2626]'
              }`}>
                <div className="flex items-start gap-3">
                  {validationResult.isCorrect ? (
                    <CheckCircle className="w-6 h-6 text-[#00C853] flex-shrink-0 mt-1" />
                  ) : (
                    <XCircle className="w-6 h-6 text-[#DC2626] flex-shrink-0 mt-1" />
                  )}
                  <div>
                    <h4 className={`font-bold mb-2 ${
                      validationResult.isCorrect ? 'text-[#00C853]' : 'text-[#DC2626]'
                    }`}>
                      {validationResult.isCorrect ? '¡Correcto!' : 'Incorrecto'}
                    </h4>
                    <p className="text-[#1A1A1A] leading-relaxed">
                      {validationResult.feedback}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          {validationResult && (
            <div className="flex gap-4">
              <button
                onClick={() => handleNext(false)}
                className="flex-1 flex items-center justify-center gap-3 bg-white hover:bg-[#FEE2E2] border-2 border-[#DC2626] text-[#DC2626] rounded-xl p-4 transition-all"
              >
                <ThumbsDown className="w-5 h-5" />
                <span className="font-semibold">Necesito Repasar</span>
              </button>
              <button
                onClick={() => handleNext(true)}
                className="flex-1 flex items-center justify-center gap-3 bg-[#00C853] hover:bg-[#00a344] text-white rounded-xl p-4 transition-all"
              >
                <ThumbsUp className="w-5 h-5" />
                <span className="font-semibold">Lo Domino</span>
              </button>
            </div>
          )}

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 mt-6">
            <div className="bg-white rounded-xl p-4 border border-[rgba(0,0,0,0.1)] text-center">
              <p className="text-2xl font-bold text-[#00C853]">{masteredCount}</p>
              <p className="text-sm text-[#404040]">Dominadas</p>
            </div>
            <div className="bg-white rounded-xl p-4 border border-[rgba(0,0,0,0.1)] text-center">
              <p className="text-2xl font-bold text-[#F59E0B]">{reviewCount}</p>
              <p className="text-sm text-[#404040]">Para Repasar</p>
            </div>
            <div className="bg-white rounded-xl p-4 border border-[rgba(0,0,0,0.1)] text-center">
              <p className="text-2xl font-bold text-[#0052B4]">
                {masteredCount + reviewCount > 0
                  ? Math.round((masteredCount / (masteredCount + reviewCount)) * 100)
                  : 0}%
              </p>
              <p className="text-sm text-[#404040]">Retención</p>
            </div>
          </div>

          {/* Improve CTA */}
          <div className="mt-6 bg-[#F0F7FF] border border-[#0052B4]/20 rounded-xl p-5">
            <h3 className="font-semibold text-[#1A1A1A] mb-2">
              ¿Quieres mejorar tu retención?
            </h3>
            <p className="text-sm text-[#404040] mb-4">
              Genera un plan de repaso personalizado basado en tus áreas de mejora
            </p>
            <SPButton variant="primary" size="sm" onClick={() => setShowGeneratePlan(true)}>
              Generar Plan de Repaso
            </SPButton>
          </div>
        </div>

        {/* Generate Plan Modal */}
        <GeneratePlanModal
          isOpen={showGeneratePlan}
          onClose={() => setShowGeneratePlan(false)}
          context="assessment"
        />
      </main>
    </div>
  );
};
