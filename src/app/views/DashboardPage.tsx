import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { AppSidebar } from '../components/organisms/AppSidebar';
import { CircularProgress } from '../components/organisms/CircularProgress';
import { SPButton } from '../components/atoms/SPButton';
import { RecommendationModal } from '../components/organisms/RecommendationModal';
import { useOnboarding } from '../context/OnboardingContext';
import { getDailyTasksByCareer } from '../data/careerContent';
import { CheckCircle, Lightbulb, Target, TrendingUp, Plus, X } from 'lucide-react';

const getMentorAdvice = (careerId?: string): string => {
  const advice: Record<string, string> = {
    'primary-education': 'Basándome en tu progreso en Educación Primaria, te recomiendo enfocarte en completar el módulo de "Didáctica General" antes de avanzar a Planificación Curricular. Esto fortalecerá tu comprensión de cómo enseñar efectivamente.',
    'nursing': 'Como estudiante de Enfermería, es crucial que domines los protocolos de asepsia antes de avanzar a farmacología. La seguridad del paciente es primordial.',
    'software-eng': 'Basándome en tu progreso, te recomiendo enfocarte en completar el módulo de "Estado y Props en React" antes de avanzar a Redux. Esto fortalecerá tu base.',
    'business-admin': 'Para Administración de Empresas, dominar el análisis financiero básico es fundamental antes de avanzar a estrategias empresariales complejas.',
    'civil-eng': 'Como estudiante de Ingeniería Civil, asegúrate de dominar los cálculos de resistencia de materiales antes de avanzar a diseño estructural.',
    'graphic-design': 'En Diseño Gráfico, es esencial dominar los fundamentos de composición y color antes de avanzar a herramientas digitales complejas.',
    'law': 'Para Derecho, te recomiendo fortalecer tus bases en metodología jurídica antes de avanzar a ramas especializadas.',
    'journalism': 'En Periodismo, practica la redacción de leads y las 5 W diariamente. Esto fortalecerá tu escritura antes de abordar géneros complejos.',
    'obstetrics': 'Como estudiante de Obstetricia, es fundamental dominar las maniobras de Leopold y el cálculo de edad gestacional antes de avanzar a complicaciones obstétricas. La detección temprana de riesgos en el control prenatal es la clave de tu práctica.',
    'default': 'Basándome en tu progreso, te recomiendo enfocarte en completar los módulos fundamentales antes de avanzar a temas especializados. Esto fortalecerá tu base de conocimientos.'
  };

  return advice[careerId || 'default'] || advice.default;
};

export const DashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const { onboardingData } = useOnboarding();
  const [showRecommendations, setShowRecommendations] = useState(false);

  // Obtener tareas según la carrera
  const initialTasks = getDailyTasksByCareer(onboardingData.selectedCareer?.category || 'default');
  const [dailyTasks, setDailyTasks] = useState(initialTasks);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [showAddTask, setShowAddTask] = useState(false);

  const toggleTask = (id: number) => {
    setDailyTasks(tasks =>
      tasks.map(task =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const addTask = () => {
    if (newTaskTitle.trim()) {
      const newTask = {
        id: Date.now(),
        title: newTaskTitle,
        completed: false,
        category: onboardingData.selectedCareer?.category || 'default'
      };
      setDailyTasks([...dailyTasks, newTask]);
      setNewTaskTitle('');
      setShowAddTask(false);
    }
  };

  const deleteTask = (id: number) => {
    setDailyTasks(tasks => tasks.filter(task => task.id !== id));
  };

  return (
    <div className="flex min-h-screen bg-[#F8F9FA]">
      <AppSidebar />

      <main className="flex-1 ml-72 p-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-[#1A1A1A] mb-2">
              ¡Bienvenido de nuevo, {onboardingData.userType === 'student' ? 'Estudiante' : 'Profesional'}! 👋
            </h1>
            <p className="text-[#404040]">
              {onboardingData.selectedCareer
                ? `Continúa tu camino en ${onboardingData.selectedCareer.name}`
                : 'Continúa tu camino hacia el desarrollo profesional'}
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid md:grid-cols-4 gap-6 mb-8">
            <StatCard
              icon={<Target className="w-6 h-6" />}
              label="Módulos Completados"
              value="12/16"
              color="#00C853"
            />
            <StatCard
              icon={<TrendingUp className="w-6 h-6" />}
              label="Racha de Días"
              value="7 días"
              color="#0052B4"
            />
            <StatCard
              icon={<CheckCircle className="w-6 h-6" />}
              label="Habilidades Adquiridas"
              value="8"
              color="#F59E0B"
            />
            <StatCard
              icon={<Lightbulb className="w-6 h-6" />}
              label="Índice de Empleabilidad"
              value="84%"
              color="#DC2626"
            />
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Progress Section */}
            <div className="lg:col-span-2 space-y-6">
              {/* AI Mentor Card */}
              <div className="bg-gradient-to-br from-[#0052B4] to-[#0B192C] rounded-2xl p-6 text-white">
                <div className="flex items-start gap-4">
                  <div className="bg-white/20 rounded-full p-3">
                    <Lightbulb className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-lg mb-2">Consejo del Mentor IA para {onboardingData.selectedCareer?.name || 'tu carrera'}</h3>
                    <p className="text-white/90 mb-4">
                      {getMentorAdvice(onboardingData.selectedCareer?.id)}
                    </p>
                    <SPButton
                      variant="secondary"
                      size="sm"
                      onClick={() => setShowRecommendations(true)}
                    >
                      Ver Recomendación Completa
                    </SPButton>
                  </div>
                </div>
              </div>

              {/* Daily Tasks - Interactive */}
              <div className="bg-white rounded-2xl p-6 border border-[rgba(0,0,0,0.1)]">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-bold text-xl text-[#1A1A1A]">Tareas de Hoy</h2>
                  <button
                    onClick={() => setShowAddTask(!showAddTask)}
                    className="text-[#0052B4] hover:bg-[#F0F7FF] p-2 rounded-lg transition-colors"
                  >
                    <Plus className="w-5 h-5" />
                  </button>
                </div>

                {/* Add Task Form */}
                {showAddTask && (
                  <div className="mb-4 flex gap-2">
                    <input
                      type="text"
                      value={newTaskTitle}
                      onChange={(e) => setNewTaskTitle(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && addTask()}
                      placeholder="Nueva tarea..."
                      className="flex-1 px-4 py-2 rounded-lg border border-[rgba(0,0,0,0.1)] focus:outline-none focus:ring-2 focus:ring-[#0052B4]"
                      autoFocus
                    />
                    <SPButton variant="success" size="sm" onClick={addTask}>
                      Añadir
                    </SPButton>
                  </div>
                )}

                <div className="space-y-2">
                  {dailyTasks.map((task) => (
                    <div
                      key={task.id}
                      className="flex items-center gap-3 p-3 rounded-lg hover:bg-[#F8F9FA] transition-colors group"
                    >
                      <button
                        onClick={() => toggleTask(task.id)}
                        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all ${
                          task.completed
                            ? 'bg-[#00C853] border-[#00C853]'
                            : 'border-[#404040] hover:border-[#0052B4]'
                        }`}
                      >
                        {task.completed && <CheckCircle className="w-4 h-4 text-white" />}
                      </button>
                      <span
                        className={`flex-1 cursor-pointer ${
                          task.completed ? 'text-[#404040] line-through' : 'text-[#1A1A1A]'
                        }`}
                        onClick={() => toggleTask(task.id)}
                      >
                        {task.title}
                      </span>
                      <button
                        onClick={() => deleteTask(task.id)}
                        className="opacity-0 group-hover:opacity-100 text-[#DC2626] hover:bg-[#FEE2E2] p-1 rounded transition-all"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>

                {/* Progress */}
                <div className="mt-4 pt-4 border-t border-[rgba(0,0,0,0.1)]">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[#404040]">
                      {dailyTasks.filter(t => t.completed).length} de {dailyTasks.length} completadas
                    </span>
                    <span className="text-[#00C853] font-semibold">
                      {Math.round((dailyTasks.filter(t => t.completed).length / dailyTasks.length) * 100)}%
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Progress Circle */}
            <div className="bg-white rounded-2xl p-6 border border-[rgba(0,0,0,0.1)] flex flex-col items-center justify-center">
              <h2 className="font-bold text-xl text-[#1A1A1A] mb-6">Progreso Global</h2>
              <CircularProgress percentage={74} label="Completado" />
              <p className="text-[#404040] text-sm text-center mt-6">
                Estás en el 74% de tu ruta hacia {onboardingData.selectedCareer?.name || 'tu objetivo'}
              </p>
              <SPButton
                variant="primary"
                className="mt-4 w-full"
                onClick={() => navigate('/learning-path')}
              >
                Continuar Aprendiendo
              </SPButton>
            </div>
          </div>
        </div>

        {/* Recommendation Modal */}
        <RecommendationModal
          isOpen={showRecommendations}
          onClose={() => setShowRecommendations(false)}
        />
      </main>
    </div>
  );
};

interface StatCardProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  color: string;
}

const StatCard: React.FC<StatCardProps> = ({ icon, label, value, color }) => (
  <div className="bg-white rounded-xl p-5 border border-[rgba(0,0,0,0.1)]">
    <div className="flex items-center gap-3 mb-2">
      <div style={{ color }}>{icon}</div>
      <span className="text-[#404040] text-sm">{label}</span>
    </div>
    <p className="text-2xl font-bold text-[#1A1A1A]">{value}</p>
  </div>
);
