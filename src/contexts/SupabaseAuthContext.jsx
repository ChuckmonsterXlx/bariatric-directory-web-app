import React, { createContext, useContext, useState, useCallback, useMemo, useEffect } from 'react';
import { useToast } from '@/components/ui/use-toast';

const mockUsers = [
  { id: 1, email: 'superadmin@directoriobariatrico.com', password: '123456', name: 'Admin General', role: 'super_admin' },
  { id: 2, email: 'moderador@directoriobariatrico.com', password: '123456', name: 'Moderador Contenido', role: 'moderator' },
  { id: 3, email: 'admin@directoriobariatrico.com', password: '123456', name: 'Carlos Vizcarra', role: 'admin' },
  { id: 4, email: 'usuario@directoriobariatrico.com', password: '123456', name: 'Ana de la Torre', role: 'viewer' },
];

const AuthContext = createContext(undefined);

export const AuthProvider = ({ children }) => {
  const { toast } = useToast();

  const [user, setUser] = useState(null);
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const storedSession = localStorage.getItem('auth-session');
      if (storedSession) {
        const parsedSession = JSON.parse(storedSession);
        setSession(parsedSession);
        setUser(parsedSession.user);
      }
    } catch (error) {
      console.error("Failed to parse session from localStorage", error);
      localStorage.removeItem('auth-session');
    }
    setLoading(false);
  }, []);

  const signIn = useCallback(async (email, password) => {
    const foundUser = mockUsers.find(u => u.email === email && u.password === password);

    if (foundUser) {
      const newSession = {
        user: {
          id: foundUser.id,
          email: foundUser.email,
          user_metadata: {
            name: foundUser.name,
            role: foundUser.role,
          },
        },
        token: `mock-token-${Date.now()}`,
      };
      localStorage.setItem('auth-session', JSON.stringify(newSession));
      setSession(newSession);
      setUser(newSession.user);
      return { error: null };
    } else {
      const error = { message: "Credenciales inválidas. Por favor, inténtalo de nuevo." };
      toast({
        variant: "destructive",
        title: "Inicio de sesión fallido",
        description: error.message,
      });
      return { error };
    }
  }, [toast]);

  const signOut = useCallback(async () => {
    localStorage.removeItem('auth-session');
    setSession(null);
    setUser(null);
    toast({
      title: "Sesión cerrada",
      description: "Has cerrado sesión correctamente.",
    });
    return { error: null };
  }, [toast]);
  
  const signUp = useCallback(async (email, password, options) => {
    toast({
        variant: "destructive",
        title: "Función no disponible",
        description: "El registro de usuarios está deshabilitado en el modo de demostración.",
      });
    return { error: { message: "Función no disponible" } };
  }, [toast]);

  const value = useMemo(() => ({
    user,
    session,
    loading,
    signUp,
    signIn,
    signOut,
  }), [user, session, loading, signUp, signIn, signOut]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};