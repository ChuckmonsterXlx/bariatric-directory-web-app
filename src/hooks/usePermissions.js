import { useAuth } from '@/contexts/SupabaseAuthContext';
import { rolePermissions } from '@/config/permissions';

export const usePermissions = () => {
  const { user } = useAuth();
  const role = user?.user_metadata?.role;

  const can = (permission) => {
    if (!role) {
      return false;
    }
    const userPermissions = rolePermissions[role] || [];
    return userPermissions.includes(permission);
  };

  return { can, role };
};