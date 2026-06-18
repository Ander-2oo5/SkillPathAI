import React, { useState } from 'react';
import { AppSidebar } from '../components/organisms/AppSidebar';
import { SPButton } from '../components/atoms/SPButton';
import { GeneratePlanModal } from '../components/organisms/GeneratePlanModal';
import { useOnboarding } from '../context/OnboardingContext';
import { getRolesByCareer } from '../data/careerContent';
import { TrendingUp } from 'lucide-react';

export const SimulatorPage: React.FC = () => {
  const { onboardingData } = useOnboarding();
  const roles = getRolesByCareer(onboardingData.selectedCareer?.category || 'default');
  const [selectedRole, setSelectedRole] = useState<string>(roles[0]?.id || '');
  const [showGeneratePlan, setShowGeneratePlan] = useState(false);

  const currentRole = roles.find(r => r.id === selectedRole) || roles[0];

  return (
    <div className="flex min-h-screen bg-[#F8F9FA]">
      <AppSidebar />

      <main className="flex-1 ml-72 p-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-[#1A1A1A] mb-2">
              Simulador de Trayectoria Profesional
            </h1>
            <p className="text-[#404040]">
              {onboardingData.selectedCareer
                ? `Compara tu perfil actual en ${onboardingData.selectedCareer.name} con diferentes roles`
                : 'Compara tu perfil actual con diferentes roles profesionales'}
            </p>
          </div>

          {/* Role Selector */}
          <div className="flex gap-4 mb-8">
            {roles.map((role) => (
              <button
                key={role.id}
                onClick={() => setSelectedRole(role.id)}
                className={`flex-1 p-4 rounded-xl border-2 transition-all ${
                  selectedRole === role.id
                    ? 'border-[#0052B4] bg-[#F0F7FF]'
                    : 'border-[rgba(0,0,0,0.1)] bg-white hover:border-[#0052B4]'
                }`}
              >
                <h3 className="font-bold text-lg text-[#1A1A1A]">{role.title}</h3>
              </button>
            ))}
          </div>

          {/* Skills Gap Analysis */}
          <div className="bg-white rounded-2xl p-8 border border-[rgba(0,0,0,0.1)]">
            <h2 className="font-bold text-xl text-[#1A1A1A] mb-6">
              Análisis de Brechas de Habilidades
            </h2>

            <div className="space-y-6">
              {currentRole.skills.map((skill) => {
                const gap = skill.required - skill.current;
                const gapPercentage = (gap / skill.required) * 100;

                return (
                  <div key={skill.name}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold text-[#1A1A1A]">{skill.name}</span>
                      <div className="flex items-center gap-4">
                        <span className="text-sm text-[#404040]">
                          Actual: {skill.current}%
                        </span>
                        <span className="text-sm font-semibold text-[#0052B4]">
                          Requerido: {skill.required}%
                        </span>
                      </div>
                    </div>

                    <div className="relative h-8 bg-[#F8F9FA] rounded-full overflow-hidden">
                      {/* Current Level */}
                      <div
                        className="absolute h-full bg-[#00C853] rounded-full transition-all duration-500"
                        style={{ width: `${skill.current}%` }}
                      />
                      {/* Required Level Marker */}
                      <div
                        className="absolute h-full w-1 bg-[#0052B4]"
                        style={{ left: `${skill.required}%` }}
                      />
                      {/* Gap Indicator */}
                      {gap > 0 && (
                        <div
                          className="absolute h-full bg-[#DC2626]/20 border-r-2 border-[#DC2626]"
                          style={{
                            left: `${skill.current}%`,
                            width: `${gapPercentage}%`
                          }}
                        />
                      )}
                    </div>

                    {gap > 0 && (
                      <p className="text-xs text-[#DC2626] mt-1">
                        Brecha: {gap} puntos por alcanzar
                      </p>
                    )}
                  </div>
                );
              })}
            </div>

            {/* CTA */}
            <div className="mt-8 pt-6 border-t border-[rgba(0,0,0,0.1)]">
              <div className="flex items-center gap-4">
                <TrendingUp className="w-8 h-8 text-[#0052B4]" />
                <div className="flex-1">
                  <h3 className="font-bold text-[#1A1A1A] mb-1">
                    ¿Quieres alcanzar este rol?
                  </h3>
                  <p className="text-sm text-[#404040]">
                    Nuestra IA puede generar un plan de aprendizaje personalizado para cerrar
                    estas brechas.
                  </p>
                </div>
                <SPButton variant="primary" onClick={() => setShowGeneratePlan(true)}>
                  Generar Plan
                </SPButton>
              </div>
            </div>
          </div>
        </div>

        {/* Generate Plan Modal */}
        <GeneratePlanModal
          isOpen={showGeneratePlan}
          onClose={() => setShowGeneratePlan(false)}
          context="simulator"
        />
      </main>
    </div>
  );
};
