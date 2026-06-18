import React from 'react';
import { SPButton } from '../atoms/SPButton';
import { SPBadge } from '../atoms/SPBadge';

interface SkillCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  priority: 'critical' | 'medium' | 'low';
  onAdd?: () => void;
}

// Gestalt: Ley de Región Común - todo contenido en contenedor delimitado con sombra
export const SkillCard: React.FC<SkillCardProps> = ({
  icon,
  title,
  description,
  priority,
  onAdd
}) => {
  return (
    <div className="bg-white rounded-xl p-6 border border-[rgba(0,0,0,0.1)] hover:shadow-lg transition-shadow duration-200">
      <div className="flex items-start gap-4">
        <div className="text-[#0052B4] text-3xl">{icon}</div>
        <div className="flex-1">
          <div className="flex items-start justify-between mb-2">
            <h3 className="font-semibold text-lg text-[#1A1A1A]">{title}</h3>
            {/* Ley de Similitud: Badges comparten código de color por estado */}
            <SPBadge variant={priority}>
              {priority === 'critical' ? 'CRÍTICA' : priority === 'medium' ? 'MEDIA' : 'BAJA'}
            </SPBadge>
          </div>
          <p className="text-[#404040] text-sm mb-4">{description}</p>
          {/* Ley de Similitud: botones primarios comparten azul #0052B4 */}
          <SPButton variant="primary" size="sm" onClick={onAdd}>
            AÑADIR
          </SPButton>
        </div>
      </div>
    </div>
  );
};
