import React, { useEffect, useState, useMemo } from 'react';
import { useNavigate } from 'react-router';
import { AppSidebar } from '../components/organisms/AppSidebar';
import { LearningModuleItem } from '../components/molecules/LearningModuleItem';
import { useOnboarding } from '../context/OnboardingContext';
import { api } from '../../lib/api';
import { Loader2 } from 'lucide-react';
import { motion } from 'motion/react';
import { AnimatedPage, FadeIn, StaggerContainer, StaggerItem, SlideIn } from '../components/animations';

interface Module {
  id: string;
  title: string;
  status: string;
  description: string;
}

export const LearningPathPage: React.FC = () => {
  const navigate = useNavigate();
  const { onboardingData } = useOnboarding();
  const [modules, setModules] = useState<Module[]>([]);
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

  const careerCategory = selectedCareer?.category || 'default';

  useEffect(() => {
    api.careers.getContent<Module[]>('modules', careerCategory)
      .then(setModules)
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
        <div className="max-w-5xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-[#1A1A1A] mb-2">
              Tu Ruta de Aprendizaje
            </h1>
            <p className="text-[#404040]">
              Camino estructurado hacia {selectedCareer?.name || 'tu objetivo profesional'}
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 border border-[rgba(0,0,0,0.1)] mb-6">
            <div className="flex items-center justify-between mb-3">
              <span className="font-semibold text-[#1A1A1A]">Progreso de la Ruta</span>
              <span className="text-[#0052B4] font-bold">
                {modules.filter(m => m.status === 'completed').length + modules.filter(m => m.status === 'in-progress').length}/{modules.length} módulos
              </span>
            </div>
            <div className="w-full bg-[#F8F9FA] rounded-full h-3 overflow-hidden">
              <motion.div
                className="bg-gradient-to-r from-[#0052B4] to-[#00C853] h-full rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${((modules.filter(m => m.status === 'completed').length + modules.filter(m => m.status === 'in-progress').length) / modules.length) * 100}%` }}
                transition={{ duration: 1, ease: 'easeOut' }}
              />
            </div>
          </div>

          <StaggerContainer>
          <div className="relative">
            {modules.map((module, index) => (
              <StaggerItem key={index}><div key={index} className="relative">
                  <LearningModuleItem
                    title={module.title}
                    status={module.status as any}
                    description={module.description}
                    onClick={() => module.status !== 'blocked' && navigate(`/module/${selectedCareer?.category || careerCategory}/${module.id}`)}
                  />

                {index < modules.length - 1 && (
                  <div className="flex justify-center py-2">
                    <div className="w-0.5 h-6 bg-gradient-to-b from-[#0052B4] to-[#00C853] opacity-30" />
                  </div>
                )}
              </div></StaggerItem>
            ))}
          </div>
          </StaggerContainer>

          <div className="mt-8 bg-[#E0F2FE] border border-[#0052B4]/20 rounded-xl p-5">
            <p className="text-[#1A1A1A] text-sm">
              💡 <strong>Consejo:</strong> Los módulos bloqueados se desbloquearán automáticamente
              al completar los módulos previos. Sigue el orden sugerido para un mejor aprendizaje.
            </p>
          </div>
        </div>
        </AnimatedPage>
      </main>
    </div>
  );
};
