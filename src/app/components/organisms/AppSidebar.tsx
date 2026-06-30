import React from 'react';
import { motion } from 'motion/react';
import { useNavigate, useLocation } from 'react-router';
import {
  LayoutDashboard,
  Map,
  TrendingUp,
  BookOpen,
  CheckCircle,
  RefreshCw,
  Settings,
  User,
  LogOut
} from 'lucide-react';
import { SkillPathLogo } from './SkillPathLogo';
import { useAuth } from '../../context/AuthContext';
import { cn } from '../../../lib/utils';

interface NavItem {
  icon: React.ReactNode;
  label: string;
  path: string;
}

// Ley de Proximidad: Opciones académicas agrupadas arriba, administrativas abajo
const academicNavItems: NavItem[] = [
  { icon: <LayoutDashboard className="w-5 h-5" />, label: 'Dashboard', path: '/dashboard' },
  { icon: <Map className="w-5 h-5" />, label: 'Ruta de Aprendizaje', path: '/learning-path' },
  { icon: <TrendingUp className="w-5 h-5" />, label: 'Simulador', path: '/simulator' },
  { icon: <BookOpen className="w-5 h-5" />, label: 'Análisis', path: '/analysis' },
  { icon: <CheckCircle className="w-5 h-5" />, label: 'Evaluación', path: '/assessment' },
  { icon: <RefreshCw className="w-5 h-5" />, label: 'Repaso Diario', path: '/review' },
];

const administrativeNavItems: NavItem[] = [
  { icon: <Settings className="w-5 h-5" />, label: 'Configuración', path: '/settings' },
];

export const AppSidebar: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <motion.aside initial={{x: -280}} animate={{x: 0}} transition={{duration: 0.4, ease: 'easeOut'}} className="fixed left-0 top-0 h-screen w-72 bg-white border-r border-[rgba(0,0,0,0.08)] flex flex-col">
      {/* Logo Section */}
      <div className="p-6 border-b border-[rgba(0,0,0,0.08)]">
        <SkillPathLogo size="md" variant="full" />
      </div>

      {/* Navigation - Aplicando Ley de Proximidad */}
      <nav className="flex-1 px-3 py-6 overflow-y-auto flex flex-col justify-between">
        {/* Opciones académicas: agrupadas estrechamente */}
        <div className="space-y-1">
          {academicNavItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <motion.button
                key={item.path}
                onClick={() => navigate(item.path)}
                whileHover={!isActive ? { scale: 1.02, x: 2 } : undefined}
                className={cn(
                  'w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 text-left',
                  isActive
                    ? 'bg-[#00FF87] text-[#000000]'
                    : 'text-[#404040] hover:bg-[#F8F9FA] hover:text-[#1A1A1A]'
                )}
              >
                <span className={cn(isActive && 'text-[#000000]')}>{item.icon}</span>
                <span className="font-medium">{item.label}</span>
              </motion.button>
            );
          })}
        </div>

        {/* Opciones administrativas: separadas por distancia espacial (3x) */}
        <div className="space-y-1 mt-8">
          {administrativeNavItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <motion.button
                key={item.path}
                onClick={() => navigate(item.path)}
                whileHover={!isActive ? { scale: 1.02, x: 2 } : undefined}
                className={cn(
                  'w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 text-left',
                  isActive
                    ? 'bg-[#00FF87] text-[#000000]'
                    : 'text-[#404040] hover:bg-[#F8F9FA] hover:text-[#1A1A1A]'
                )}
              >
                <span className={cn(isActive && 'text-[#000000]')}>{item.icon}</span>
                <span className="font-medium">{item.label}</span>
              </motion.button>
            );
          })}
        </div>
      </nav>

      {/* User Profile Section */}
      <div className="p-4 border-t border-[rgba(0,0,0,0.08)] space-y-2">
        <button
          onClick={() => navigate('/settings')}
          className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-[#F8F9FA] cursor-pointer transition-all"
        >
          <div className="w-10 h-10 bg-[#0052B4] rounded-full flex items-center justify-center">
            <User className="w-5 h-5 text-white" />
          </div>
          <div className="flex-1 min-w-0 text-left">
            <p className="font-semibold text-sm text-[#1A1A1A] truncate">
              {user?.name || 'Usuario'}
            </p>
            <p className="text-xs text-[#404040] truncate">ver perfil</p>
          </div>
        </button>

        <motion.button
          onClick={handleLogout}
          whileTap={{ scale: 0.98 }}
          className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-[#FEE2E2] text-[#DC2626] cursor-pointer transition-all"
        >
          <LogOut className="w-5 h-5" />
          <span className="font-medium text-sm">Cerrar Sesión</span>
        </motion.button>
      </div>
    </motion.aside>
  );
};
