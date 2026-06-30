import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { Mail, Lock } from 'lucide-react';
import { SkillPathLogo } from '../components/organisms/SkillPathLogo';
import { SPInput } from '../components/atoms/SPInput';
import { SPButton } from '../components/atoms/SPButton';
import { useAuth } from '../context/AuthContext';
import { motion } from 'motion/react';
import { AnimatedPage, FadeIn, StaggerContainer, StaggerItem, SlideIn } from '../components/animations';

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await login(email, password);
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.message || 'Error al iniciar sesión');
    } finally {
      setLoading(false);
    }
  };

  return (
    // Ley de Figura y Fondo: fondo gris neutro (#F8F9FA) separa visualmente la tarjeta blanca
    <AnimatedPage><div className="min-h-screen bg-[#F8F9FA] flex items-center justify-center px-6">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="flex justify-center items-center mb-8">
          <SkillPathLogo size="lg" variant="full" />
        </div>

        {/* Ley de Región Común: formulario encapsulado en tarjeta blanca con sombra */}
        {/* Ley de Figura y Fondo: efecto tridimensional con sombra proyectada */}
        <motion.div initial={{opacity:0, y:40}} animate={{opacity:1, y:0}} transition={{duration:0.5, delay:0.2}} className="bg-white rounded-2xl p-8 shadow-sm border border-[rgba(0,0,0,0.1)]">
          <h1 className="text-2xl font-bold text-[#1A1A1A] mb-2 text-center">Bienvenido de nuevo</h1>
          <p className="text-[#404040] mb-6 text-center">Ingresa tus credenciales para continuar</p>

          {error && (
            <div className="bg-[#FEE2E2] border border-[#DC2626] text-[#DC2626] px-4 py-3 rounded-xl text-sm">
              {error}
            </div>
          )}

          {/* Ley de Proximidad: espacio entre campos 3x mayor que label-input */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <SPInput
              type="email"
              placeholder="correo@ejemplo.com"
              label="Correo electrónico"
              icon={<Mail className="w-5 h-5" />}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <SPInput
              type="password"
              placeholder="••••••••"
              label="Contraseña"
              icon={<Lock className="w-5 h-5" />}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-[#404040] cursor-pointer">
                <input type="checkbox" className="w-4 h-4 rounded border-[rgba(0,0,0,0.1)]" />
                Recordarme
              </label>
              <a href="#" className="text-[#0052B4] hover:underline">
                ¿Olvidaste tu contraseña?
              </a>
            </div>

            <motion.div whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}>
              <SPButton type="submit" variant="primary" className="w-full" size="lg" disabled={loading}>
                {loading ? 'Iniciando sesión...' : 'Iniciar Sesión'}
              </SPButton>
            </motion.div>
          </form>

          <div className="mt-6 text-center">
            <p className="text-[#404040] text-sm">
              ¿No tienes cuenta?{' '}
              <button
                onClick={() => navigate('/signup')}
                className="text-[#0052B4] font-semibold hover:underline"
              >
                Regístrate gratis
              </button>
            </p>
          </div>
        </motion.div>

        {/* Back to home */}
        <div className="text-center mt-6">
          <button
            onClick={() => navigate('/')}
            className="text-[#404040] hover:text-[#1A1A1A] text-sm"
          >
            ← Volver al inicio
          </button>
        </div>
      </div>
    </div></AnimatedPage>
  );
};
