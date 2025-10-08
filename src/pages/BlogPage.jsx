import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { blogPosts } from '@/config/blogPosts';
import BlogCard from '@/components/blog/BlogCard';

const BlogPage = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  return (
    <>
      <Helmet>
        <title>Blog Bariátrico - CMCOEM</title>
        <meta name="description" content="Artículos, noticias y consejos sobre cirugía bariátrica, nutrición y bienestar de la mano de expertos certificados." />
      </Helmet>
      <div className="bg-gray-50 dark:bg-gray-900">
        <section className="bg-gradient-to-r from-teal-600 to-cyan-600 py-20 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-4xl md:text-5xl font-extrabold tracking-tight"
            >
              Blog Bariátrico
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-4 max-w-2xl mx-auto text-xl text-cyan-100"
            >
              Información de confianza para tu viaje de transformación.
            </motion.p>
          </div>
        </section>

        <section className="py-16 sm:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              className="grid gap-12 md:grid-cols-2 lg:grid-cols-3"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              {blogPosts.map((post) => (
                <BlogCard key={post.id} post={post} />
              ))}
            </motion.div>
          </div>
        </section>
      </div>
    </>
  );
};

export default BlogPage;