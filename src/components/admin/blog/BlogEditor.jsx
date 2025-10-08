import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { motion } from 'framer-motion';

const BlogEditor = ({ post, onSave, onCancel }) => {
  const [title, setTitle] = useState('');
  const [summary, setSummary] = useState('');
  const [content, setContent] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [category, setCategory] = useState('');

  useEffect(() => {
    if (post) {
      setTitle(post.title);
      setSummary(post.summary);
      setContent(post.content.replace(/<[^>]*>?/gm, '')); // Simple HTML strip for textarea
      setImageUrl(post.imageUrl);
      setCategory(post.category);
    }
  }, [post]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({ title, summary, content: `<p>${content.replace(/\n/g, '</p><p>')}</p>`, imageUrl, category });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8"
    >
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
        {post ? 'Editar Artículo' : 'Crear Nuevo Artículo'}
      </h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="title">Título</Label>
          <Input id="title" value={title} onChange={(e) => setTitle(e.target.value)} required />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="imageUrl">URL de la Imagen de Portada</Label>
            <Input id="imageUrl" value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="category">Categoría</Label>
            <Input id="category" value={category} onChange={(e) => setCategory(e.target.value)} required />
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="summary">Resumen (para la tarjeta del blog)</Label>
          <Textarea id="summary" value={summary} onChange={(e) => setSummary(e.target.value)} required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="content">Contenido del Artículo (HTML simple permitido)</Label>
          <Textarea id="content" value={content} onChange={(e) => setContent(e.target.value)} rows={15} required />
        </div>
        <div className="flex justify-end gap-4">
          <Button type="button" variant="outline" onClick={onCancel}>Cancelar</Button>
          <Button type="submit">Guardar Artículo</Button>
        </div>
      </form>
    </motion.div>
  );
};

export default BlogEditor;