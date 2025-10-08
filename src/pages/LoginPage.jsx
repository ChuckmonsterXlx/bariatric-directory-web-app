import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/SupabaseAuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/components/ui/use-toast';
import { LogIn, Shield, User, Eye, Crown } from 'lucide-react';

const demoUsers = [
  { email: 'superadmin@directoriobariatrico.com', password: '123456', role: 'Super Admin', icon: Crown },
  { email: 'admin@directoriobariatrico.com', password: '123456', role: 'Administrador', icon: Shield },
  { email: 'moderador@directoriobariatrico.com', password: '123456', role: 'Moderador', icon: User },
  { email: 'usuario@directoriobariatrico.com', password: '123456', role: 'Viewer', icon: Eye },
];

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { signIn } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleLogin = async (loginEmail, loginPassword) => {
    setIsLoading(true);
    const { error } = await signIn(loginEmail, loginPassword);
    if (!error) {
      toast({
        title: '¡Bienvenido de nuevo!',
        description: 'Has iniciado sesión correctamente.',
      });
      navigate('/admin');
    }
    setIsLoading(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await handleLogin(email, password);
  };

  const handleQuickLogin = (user) => {
    setEmail(user.email);
    setPassword(user.password);
    handleLogin(user.email, user.password);
  };

  return (
    <>
      <Helmet>
        <title>Iniciar Sesión - CMCOEM</title>
        <meta name="description" content="Inicia sesión en tu cuenta del directorio CMCOEM." />
      </Helmet>
      <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-900 px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md"
        >
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8">
            <div className="text-center mb-8">
              <LogIn className="mx-auto h-12 w-12 text-blue-600" />
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white mt-4">Iniciar Sesión</h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">Accede a tu panel de administración.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Label htmlFor="email" className="text-gray-700 dark:text-gray-300">Correo Electrónico</Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="tu@email.com"
                  required
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="password" className="text-gray-700 dark:text-gray-300">Contraseña</Label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="mt-1"
                />
              </div>
              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? 'Iniciando...' : 'Entrar'}
              </Button>
            </form>

            <div className="mt-8">
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t border-gray-300 dark:border-gray-600" />
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-2 bg-white dark:bg-gray-800 text-gray-500 dark:text-gray-400">
                    O entra como
                  </span>
                </div>
              </div>
              <div className="mt-6 grid grid-cols-2 gap-3">
                {demoUsers.map((user) => {
                  const Icon = user.icon;
                  return (
                    <Button
                      key={user.role}
                      variant="outline"
                      onClick={() => handleQuickLogin(user)}
                      disabled={isLoading}
                    >
                      <Icon className="mr-2 h-4 w-4" />
                      {user.role}
                    </Button>
                  );
                })}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </>
  );
};

export default LoginPage;