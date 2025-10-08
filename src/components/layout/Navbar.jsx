import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Menu, X, Stethoscope, User, Search, Briefcase, LogIn, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/SupabaseAuthContext';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, signOut, loading } = useAuth();

  const navItems = [
    { name: 'Inicio', path: '/' },
    { name: 'Directorio', path: '/directorio' },
    { name: 'Blog', path: '/blog' },
    { name: 'Nosotros', path: '/nosotros' },
    { name: 'Contacto', path: '/contacto' }
  ];

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  const isActive = path => location.pathname === path || (path === '/blog' && location.pathname.startsWith('/blog'));

  return (
    <nav className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-lg border-b border-gray-200 dark:border-gray-800 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link to="/" className="flex items-center space-x-3">
            <div className="bg-gradient-to-br from-blue-600 to-purple-600 p-2.5 rounded-xl shadow-lg">
              <Stethoscope className="h-6 w-6 text-white" />
            </div>
            <div>
              <span className="text-xl font-bold text-gray-900 dark:text-white">Directorio Bariátrico</span>
              <p className="text-xs text-gray-500 dark:text-gray-400 hidden sm:block tracking-wider">BARIALINKS</p>
            </div>
          </Link>

          <div className="hidden md:flex items-center space-x-1">
            {navItems.map(item => (
              <Link key={item.name} to={item.path} className={`relative px-4 py-2 text-sm font-semibold transition-colors rounded-lg ${isActive(item.path) ? 'text-blue-600 dark:text-blue-400' : 'text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-gray-100 dark:hover:bg-gray-800'}`}>
                {item.name}
                {isActive(item.path) && <motion.div layoutId="activeTab" className="absolute bottom-0 left-2 right-2 h-0.5 bg-blue-600 dark:bg-blue-400 rounded-full" initial={false} transition={{ type: "spring", stiffness: 500, damping: 30 }} />}
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center space-x-2">
            {!loading && (
              user ? (
                <>
                  <Button variant="outline" size="sm" asChild>
                    <Link to="/mi-perfil">
                      <Briefcase className="h-4 w-4 mr-2" />
                      Mi Perfil
                    </Link>
                  </Button>
                  <Button variant="ghost" size="sm" onClick={handleSignOut}>
                    <LogOut className="h-4 w-4" />
                  </Button>
                </>
              ) : (
                <>
                  <Button variant="ghost" size="sm" asChild>
                    <Link to="/login">
                      Iniciar Sesión
                    </Link>
                  </Button>
                  <Button variant="outline" size="sm" asChild>
                    <Link to="/registro">
                      <User className="h-4 w-4 mr-2" />
                      Registrarse
                    </Link>
                  </Button>
                </>
              )
            )}
            <Button size="sm" asChild>
              <Link to="/directorio">
                <Search className="h-4 w-4 mr-2" />
                Buscar
              </Link>
            </Button>
          </div>

          <div className="md:hidden">
            <Button variant="ghost" size="icon" onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {isOpen && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="md:hidden border-t border-gray-200 dark:border-gray-800">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navItems.map(item => (
                <Link key={item.name} to={item.path} className={`block px-3 py-2 text-base font-medium rounded-md ${isActive(item.path) ? 'text-blue-600 bg-blue-50 dark:bg-blue-900/50' : 'text-gray-700 dark:text-gray-300 hover:text-blue-600 hover:bg-gray-50 dark:hover:bg-gray-800'}`} onClick={() => setIsOpen(false)}>
                  {item.name}
                </Link>
              ))}
              <div className="pt-4 space-y-2">
                {!loading && (
                  user ? (
                    <>
                      <Button variant="outline" className="w-full justify-start" asChild>
                        <Link to="/mi-perfil" onClick={() => setIsOpen(false)}>
                          <Briefcase className="h-4 w-4 mr-2" />
                          Mi Perfil
                        </Link>
                      </Button>
                      <Button variant="ghost" className="w-full justify-start" onClick={() => { handleSignOut(); setIsOpen(false); }}>
                        <LogOut className="h-4 w-4 mr-2" />
                        Cerrar Sesión
                      </Button>
                    </>
                  ) : (
                    <>
                      <Button variant="outline" className="w-full justify-start" asChild>
                        <Link to="/login" onClick={() => setIsOpen(false)}>
                          <LogIn className="h-4 w-4 mr-2" />
                          Iniciar Sesión
                        </Link>
                      </Button>
                      <Button variant="outline" className="w-full justify-start" asChild>
                        <Link to="/registro" onClick={() => setIsOpen(false)}>
                          <User className="h-4 w-4 mr-2" />
                          Registrarse
                        </Link>
                      </Button>
                    </>
                  )
                )}
                <Button className="w-full" asChild>
                  <Link to="/directorio" onClick={() => setIsOpen(false)}>
                    <Search className="h-4 w-4 mr-2" />
                    Buscar Profesional
                  </Link>
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </nav>
  );
};
export default Navbar;