import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ExternalLink } from 'lucide-react';

const BlogManagementTab = () => {
  return (
    <div className="text-center py-12 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
      <h3 className="text-2xl font-bold text-gray-800 dark:text-white">Gestión Completa del Blog</h3>
      <p className="mt-2 text-gray-600 dark:text-gray-400 max-w-xl mx-auto">
        Para crear, editar y administrar los artículos del blog, hemos habilitado un gestor de contenido dedicado.
      </p>
      <div className="mt-6">
        <Button asChild size="lg">
          <Link to="/admin/blog">
            Ir al Gestor del Blog
            <ExternalLink className="ml-2 h-5 w-5" />
          </Link>
        </Button>
      </div>
    </div>
  );
};

export default BlogManagementTab;