import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, MoreVertical, Edit, Trash2, Shield, KeyRound } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/components/ui/use-toast';
import { usePermissions } from '@/hooks/usePermissions';
import { PERMISSIONS, ROLES } from '@/config/permissions';
import UserFormModal from '@/components/admin/UserFormModal';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

const roleStyles = {
  [ROLES.SUPER_ADMIN]: 'bg-red-100 text-red-800 border-red-200 dark:bg-red-900/30 dark:text-red-300 dark:border-red-700',
  [ROLES.ADMIN]: 'bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-900/30 dark:text-blue-300 dark:border-blue-700',
  [ROLES.MODERATOR]: 'bg-yellow-100 text-yellow-800 border-yellow-200 dark:bg-yellow-900/30 dark:text-yellow-300 dark:border-yellow-700',
  [ROLES.VIEWER]: 'bg-gray-100 text-gray-800 border-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:border-gray-600',
};

const UsersTab = ({ users, onUsersChange }) => {
    const { toast } = useToast();
    const { can } = usePermissions();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingUser, setEditingUser] = useState(null);
    const [isDeleteAlertOpen, setIsDeleteAlertOpen] = useState(false);
    const [userToDelete, setUserToDelete] = useState(null);

    const handleOpenModal = (user = null) => {
        setEditingUser(user);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setEditingUser(null);
    };

    const handleSaveUser = (userData) => {
        let updatedUsers;
        if (editingUser) {
            updatedUsers = users.map(u => u.id === editingUser.id ? { ...u, ...userData } : u);
        } else {
            const newUser = { 
                id: Date.now(), 
                ...userData, 
                lastLogin: 'Recién creado' 
            };
            updatedUsers = [...users, newUser];
        }
        onUsersChange(updatedUsers);
        toast({
            title: `Usuario ${editingUser ? 'actualizado' : 'creado'}`,
            description: `El usuario ${userData.name} ha sido guardado correctamente.`,
        });
        handleCloseModal();
    };

    const confirmDeleteUser = (user) => {
        setUserToDelete(user);
        setIsDeleteAlertOpen(true);
    };

    const handleDeleteUser = () => {
        if (!userToDelete) return;
        const updatedUsers = users.filter(u => u.id !== userToDelete.id);
        onUsersChange(updatedUsers);
        toast({
            title: 'Usuario Eliminado',
            description: `El usuario ${userToDelete.name} ha sido eliminado.`,
            variant: 'destructive'
        });
        setIsDeleteAlertOpen(false);
        setUserToDelete(null);
    };
  
    return (
        <>
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
            >
                <Card>
                    <CardHeader>
                      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                        <div>
                          <CardTitle>Usuarios Administradores</CardTitle>
                          <CardDescription>Gestiona los roles y permisos del equipo.</CardDescription>
                        </div>
                        {can(PERMISSIONS.MANAGE_USERS) && (
                          <Button onClick={() => handleOpenModal()}>
                              <Plus className="mr-2 h-4 w-4" />
                              Añadir Usuario
                          </Button>
                        )}
                      </div>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {users.map((user) => (
                                <div key={user.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg border border-gray-200 dark:border-gray-700">
                                    <div className="flex items-center space-x-4">
                                        <div className="p-3 bg-gray-100 dark:bg-gray-700 rounded-full">
                                            <Shield className="h-6 w-6 text-gray-500 dark:text-gray-300"/>
                                        </div>
                                        <div>
                                            <p className="font-semibold text-gray-900 dark:text-gray-100">{user.name}</p>
                                            <p className="text-sm text-gray-500 dark:text-gray-400">{user.email}</p>
                                            <p className="text-xs text-gray-400 dark:text-gray-500">Último acceso: {user.lastLogin}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center space-x-4">
                                        <Badge variant="outline" className={`${roleStyles[user.role]} capitalize`}>
                                            {user.role.replace('_', ' ')}
                                        </Badge>
                                        {can(PERMISSIONS.MANAGE_USERS) && (
                                          <DropdownMenu>
                                              <DropdownMenuTrigger asChild>
                                                  <Button variant="ghost" className="h-8 w-8 p-0">
                                                      <span className="sr-only">Abrir menú</span>
                                                      <MoreVertical className="h-4 w-4" />
                                                  </Button>
                                              </DropdownMenuTrigger>
                                              <DropdownMenuContent align="end">
                                                  <DropdownMenuItem onClick={() => handleOpenModal(user)}>
                                                      <Edit className="mr-2 h-4 w-4" />
                                                      <span>Editar</span>
                                                  </DropdownMenuItem>
                                                  <DropdownMenuItem onClick={() => handleOpenModal(user)}>
                                                      <KeyRound className="mr-2 h-4 w-4" />
                                                      <span>Cambiar Contraseña</span>
                                                  </DropdownMenuItem>
                                                  <DropdownMenuItem onClick={() => confirmDeleteUser(user)} className="text-red-600 focus:bg-red-50 focus:text-red-700">
                                                      <Trash2 className="mr-2 h-4 w-4" />
                                                      <span>Eliminar</span>
                                                  </DropdownMenuItem>
                                              </DropdownMenuContent>
                                          </DropdownMenu>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </motion.div>

            <UserFormModal
                isOpen={isModalOpen}
                onClose={handleCloseModal}
                onSave={handleSaveUser}
                user={editingUser}
            />

            <AlertDialog open={isDeleteAlertOpen} onOpenChange={setIsDeleteAlertOpen}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>¿Estás seguro?</AlertDialogTitle>
                        <AlertDialogDescription>
                            Esta acción no se puede deshacer. Esto eliminará permanentemente al usuario
                            <span className="font-bold"> {userToDelete?.name}</span>.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel onClick={() => setUserToDelete(null)}>Cancelar</AlertDialogCancel>
                        <AlertDialogAction onClick={handleDeleteUser} className="bg-red-600 hover:bg-red-700">Eliminar</AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </>
    );
};

export default UsersTab;