import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { AnimatedPage, StaggerContainer, StaggerItem } from '../components/animations';
import { CheckCircle2, XCircle, ArrowRight, Loader2 } from 'lucide-react';
import { useOnboarding } from '../context/OnboardingContext';
import { api } from '../../lib/api';
import { SPButton } from '../components/atoms/SPButton';
import { SkillPathLogo } from '../components/organisms/SkillPathLogo';

interface Question {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  difficulty: string;
  explanation?: string;
}

export const OnboardingAssessmentPage: React.FC = () => {
  const navigate = useNavigate();
  const { onboardingData, updateOnboardingData } = useOnboarding();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [userAnswers, setUserAnswers] = useState<number[]>([]);
  const [showFeedback, setShowFeedback] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [wrongQuestionIds, setWrongQuestionIds] = useState<string[]>([]);

  useEffect(() => {
    const careerId = onboardingData.selectedCareer?.id;
    const categoryId = onboardingData.selectedCareer?.category;
    if (!categoryId || !careerId) {
      navigate('/onboarding');
      return;
    }
    setLoading(true);
    setError(null);
    api.ai.assessment.generate({
      careerId,
      categoryId,
      experienceLevel: onboardingData.experienceLevel || 'beginner',
      count: 5,
    })
      .then(setQuestions)
      .catch((err: any) => setError(err.message || 'Error al generar preguntas'))
      .finally(() => setLoading(false));
  }, [onboardingData.selectedCareer, onboardingData.experienceLevel, navigate]);

  if (loading || !onboardingData.selectedCareer) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#F8F9FA] to-white flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-[#0052B4]" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#F8F9FA] to-white flex items-center justify-center px-6">
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-[rgba(0,0,0,0.1)] text-center max-w-md">
          <div className="w-16 h-16 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-4">
            <XCircle className="w-8 h-8 text-red-500" />
          </div>
          <h2 className="text-xl font-bold text-[#1A1A1A] mb-2">Error al generar preguntas</h2>
          <p className="text-[#404040] text-sm mb-6">{error}</p>
          <SPButton variant="primary" onClick={() => window.location.reload()}>
            Reintentar
          </SPButton>
        </div>
      </div>
    );
  }

  const currentQuestion = questions[currentQuestionIndex];

  const handleAnswerSelect = (optionIndex: number) => {
    if (!showFeedback) {
      setSelectedAnswer(optionIndex);
    }
  };

  const handleConfirmAnswer = () => {
    if (selectedAnswer === null) return;

    setShowFeedback(true);
    const newAnswers = [...userAnswers, selectedAnswer];
    setUserAnswers(newAnswers);

    setTimeout(() => {
      if (currentQuestionIndex < questions.length - 1) {
        setCurrentQuestionIndex(currentQuestionIndex + 1);
        setSelectedAnswer(null);
        setShowFeedback(false);
      } else {
        const correctCount = newAnswers.filter(
          (answer, idx) => answer === questions[idx].correctAnswer
        ).length;
        const scorePercentage = Math.round((correctCount / questions.length) * 100);

        const wrongIds = questions
          .filter((q, idx) => newAnswers[idx] !== q.correctAnswer)
          .map((q) => q.id);
        setWrongQuestionIds(wrongIds);
        localStorage.setItem('wrongQuestionIds', JSON.stringify(wrongIds));

        updateOnboardingData({ assessmentScore: scorePercentage });
        setIsComplete(true);
      }
    }, 1500);
  };

  const handleFinish = () => {
    navigate('/onboarding-result');
  };

  if (isComplete) {
    const correctCount = userAnswers.filter(
      (answer, idx) => answer === questions[idx].correctAnswer
    ).length;
    const scorePercentage = Math.round((correctCount / questions.length) * 100);

    return (
      <div className="min-h-screen bg-gradient-to-br from-[#F8F9FA] to-white flex items-center justify-center px-6">
        <div className="w-full max-w-2xl">
          <div className="flex justify-center mb-8">
            <SkillPathLogo size="lg" variant="full" />
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-sm border border-[rgba(0,0,0,0.1)] text-center">
            <div className="mb-6">
              <div className="w-20 h-20 rounded-full bg-[#0052B4]/10 flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-10 h-10 text-[#0052B4]" />
              </div>
              <h1 className="text-3xl font-bold text-[#1A1A1A] mb-2">¡Evaluación Completada!</h1>
              <p className="text-[#404040]">Has respondido todas las preguntas</p>
            </div>

            <div className="bg-gradient-to-br from-[#0052B4] to-[#003d8a] rounded-xl p-8 mb-6">
              <div className="text-white">
                <p className="text-sm uppercase tracking-wide mb-2 opacity-90">Tu Puntuación</p>
                <p className="text-6xl font-bold mb-2">{scorePercentage}%</p>
                <p className="text-sm opacity-90">
                  {correctCount} de {questions.length} respuestas correctas
                </p>
              </div>
            </div>

            <SPButton variant="primary" size="lg" onClick={handleFinish} className="w-full">
              Ver Mi Ruta de Aprendizaje <ArrowRight className="ml-2 w-5 h-5" />
            </SPButton>
          </div>
        </div>
      </div>
    );
  }

  const progress = ((currentQuestionIndex + 1) / questions.length) * 100;
  const isCorrect = selectedAnswer === currentQuestion.correctAnswer;

  return (
    <AnimatedPage>
      <div className="min-h-screen bg-gradient-to-br from-[#F8F9FA] to-white px-6 py-12">
        <div className="max-w-3xl mx-auto">
        <div className="flex justify-center mb-8">
          <SkillPathLogo size="lg" variant="full" />
        </div>

        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <p className="text-sm font-medium text-[#404040]">
              Pregunta {currentQuestionIndex + 1} de {questions.length}
            </p>
            <p className="text-sm font-medium text-[#0052B4]">{Math.round(progress)}%</p>
          </div>
          <div className="w-full bg-[rgba(0,0,0,0.1)] rounded-full h-2">
            <div
              className="bg-[#0052B4] h-2 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="bg-white rounded-2xl p-8 shadow-sm border border-[rgba(0,0,0,0.1)]">
          <div className="mb-6">
            <span className="inline-block px-3 py-1 bg-[#0052B4]/10 text-[#0052B4] text-xs font-semibold rounded-full mb-4">
              {currentQuestion.difficulty === 'advanced' ? 'Avanzado' :
               currentQuestion.difficulty === 'intermediate' ? 'Intermedio' : 'Básico'}
            </span>
            <h2 className="text-2xl font-bold text-[#1A1A1A] mb-2">
              {currentQuestion.question}
            </h2>
          </div>

          <StaggerContainer className="space-y-3 mb-6">
            {currentQuestion.options.map((option, index) => {
              const isSelected = selectedAnswer === index;
              const showCorrect = showFeedback && index === currentQuestion.correctAnswer;
              const showIncorrect = showFeedback && isSelected && !isCorrect;

              return (
                <StaggerItem key={index}>
                <button
                  onClick={() => handleAnswerSelect(index)}
                  disabled={showFeedback}
                  className={`w-full text-left p-4 rounded-xl border-2 transition-all ${
                    showCorrect
                      ? 'border-[#10B981] bg-[#10B981]/10'
                      : showIncorrect
                      ? 'border-[#DC2626] bg-[#DC2626]/10'
                      : isSelected
                      ? 'border-[#0052B4] bg-[#0052B4]/5'
                      : 'border-[rgba(0,0,0,0.1)] hover:border-[#0052B4]/50'
                  } ${showFeedback ? 'cursor-not-allowed' : 'cursor-pointer'}`}
                >
                  <div className="flex items-center justify-between">
                    <span className={`font-medium ${
                      showCorrect ? 'text-[#10B981]' :
                      showIncorrect ? 'text-[#DC2626]' :
                      isSelected ? 'text-[#0052B4]' : 'text-[#1A1A1A]'
                    }`}>
                      {option}
                    </span>
                    {showCorrect && <CheckCircle2 className="w-6 h-6 text-[#10B981]" />}
                    {showIncorrect && <XCircle className="w-6 h-6 text-[#DC2626]" />}
                  </div>
                </button>
                </StaggerItem>
              );
            })}
          </StaggerContainer>

          {showFeedback && (
            <div className={`p-4 rounded-xl mb-6 ${
              isCorrect ? 'bg-[#10B981]/10 border border-[#10B981]' : 'bg-[#DC2626]/10 border border-[#DC2626]'
            }`}>
              <p className={`font-semibold ${isCorrect ? 'text-[#10B981]' : 'text-[#DC2626]'}`}>
                {isCorrect ? '¡Correcto!' : 'Incorrecto'}
              </p>
              {!isCorrect && (
                <p className="text-sm text-[#404040] mt-1">
                  La respuesta correcta es: {currentQuestion.options[currentQuestion.correctAnswer]}
                </p>
              )}
            </div>
          )}

          {!showFeedback && (
            <SPButton
              variant="primary"
              size="lg"
              onClick={handleConfirmAnswer}
              disabled={selectedAnswer === null}
              className="w-full"
            >
              Confirmar Respuesta
            </SPButton>
          )}
        </div>
      </div>
    </div>
    </AnimatedPage>
  );
};
