import React, { useState, useMemo, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { AnimatedPage, StaggerContainer, StaggerItem } from '../components/animations';
import { AppSidebar } from '../components/organisms/AppSidebar';
import { SPButton } from '../components/atoms/SPButton';
import { GeneratePlanModal } from '../components/organisms/GeneratePlanModal';
import { useOnboarding } from '../context/OnboardingContext';
import { api } from '../../lib/api';
import { CheckCircle, Clock, Award, Loader2 } from 'lucide-react';

interface Question {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  difficulty: string;
}

export const AssessmentPage: React.FC = () => {
  const navigate = useNavigate();
  const { onboardingData } = useOnboarding();
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [showGeneratePlan, setShowGeneratePlan] = useState(false);
  const [answers, setAnswers] = useState<(number | null)[]>([]);
  const [showResults, setShowResults] = useState(false);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [loading, setLoading] = useState(true);

  const selectedCareer = useMemo(() => {
    if (onboardingData.selectedCareer) return onboardingData.selectedCareer;
    const id = localStorage.getItem('careerId');
    const category = localStorage.getItem('careerCategory');
    const name = localStorage.getItem('careerName');
    if (id && category && name) {
      return { id, name, category, type: 'university' as const };
    }
    return null;
  }, [onboardingData.selectedCareer]);

  useEffect(() => {
    const categoryId = selectedCareer?.category || 'default';
    api.careers.getQuestions(categoryId)
      .then(setQuestions)
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [selectedCareer]);

  const question = questions[currentQuestion];
  const progress = questions.length > 0 ? ((currentQuestion + 1) / questions.length) * 100 : 0;

  const handleNextQuestion = () => {
    const newAnswers = [...answers];
    newAnswers[currentQuestion] = selectedAnswer;
    setAnswers(newAnswers);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(newAnswers[currentQuestion + 1] ?? null);
    } else {
      setShowResults(true);
    }
  };

  const calculateScore = () => {
    let correct = 0;
    answers.forEach((answer, index) => {
      if (answer === questions[index].correctAnswer) {
        correct++;
      }
    });
    return questions.length > 0 ? Math.round((correct / questions.length) * 100) : 0;
  };

  if (loading) {
    return (
      <div className="flex min-h-screen bg-[#F8F9FA]">
        <AppSidebar />
        <main className="flex-1 ml-72 p-8 flex items-center justify-center">
          <Loader2 className="w-8 h-8 animate-spin text-[#0052B4]" />
        </main>
      </div>
    );
  }

  return (
    <AnimatedPage>
      <div className="flex min-h-screen bg-[#F8F9FA]">
        <AppSidebar />

        <main className="flex-1 ml-72 p-8">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-[#1A1A1A] mb-2">
              Evaluación de {selectedCareer?.name || 'Conocimientos'}
            </h1>
            <p className="text-[#404040]">
              {selectedCareer
                ? `Valida tu nivel como ${onboardingData.userType === 'student' ? 'estudiante' : 'profesional'} de ${selectedCareer.name}`
                : 'Valida tu nivel de conocimientos en tu área de estudio'}
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 border border-[rgba(0,0,0,0.1)] mb-6">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-[#404040]" />
                <span className="font-semibold text-[#1A1A1A]">
                  Pregunta {currentQuestion + 1} de {questions.length}
                </span>
              </div>
              <span className="text-[#0052B4] font-bold">{Math.round(progress)}%</span>
            </div>
            <div className="w-full bg-[#F8F9FA] rounded-full h-2 overflow-hidden">
              <div
                className="bg-[#0052B4] h-full rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {showResults ? (
            <div className="bg-white rounded-2xl p-8 border border-[rgba(0,0,0,0.1)] text-center">
              <div className="mb-6">
                <Award className="w-20 h-20 text-[#0052B4] mx-auto mb-4" />
                <h2 className="text-3xl font-bold text-[#1A1A1A] mb-2">
                  ¡Evaluación Completada!
                </h2>
                <p className="text-[#404040]">Has terminado la evaluación</p>
              </div>

              <div className="bg-gradient-to-br from-[#F0F7FF] to-[#E0F2FE] rounded-2xl p-8 mb-6">
                <p className="text-sm text-[#404040] mb-2">Tu puntuación</p>
                <p className="text-6xl font-bold text-[#0052B4] mb-2">{calculateScore()}%</p>
                <p className="text-sm text-[#404040]">
                  {calculateScore() >= 80 ? '¡Excelente conocimiento!' :
                   calculateScore() >= 60 ? 'Buen nivel, sigue practicando' :
                   'Necesitas reforzar conceptos básicos'}
                </p>
              </div>

              <div className="flex gap-4">
                <SPButton variant="secondary" onClick={() => navigate('/dashboard')} className="flex-1">
                  Volver al Dashboard
                </SPButton>
                <SPButton variant="success" onClick={() => setShowGeneratePlan(true)} className="flex-1">
                  Generar Plan Personalizado
                </SPButton>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-2xl p-8 border border-[rgba(0,0,0,0.1)]">
            <h2 className="text-xl font-bold text-[#1A1A1A] mb-6">
              {question?.question}
            </h2>

            <StaggerContainer className="space-y-3 mb-8">
              {question?.options.map((option, index) => (
                <StaggerItem key={index}>
                <button
                  onClick={() => setSelectedAnswer(index)}
                  className={`w-full p-4 rounded-xl border-2 transition-all text-left ${
                    selectedAnswer === index
                      ? 'border-[#0052B4] bg-[#F0F7FF]'
                      : 'border-[rgba(0,0,0,0.1)] hover:border-[#0052B4] bg-white'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                        selectedAnswer === index
                          ? 'border-[#0052B4] bg-[#0052B4]'
                          : 'border-[#404040]'
                      }`}
                    >
                      {selectedAnswer === index && (
                        <CheckCircle className="w-4 h-4 text-white" />
                      )}
                    </div>
                    <span className="text-[#1A1A1A]">{option}</span>
                  </div>
                </button>
                </StaggerItem>
              ))}
            </StaggerContainer>

            <div className="flex gap-4">
              <SPButton
                variant="secondary"
                disabled={currentQuestion === 0}
                onClick={() => setCurrentQuestion(currentQuestion - 1)}
              >
                Anterior
              </SPButton>
              <SPButton
                variant="primary"
                className="flex-1"
                disabled={selectedAnswer === null}
                onClick={handleNextQuestion}
              >
                {currentQuestion < questions.length - 1 ? 'Siguiente Pregunta' : 'Ver Resultados'}
              </SPButton>
            </div>
            </div>
          )}

          <div className="mt-6 bg-[#F0F7FF] border border-[#0052B4]/20 rounded-xl p-5">
            <p className="text-sm text-[#404040]">
              💡 Al finalizar la evaluación, te mostraremos tus resultados y podrás generar un plan
              personalizado basado en tu desempeño.
            </p>
          </div>
        </div>

        <GeneratePlanModal
          isOpen={showGeneratePlan}
          onClose={() => setShowGeneratePlan(false)}
          context="assessment"
        />
        </main>
      </div>
    </AnimatedPage>
  );
};
