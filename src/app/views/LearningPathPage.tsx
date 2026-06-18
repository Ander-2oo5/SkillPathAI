import React from 'react';
import { useNavigate } from 'react-router';
import { AppSidebar } from '../components/organisms/AppSidebar';
import { LearningModuleItem } from '../components/molecules/LearningModuleItem';
import { useOnboarding } from '../context/OnboardingContext';
import { getModulesByCareer } from '../data/careerContent';

export const LearningPathPage: React.FC = () => {
  const navigate = useNavigate();
  const { onboardingData } = useOnboarding();

  // Obtener módulos personalizados según la carrera
  const modules = getModulesByCareer(onboardingData.selectedCareer?.category || 'default');

  return (
    <div className="flex min-h-screen bg-[#F8F9FA]">
      <AppSidebar />

      <main className="flex-1 ml-72 p-8">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-[#1A1A1A] mb-2">
              Tu Ruta de Aprendizaje
            </h1>
            <p className="text-[#404040]">
              Camino estructurado hacia {onboardingData.selectedCareer?.name || 'tu objetivo profesional'}
            </p>
          </div>

          {/* Progress Bar */}
          <div className="bg-white rounded-xl p-6 border border-[rgba(0,0,0,0.1)] mb-6">
            <div className="flex items-center justify-between mb-3">
              <span className="font-semibold text-[#1A1A1A]">Progreso de la Ruta</span>
              <span className="text-[#0052B4] font-bold">
                {modules.filter(m => m.status === 'completed').length + modules.filter(m => m.status === 'in-progress').length}/{modules.length} módulos
              </span>
            </div>
            <div className="w-full bg-[#F8F9FA] rounded-full h-3 overflow-hidden">
              <div
                className="bg-gradient-to-r from-[#0052B4] to-[#00C853] h-full rounded-full transition-all duration-500"
                style={{
                  width: `${((modules.filter(m => m.status === 'completed').length + modules.filter(m => m.status === 'in-progress').length) / modules.length) * 100}%`
                }}
              />
            </div>
          </div>

          {/* Module List - Ley de Continuidad: nodos interconectados con vectores lineales */}
          <div className="relative">
            {modules.map((module, index) => (
              <div key={index} className="relative">
                <LearningModuleItem
                  title={module.title}
                  status={module.status}
                  description={module.description}
                  onClick={() => module.status !== 'blocked' && navigate('/lesson')}
                />

                {/* Conector visual entre módulos - traza el camino secuencial */}
                {index < modules.length - 1 && (
                  <div className="flex justify-center py-2">
                    <div className="w-0.5 h-6 bg-gradient-to-b from-[#0052B4] to-[#00C853] opacity-30" />
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Info Box */}
          <div className="mt-8 bg-[#E0F2FE] border border-[#0052B4]/20 rounded-xl p-5">
            <p className="text-[#1A1A1A] text-sm">
              💡 <strong>Consejo:</strong> Los módulos bloqueados se desbloquearán automáticamente
              al completar los módulos previos. Sigue el orden sugerido para un mejor aprendizaje.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};
