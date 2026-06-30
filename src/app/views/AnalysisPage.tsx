import React, { useState, useEffect, useMemo } from 'react';
import { AppSidebar } from '../components/organisms/AppSidebar';
import { CircularProgress } from '../components/organisms/CircularProgress';
import { SkillCard } from '../components/molecules/SkillCard';
import { GeneratePlanModal } from '../components/organisms/GeneratePlanModal';
import { useOnboarding } from '../context/OnboardingContext';
import { api } from '../../lib/api';
import { Loader2 } from 'lucide-react';
import { motion } from 'motion/react';
import { AnimatedPage, FadeIn, StaggerContainer, StaggerItem, SlideIn } from '../components/animations';

interface MarketSkill {
  icon: string;
  title: string;
  description: string;
  priority: string;
}

interface AnalysisData {
  strengths: string[];
  improvements: string[];
}

export const AnalysisPage: React.FC = () => {
  const { onboardingData } = useOnboarding();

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
  const [showGeneratePlan, setShowGeneratePlan] = useState(false);
  const [marketSkills, setMarketSkills] = useState<MarketSkill[]>([]);
  const [analysisData, setAnalysisData] = useState<AnalysisData>({ strengths: [], improvements: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const categoryId = selectedCareer?.category || 'default';
    Promise.all([
      api.careers.getContent<MarketSkill[]>('skills', categoryId),
      api.careers.getContent<AnalysisData>('analysis', categoryId),
    ])
      .then(([skills, analysis]) => {
        setMarketSkills(skills);
        setAnalysisData(analysis);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [selectedCareer]);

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
    <div className="flex min-h-screen bg-[#F8F9FA]">
      <AppSidebar />

      <main className="flex-1 ml-72 p-8">
        <AnimatedPage>
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-[#1A1A1A] mb-2">
              Análisis de Empleabilidad en {selectedCareer?.name || 'tu área'}
            </h1>
            <p className="text-[#404040]">
              {selectedCareer
                ? `Evaluación de tu perfil como ${onboardingData.userType === 'student' ? 'estudiante' : 'profesional'} de ${selectedCareer.name} vs. demanda del mercado`
                : 'Evaluación de tu perfil vs. demanda del mercado laboral'}
            </p>
          </div>

          <StaggerContainer>
          <div className="grid lg:grid-cols-3 gap-6 mb-8">
            <StaggerItem><div className="bg-white rounded-2xl p-6 border border-[rgba(0,0,0,0.1)] flex flex-col items-center">
              <h2 className="font-bold text-lg text-[#1A1A1A] mb-4">
                Índice de Empleabilidad
              </h2>
              <CircularProgress percentage={0} label="Score" size={140} />
              <p className="text-sm text-[#404040] text-center mt-4">
                {selectedCareer
                  ? `Completa tu primer módulo para ver tu índice de empleabilidad en ${selectedCareer.name}`
                  : 'Completa tu primer módulo para ver tu índice de empleabilidad'}
              </p>
            </div></StaggerItem>

            <StaggerItem><div className="bg-gradient-to-br from-[#00C853] to-[#00a344] rounded-2xl p-6 text-white">
              <h3 className="font-bold text-lg mb-4">
              Fortalezas en {selectedCareer?.name || 'tu área'}
            </h3>
              <ul className="space-y-2">
                {analysisData.strengths.map((strength, index) => (
                  <li key={index} className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-white rounded-full" />
                    <span>{strength}</span>
                  </li>
                ))}
              </ul>
            </div></StaggerItem>

            <StaggerItem><div className="bg-gradient-to-br from-[#F59E0B] to-[#D97706] rounded-2xl p-6 text-white">
              <h3 className="font-bold text-lg mb-4">Áreas de Mejora</h3>
              <ul className="space-y-2">
                {analysisData.improvements.map((improvement, index) => (
                  <li key={index} className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-white rounded-full" />
                    <span>{improvement}</span>
                  </li>
                ))}
              </ul>
            </div></StaggerItem>
          </div>
          </StaggerContainer>

          <div>
            <h2 className="font-bold text-2xl text-[#1A1A1A] mb-6">
              Habilidades Más Demandadas en {selectedCareer?.name || 'el Mercado'}
            </h2>
            {selectedCareer && (
              <p className="text-[#404040] mb-6">
                Las siguientes habilidades son las más solicitadas por empleadores para profesionales de {selectedCareer.name}
              </p>
            )}

            <StaggerContainer>
            <div className="grid md:grid-cols-2 gap-4">
              {marketSkills.map((skill, index) => (
                <StaggerItem key={index}><SkillCard
                  key={index}
                  icon={<span className="text-3xl">{skill.icon}</span>}
                  title={skill.title}
                  description={skill.description}
                  priority={skill.priority}
                  onAdd={() => setShowGeneratePlan(true)}
                /></StaggerItem>
              ))}
            </div>
            </StaggerContainer>

            <div className="mt-8 bg-gradient-to-br from-[#0052B4] to-[#0B192C] rounded-2xl p-8 text-center">
              <h3 className="text-2xl font-bold text-white mb-3">
                ¿Quieres dominar estas habilidades?
              </h3>
              <p className="text-white/90 mb-6">
                Genera un plan personalizado que incluya las habilidades más demandadas
              </p>
              <motion.button
                onClick={() => setShowGeneratePlan(true)}
                className="bg-[#00C853] hover:bg-[#00a344] text-white px-8 py-4 rounded-xl font-semibold transition-all"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Generar Plan Personalizado
              </motion.button>
            </div>
          </div>
        </div>
        </AnimatedPage>

        <GeneratePlanModal
          isOpen={showGeneratePlan}
          onClose={() => setShowGeneratePlan(false)}
          context="analysis"
        />
      </main>
    </div>
  );
};
