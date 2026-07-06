import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { AnimatedPage, StaggerContainer, StaggerItem } from '../components/animations';
import { SPButton } from '../components/atoms/SPButton';
import { SkillPathLogo } from '../components/organisms/SkillPathLogo';
import { useOnboarding } from '../context/OnboardingContext';
import { api } from '../../lib/api';
import { CheckCircle, Target, Clock, TrendingUp, GraduationCap, Briefcase, Loader2 } from 'lucide-react';

interface Module {
  id: string;
  title: string;
  description: string;
  status: 'completed' | 'in-progress' | 'blocked';
}

export const OnboardingResultPage: React.FC = () => {
  const navigate = useNavigate();
  const { onboardingData, checkProfile } = useOnboarding();
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [modules, setModules] = useState<Module[]>([]);
  const [planError, setPlanError] = useState<string | null>(null);

  useEffect(() => {
    checkProfile().finally(() => setLoading(false));
  }, [checkProfile]);

  useEffect(() => {
    if (!loading && onboardingData.selectedCareer) {
      const wrongIds: string[] = JSON.parse(localStorage.getItem('wrongQuestionIds') || '[]');
      if (wrongIds.length > 0 || onboardingData.assessmentScore !== null) {
        setGenerating(true);
        setPlanError(null);
        api.ai.plan.generate(wrongIds)
          .then((path: any) => {
            if (path?.modules) {
              setModules(path.modules);
            }
          })
          .catch((err: any) => {
            setPlanError(err.message || 'Error al generar el plan');
          })
          .finally(() => setGenerating(false));
      } else {
        setGenerating(false);
      }
    }
  }, [loading, onboardingData.selectedCareer, onboardingData.assessmentScore]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#F8F9FA] to-white flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-[#0052B4]" />
      </div>
    );
  }

  return (
    <AnimatedPage>
      <div className="min-h-screen bg-gradient-to-br from-[#F8F9FA] to-white px-6 py-12">
        <div className="max-w-4xl mx-auto">
        <div className="flex justify-center mb-8">
          <SkillPathLogo size="lg" variant="full" />
        </div>

        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-[#00C853] rounded-full mb-4">
            <CheckCircle className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-[#1A1A1A] mb-3">
            ¡Tu ruta está lista!
          </h1>
          <p className="text-lg text-[#404040]">
            Hemos generado un plan personalizado basado en tu perfil
          </p>
        </div>

        {onboardingData.assessmentScore !== null && (
          <div className="bg-gradient-to-br from-[#0052B4] to-[#003d8a] rounded-2xl p-8 mb-6 text-center">
            <p className="text-white/90 text-sm uppercase tracking-wide mb-2">
              Resultado de tu Evaluación
            </p>
            <div className="flex items-center justify-center gap-4 mb-3">
              <p className="text-7xl font-bold text-white">
                {onboardingData.assessmentScore}%
              </p>
            </div>
            <p className="text-white/90 text-lg">
              {onboardingData.assessmentScore >= 80 ? '¡Excelente conocimiento! Estás listo para especializarte.' :
               onboardingData.assessmentScore >= 60 ? '¡Buen trabajo! Tienes una base sólida para comenzar.' :
               onboardingData.assessmentScore >= 40 ? 'Buen comienzo. Enfocaremos tu ruta en fortalecer fundamentos.' :
               'No te preocupes. Tu ruta está diseñada para construir desde cero.'}
            </p>
          </div>
        )}

        <div className="bg-white rounded-2xl p-8 border border-[rgba(0,0,0,0.1)] mb-6">
          <h2 className="font-bold text-2xl text-[#1A1A1A] mb-6">
            Resumen de Tu Plan
          </h2>

          <StaggerContainer className="grid md:grid-cols-2 gap-6 mb-8">
            <StaggerItem>
              <div className="flex items-start gap-4">
                <div className="bg-[#F0F7FF] rounded-xl p-3">
                  {onboardingData.userType === 'student' ?
                    <GraduationCap className="w-6 h-6 text-[#0052B4]" /> :
                    <Briefcase className="w-6 h-6 text-[#0052B4]" />
                  }
                </div>
                <div>
                  <h3 className="font-semibold text-[#1A1A1A] mb-1">Perfil</h3>
                  <p className="text-[#404040]">
                    {onboardingData.userType === 'student' ? 'Estudiante' : 'Profesional'} - {onboardingData.selectedCareer?.name || 'Carrera no especificada'}
                  </p>
                </div>
              </div>
            </StaggerItem>

            <StaggerItem>
              <div className="flex items-start gap-4">
                <div className="bg-[#F0F7FF] rounded-xl p-3">
                  <Target className="w-6 h-6 text-[#0052B4]" />
                </div>
                <div>
                  <h3 className="font-semibold text-[#1A1A1A] mb-1">Nivel de Experiencia</h3>
                  <p className="text-[#404040]">
                    {onboardingData.experienceLevel === 'beginner' ? 'Principiante' :
                     onboardingData.experienceLevel === 'intermediate' ? 'Intermedio' : 'Avanzado'}
                  </p>
                </div>
              </div>
            </StaggerItem>

            <StaggerItem>
              <div className="flex items-start gap-4">
                <div className="bg-[#F0F7FF] rounded-xl p-3">
                  <Clock className="w-6 h-6 text-[#0052B4]" />
                </div>
                <div>
                  <h3 className="font-semibold text-[#1A1A1A] mb-1">Disponibilidad</h3>
                  <p className="text-[#404040]">{onboardingData.availability || 'No especificada'}</p>
                </div>
              </div>
            </StaggerItem>

            <StaggerItem>
              <div className="flex items-start gap-4">
                <div className="bg-[#F0F7FF] rounded-xl p-3">
                  <TrendingUp className="w-6 h-6 text-[#0052B4]" />
                </div>
                <div>
                  <h3 className="font-semibold text-[#1A1A1A] mb-1">Duración Estimada</h3>
                  <p className="text-[#404040]">
                    {onboardingData.availability === '2-4 horas' ? '10-12 meses' :
                     onboardingData.availability === '5-10 horas' ? '6-8 meses' :
                     onboardingData.availability === '10-15 horas' ? '4-6 meses' : '3-4 meses'}
                  </p>
                </div>
              </div>
            </StaggerItem>

            <StaggerItem>
              <div className="flex items-start gap-4">
                <div className="bg-[#F0F7FF] rounded-xl p-3">
                  <CheckCircle className="w-6 h-6 text-[#0052B4]" />
                </div>
                <div>
                  <h3 className="font-semibold text-[#1A1A1A] mb-1">Módulos</h3>
                  <p className="text-[#404040]">16 módulos personalizados</p>
                </div>
              </div>
            </StaggerItem>
          </StaggerContainer>

          {generating ? (
            <div className="bg-[#F8F9FA] rounded-xl p-8 text-center">
              <Loader2 className="w-8 h-8 animate-spin text-[#0052B4] mx-auto mb-4" />
              <p className="text-[#404040]">La IA está generando tu ruta de aprendizaje personalizada...</p>
            </div>
          ) : planError ? (
            <div className="bg-[#F8F9FA] rounded-xl p-6">
              <h3 className="font-bold text-lg text-[#1A1A1A] mb-4">
                Módulos Recomendados:
              </h3>
              <p className="text-[#DC2626] text-sm mb-4">{planError}</p>
              <ul className="space-y-3">
                {modules.length === 0 && onboardingData.selectedCareer?.category && (
                  (() => {
                    const fallback: Record<string, string[]> = {
                      tech: ['Fundamentos de Programación', 'Estructuras de Datos y Algoritmos', 'Desarrollo Web Frontend', 'Bases de Datos', 'Control de Versiones con Git'],
                      default: ['Fundamentos del Área', 'Metodología de Estudio', 'Herramientas Digitales', 'Habilidades Blandas', 'Proyecto Práctico']
                    };
                    return (fallback[onboardingData.selectedCareer.category] || fallback.default).map((m, i) => (
                      <li key={i} className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-[#0052B4] flex items-center justify-center text-white font-bold text-sm">{i + 1}</div>
                        <span className="text-[#1A1A1A]">{m}</span>
                      </li>
                    ));
                  })()
                )}
              </ul>
            </div>
          ) : (
            <div className="bg-[#F8F9FA] rounded-xl p-6">
              <h3 className="font-bold text-lg text-[#1A1A1A] mb-4">
                {modules.length > 0 ? 'Tu Ruta de Aprendizaje Generada por IA:' : 'Módulos Recomendados:'}
              </h3>
              <ul className="space-y-3">
                {(modules.length > 0 ? modules : (
                  onboardingData.selectedCareer?.category ? (
                    (() => {
                      const fallback: Record<string, string[]> = {
                        tech: ['Fundamentos de Programación', 'Estructuras de Datos y Algoritmos', 'Desarrollo Web Frontend', 'Bases de Datos', 'Control de Versiones con Git'],
                        default: ['Fundamentos del Área', 'Metodología de Estudio', 'Herramientas Digitales', 'Habilidades Blandas', 'Proyecto Práctico']
                      };
                      return (fallback[onboardingData.selectedCareer.category] || fallback.default).map((title) => ({ id: title, title, description: '', status: 'blocked' as const }));
                    })()
                  ) : []
                )).map((module, index) => (
                  <li key={module.id || index} className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#0052B4] flex items-center justify-center text-white font-bold text-sm shrink-0">
                      {index + 1}
                    </div>
                    <div>
                      <span className="text-[#1A1A1A] font-medium">{module.title}</span>
                      {module.description && (
                        <p className="text-xs text-[#404040] mt-0.5">{module.description}</p>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="flex gap-4">
          <SPButton
            variant="secondary"
            onClick={() => navigate('/onboarding')}
          >
            Ajustar Mi Perfil
          </SPButton>
          <SPButton
            variant="success"
            className="flex-1"
            onClick={() => navigate('/dashboard')}
          >
            Comenzar Mi Aprendizaje
          </SPButton>
        </div>
      </div>
    </div>
    </AnimatedPage>
  );
};
