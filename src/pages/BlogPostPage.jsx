import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { blogPosts } from '@/config/blogPosts';
import { Calendar, User, Tag, ArrowLeft } from 'lucide-react';

const BlogPostPage = () => {
  const { slug } = useParams();
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
        <h1 className="text-4xl font-bold text-gray-800 dark:text-white">Artículo no encontrado</h1>
        <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">Lo sentimos, no pudimos encontrar la publicación que buscas.</p>
        <Link to="/blog" className="mt-8 inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700">
          <ArrowLeft className="mr-2 -ml-1 h-5 w-5" />
          Volver al Blog
        </Link>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>{post.title} - Blog CMCOEM</title>
        <meta name="description" content={post.summary} />
        <meta property="og:title" content={post.title} />
        <meta property="og:description" content={post.summary} />
        <meta property="og:image" content={post.imageUrl} />
        <meta property="og:type" content="article" />
      </Helmet>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-white dark:bg-gray-900"
      >
        <div className="relative h-64 md:h-96">
          <img src={post.imageUrl} alt={post.title} className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
          <div className="relative -mt-16 md:-mt-24 bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-6 sm:p-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400 mb-4">
                <div className="flex items-center">
                  <Calendar className="h-4 w-4 mr-1.5" />
                  <span>{post.date}</span>
                </div>
                <div className="flex items-center">
                  <User className="h-4 w-4 mr-1.5" />
                  <span>{post.author}</span>
                </div>
                <div className="flex items-center bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300 px-2 py-1 rounded-full">
                  <Tag className="h-4 w-4 mr-1.5" />
                  <span>{post.category}</span>
                </div>
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white tracking-tight mb-6">
                {post.title}
              </h1>
              <div
                className="prose prose-lg dark:prose-invert max-w-none text-gray-700 dark:text-gray-300"
                dangerouslySetInnerHTML={{ __html: post.content }}
              />
              <div className="mt-12 border-t border-gray-200 dark:border-gray-700 pt-8">
                <Link to="/blog" className="inline-flex items-center text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 font-semibold">
                  <ArrowLeft className="mr-2 h-5 w-5" />
                  Volver a todos los artículos
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </>
  );
};

export default BlogPostPage;