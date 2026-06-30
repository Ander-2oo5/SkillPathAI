import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { Mail, Lock, User } from 'lucide-react';
import { SkillPathLogo } from '../components/organisms/SkillPathLogo';
import { SPInput } from '../components/atoms/SPInput';
import { SPButton } from '../components/atoms/SPButton';
import { useAuth } from '../context/AuthContext';
import { motion } from 'motion/react';
import { AnimatedPage, FadeIn, StaggerContainer, StaggerItem, SlideIn } from '../components/animations';

export const SignupPage: React.FC = () => {
  const navigate = useNavigate();
  const { signup } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await signup(name, email, password);
      navigate('/onboarding');
    } catch (err: any) {
      setError(err.message || 'Error al crear la cuenta');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatedPage><div className="min-h-screen bg-[#F8F9FA] flex items-center justify-center px-6 py-12">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="flex justify-center items-center mb-8">
          <SkillPathLogo size="lg" variant="full" />
        </div>

        {/* Signup Card */}
        <motion.div initial={{opacity:0, y:40}} animate={{opacity:1, y:0}} transition={{duration:0.5, delay:0.2}} className="bg-white rounded-2xl p-8 shadow-sm border border-[rgba(0,0,0,0.1)]">
          <h1 className="text-2xl font-bold text-[#1A1A1A] mb-2 text-center">Crea tu cuenta</h1>
          <p className="text-[#404040] mb-6 text-center">Comienza tu viaje profesional hoy</p>

          {error && (
            <div className="bg-[#FEE2E2] border border-[#DC2626] text-[#DC2626] px-4 py-3 rounded-xl text-sm">
              {error}
            </div>
          )}

          {/* Ley de Proximidad: espacio entre campos 3x mayor que label-input */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <SPInput
              type="text"
              placeholder="Juan Pérez"
              label="Nombre completo"
              icon={<User className="w-5 h-5" />}
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />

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

            <label className="flex items-start gap-2 text-sm text-[#404040] cursor-pointer">
              <input type="checkbox" className="w-4 h-4 mt-0.5 rounded border-[rgba(0,0,0,0.1)]" required />
              <span>
                Acepto los{' '}
                <a href="#" className="text-[#0052B4] hover:underline">
                  términos y condiciones
                </a>{' '}
                y la{' '}
                <a href="#" className="text-[#0052B4] hover:underline">
                  política de privacidad
                </a>
              </span>
            </label>

            <motion.div whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}>
              <SPButton type="submit" variant="primary" className="w-full" size="lg" disabled={loading}>
                {loading ? 'Creando cuenta...' : 'Crear Cuenta'}
              </SPButton>
            </motion.div>
          </form>

          <div className="mt-6 text-center">
            <p className="text-[#404040] text-sm">
              ¿Ya tienes cuenta?{' '}
              <button
                onClick={() => navigate('/login')}
                className="text-[#0052B4] font-semibold hover:underline"
              >
                Inicia sesión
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
