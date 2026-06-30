import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import { motion } from 'motion/react';
import { AnimatedPage } from '../components/animations';
import { AppSidebar } from '../components/organisms/AppSidebar';
import { SPButton } from '../components/atoms/SPButton';
import { api } from '../../lib/api';
import { Loader2, CheckCircle, Award, Clock, Trophy, XCircle, Unlock, Lock } from 'lucide-react';

interface Question {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
}

interface AssessmentResult {
  score: number;
  correct: number;
  total: number;
  passed: boolean;
  nextUnlocked: boolean;
}

export const ModuleAssessmentPage: React.FC = () => {
  const { categoryId, moduleId } = useParams<{ categoryId: string; moduleId: string }>();
  const navigate = useNavigate();
  const [questions, setQuestions] = useState<Question[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [answers, setAnswers] = useState<(number | null)[]>([]);
  const [showResults, setShowResults] = useState(false);
  const [result, setResult] = useState<AssessmentResult | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const careerCategory = categoryId || localStorage.getItem('careerCategory') || 'tech';
  const modId = moduleId || '1';

  useEffect(() => {
    api.careers.getModuleQuestions(careerCategory, modId)
      .then(qs => {
        setQuestions(qs);
        setAnswers(new Array(qs.length).fill(null));
      })
      .catch(() => navigate('/learning-path'))
      .finally(() => setLoading(false));
  }, [careerCategory, modId, navigate]);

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
      submitAssessment(newAnswers);
    }
  };

  const submitAssessment = async (finalAnswers: (number | null)[]) => {
    setSubmitting(true);
    try {
      const answersPayload = finalAnswers.map((answer, i) => ({
        questionId: questions[i].id,
        selectedIndex: answer ?? 0,
      }));
      const res = await api.modules.submitAssessment(careerCategory, modId, answersPayload);
      setResult(res);
    } catch {
      setResult({ score: 0, correct: 0, total: questions.length, passed: false, nextUnlocked: false });
    } finally {
      setSubmitting(false);
      setShowResults(true);
    }
  };

  if (loading || submitting) {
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
              Evaluación del Módulo
            </h1>
            <p className="text-[#404040]">
              Responde todas las preguntas. Necesitas al menos 80% para desbloquear el siguiente módulo.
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

          {showResults && result ? (
            <div className="bg-white rounded-2xl p-8 border border-[rgba(0,0,0,0.1)] text-center">
              <div className="mb-6">
                <div className={`w-20 h-20 rounded-full mx-auto mb-4 flex items-center justify-center ${
                  result.passed ? 'bg-[#E8F5E9]' : 'bg-[#FFEBEE]'
                }`}>
                  {result.passed
                    ? <Trophy className="w-10 h-10 text-[#00C853]" />
                    : <XCircle className="w-10 h-10 text-[#F44336]" />
                  }
                </div>
                <h2 className="text-3xl font-bold text-[#1A1A1A] mb-2">
                  {result.passed ? '¡Felicidades!' : 'Sigue intentando'}
                </h2>
                <p className="text-[#404040]">
                  {result.passed
                    ? 'Has aprobado la evaluación del módulo'
                    : 'No alcanzaste el 80% necesario para aprobar'
                  }
                </p>
              </div>

              <div className="bg-gradient-to-br from-[#F0F7FF] to-[#E0F2FE] rounded-2xl p-8 mb-6">
                <div className="flex items-center justify-center gap-8">
                  <div>
                    <p className="text-sm text-[#404040] mb-1">Puntaje</p>
                    <p className="text-5xl font-bold text-[#0052B4]">{result.score}%</p>
                  </div>
                  <div className="w-px h-16 bg-[#0052B4]/20" />
                  <div>
                    <p className="text-sm text-[#404040] mb-1">Correctas</p>
                    <p className="text-5xl font-bold text-[#00C853]">{result.correct}/{result.total}</p>
                  </div>
                </div>
              </div>

              {result.passed && result.nextUnlocked && (
                <div className="bg-[#E8F5E9] rounded-xl p-4 mb-6 flex items-center justify-center gap-2">
                  <Unlock className="w-5 h-5 text-[#00C853]" />
                  <span className="text-sm font-medium text-[#1A1A1A]">
                    ¡Has desbloqueado el siguiente módulo!
                  </span>
                </div>
              )}

              {!result.passed && (
                <div className="bg-[#FFF3E0] rounded-xl p-4 mb-6 flex items-center justify-center gap-2">
                  <Lock className="w-5 h-5 text-[#FF9800]" />
                  <span className="text-sm font-medium text-[#1A1A1A]">
                    Debes obtener al menos 80% para desbloquear el siguiente módulo
                  </span>
                </div>
              )}

              <div className="flex gap-4">
                {!result.passed && (
                  <SPButton
                    variant="secondary"
                    onClick={() => {
                      setShowResults(false);
                      setCurrentQuestion(0);
                      setSelectedAnswer(null);
                      setAnswers(new Array(questions.length).fill(null));
                      setResult(null);
                    }}
                    className="flex-1"
                  >
                    Reintentar
                  </SPButton>
                )}
                <SPButton
                  variant={result.passed ? 'success' : 'primary'}
                  onClick={() => navigate('/learning-path')}
                  className="flex-1"
                >
                  {result.passed ? 'Continuar con el Siguiente Módulo' : 'Volver a la Ruta'}
                </SPButton>
              </div>
            </div>
          ) : question ? (
            <div className="bg-white rounded-2xl p-8 border border-[rgba(0,0,0,0.1)]">
              <h2 className="text-xl font-bold text-[#1A1A1A] mb-6">
                {question.question}
              </h2>

              <div className="space-y-3 mb-8">
                {question.options.map((option, index) => (
                  <button
                    key={index}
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
                ))}
              </div>

              <div className="flex gap-4">
                <SPButton
                  variant="secondary"
                  disabled={currentQuestion === 0}
                  onClick={() => {
                    const newAnswers = [...answers];
                    newAnswers[currentQuestion] = selectedAnswer;
                    setAnswers(newAnswers);
                    setCurrentQuestion(currentQuestion - 1);
                    setSelectedAnswer(answers[currentQuestion - 1] ?? null);
                  }}
                >
                  Anterior
                </SPButton>
                <SPButton
                  variant="primary"
                  className="flex-1"
                  disabled={selectedAnswer === null}
                  onClick={handleNextQuestion}
                >
                  {currentQuestion < questions.length - 1 ? 'Siguiente Pregunta' : 'Finalizar Evaluación'}
                </SPButton>
              </div>
            </div>
          ) : null}
        </div>
        </main>
      </div>
    </AnimatedPage>
  );
};
