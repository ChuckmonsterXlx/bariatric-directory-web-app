import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { toast } from '@/components/ui/use-toast';
import { blogPosts as initialPosts } from '@/config/blogPosts';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import BlogEditor from '@/components/admin/blog/BlogEditor';
import PostsList from '@/components/admin/blog/PostsList';

const AdminBlogPage = () => {
  const [posts, setPosts] = useState(initialPosts);
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [editingPost, setEditingPost] = useState(null);

  const handleSavePost = (postData) => {
    if (editingPost) {
      // Update post
      setPosts(posts.map(p => p.id === editingPost.id ? { ...p, ...postData, slug: postData.title.toLowerCase().replace(/\s+/g, '-') } : p));
      toast({ title: "Artículo actualizado con éxito." });
    } else {
      // Create new post
      const newPost = {
        id: Date.now(),
        ...postData,
        slug: postData.title.toLowerCase().replace(/\s+/g, '-'),
        date: new Date().toISOString().split('T')[0],
        author: "Admin" // O el autor logueado
      };
      setPosts([newPost, ...posts]);
      toast({ title: "Nuevo artículo creado.", className: 'bg-green-100 text-green-800' });
    }
    setIsEditorOpen(false);
    setEditingPost(null);
  };

  const handleEditPost = (post) => {
    setEditingPost(post);
    setIsEditorOpen(true);
  };

  const handleDeletePost = (id) => {
    setPosts(posts.filter(p => p.id !== id));
    toast({ title: "Artículo eliminado.", variant: "destructive" });
  };

  const openNewPostEditor = () => {
    setEditingPost(null);
    setIsEditorOpen(true);
  };

  return (
    <>
      <Helmet>
        <title>Gestión del Blog - CMCOEM</title>
        <meta name="description" content="Crea, edita y gestiona los artículos del blog bariátrico." />
      </Helmet>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <section className="bg-gradient-to-r from-cyan-600 to-teal-600 py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white flex justify-between items-center">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <h1 className="text-4xl md:text-5xl font-bold">Gestión del Blog</h1>
              <p className="text-xl mt-2 opacity-90">Administra el contenido del blog bariátrico.</p>
            </motion.div>
            <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, delay: 0.2 }}>
              <Button size="lg" onClick={openNewPostEditor}>
                <Plus className="mr-2 h-5 w-5" />
                Nuevo Artículo
              </Button>
            </motion.div>
          </div>
        </section>

        <section className="py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {isEditorOpen ? (
              <BlogEditor
                post={editingPost}
                onSave={handleSavePost}
                onCancel={() => { setIsEditorOpen(false); setEditingPost(null); }}
              />
            ) : (
              <PostsList
                posts={posts}
                onEdit={handleEditPost}
                onDelete={handleDeletePost}
              />
            )}
          </div>
        </section>
      </div>
    </>
  );
};

export default AdminBlogPage;