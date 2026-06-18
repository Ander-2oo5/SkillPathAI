import React, { useState } from 'react';
import { AppSidebar } from '../components/organisms/AppSidebar';
import { CircularProgress } from '../components/organisms/CircularProgress';
import { SkillCard } from '../components/molecules/SkillCard';
import { GeneratePlanModal } from '../components/organisms/GeneratePlanModal';
import { useOnboarding } from '../context/OnboardingContext';
import { getMarketSkillsByCareer, getAnalysisDataByCareer } from '../data/careerContent';

export const AnalysisPage: React.FC = () => {
  const { onboardingData } = useOnboarding();
  const [showGeneratePlan, setShowGeneratePlan] = useState(false);

  const marketSkills = getMarketSkillsByCareer(onboardingData.selectedCareer?.category || 'default');
  const analysisData = getAnalysisDataByCareer(onboardingData.selectedCareer?.category || 'default');

  return (
    <div className="flex min-h-screen bg-[#F8F9FA]">
      <AppSidebar />

      <main className="flex-1 ml-72 p-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-[#1A1A1A] mb-2">
              Análisis de Empleabilidad en {onboardingData.selectedCareer?.name || 'tu área'}
            </h1>
            <p className="text-[#404040]">
              {onboardingData.selectedCareer
                ? `Evaluación de tu perfil como ${onboardingData.userType === 'student' ? 'estudiante' : 'profesional'} de ${onboardingData.selectedCareer.name} vs. demanda del mercado`
                : 'Evaluación de tu perfil vs. demanda del mercado laboral'}
            </p>
          </div>

          {/* Ley de Región Común: métricas encapsuladas en tarjetas delimitadas */}
          <div className="grid lg:grid-cols-3 gap-6 mb-8">
            {/* Employability Score - Ley de Cierre: gráfico circular que la mente completa */}
            <div className="bg-white rounded-2xl p-6 border border-[rgba(0,0,0,0.1)] flex flex-col items-center">
              <h2 className="font-bold text-lg text-[#1A1A1A] mb-4">
                Índice de Empleabilidad
              </h2>
              <CircularProgress percentage={84} label="Score" size={140} />
              <p className="text-sm text-[#404040] text-center mt-4">
                {onboardingData.selectedCareer
                  ? `Estás en el top 15% de ${onboardingData.userType === 'student' ? 'estudiantes' : 'profesionales'} de ${onboardingData.selectedCareer.name}`
                  : 'Estás en el top 15% de candidatos en tu área'}
              </p>
            </div>

            {/* Strengths */}
            <div className="bg-gradient-to-br from-[#00C853] to-[#00a344] rounded-2xl p-6 text-white">
              <h3 className="font-bold text-lg mb-4">
              Fortalezas en {onboardingData.selectedCareer?.name || 'tu área'}
            </h3>
              <ul className="space-y-2">
                {analysisData.strengths.map((strength, index) => (
                  <li key={index} className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-white rounded-full" />
                    <span>{strength}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Areas to Improve */}
            <div className="bg-gradient-to-br from-[#F59E0B] to-[#D97706] rounded-2xl p-6 text-white">
              <h3 className="font-bold text-lg mb-4">Áreas de Mejora</h3>
              <ul className="space-y-2">
                {analysisData.improvements.map((improvement, index) => (
                  <li key={index} className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-white rounded-full" />
                    <span>{improvement}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Market Skills */}
          <div>
            <h2 className="font-bold text-2xl text-[#1A1A1A] mb-6">
              Habilidades Más Demandadas en {onboardingData.selectedCareer?.name || 'el Mercado'}
            </h2>
            {onboardingData.selectedCareer && (
              <p className="text-[#404040] mb-6">
                Las siguientes habilidades son las más solicitadas por empleadores para profesionales de {onboardingData.selectedCareer.name}
              </p>
            )}

            <div className="grid md:grid-cols-2 gap-4">
              {marketSkills.map((skill, index) => (
                <SkillCard
                  key={index}
                  icon={<span className="text-3xl">{skill.icon}</span>}
                  title={skill.title}
                  description={skill.description}
                  priority={skill.priority}
                  onAdd={() => setShowGeneratePlan(true)}
                />
              ))}
            </div>

            {/* CTA for Generate Plan */}
            <div className="mt-8 bg-gradient-to-br from-[#0052B4] to-[#0B192C] rounded-2xl p-8 text-center">
              <h3 className="text-2xl font-bold text-white mb-3">
                ¿Quieres dominar estas habilidades?
              </h3>
              <p className="text-white/90 mb-6">
                Genera un plan personalizado que incluya las habilidades más demandadas
              </p>
              <button
                onClick={() => setShowGeneratePlan(true)}
                className="bg-[#00C853] hover:bg-[#00a344] text-white px-8 py-4 rounded-xl font-semibold transition-all"
              >
                Generar Plan Personalizado
              </button>
            </div>
          </div>
        </div>

        {/* Generate Plan Modal */}
        <GeneratePlanModal
          isOpen={showGeneratePlan}
          onClose={() => setShowGeneratePlan(false)}
          context="analysis"
        />
      </main>
    </div>
  );
};
