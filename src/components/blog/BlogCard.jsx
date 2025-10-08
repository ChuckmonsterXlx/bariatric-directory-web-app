import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Calendar, Tag } from 'lucide-react';

const BlogCard = ({ post }) => {
  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <motion.div
      className="flex flex-col rounded-2xl shadow-lg overflow-hidden bg-white dark:bg-gray-800 h-full group"
      variants={cardVariants}
    >
      <div className="flex-shrink-0">
        <Link to={`/blog/${post.slug}`} className="block h-48 overflow-hidden">
          <img className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" src={post.imageUrl} alt={post.title} />
        </Link>
      </div>
      <div className="flex-1 p-6 flex flex-col justify-between">
        <div className="flex-1">
          <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400 mb-2">
            <div className="flex items-center">
              <Calendar className="h-4 w-4 mr-1.5" />
              <span>{post.date}</span>
            </div>
            <div className="flex items-center bg-cyan-100 dark:bg-cyan-900/50 text-cyan-800 dark:text-cyan-300 px-2 py-0.5 rounded-full">
              <Tag className="h-3 w-3 mr-1" />
              <span>{post.category}</span>
            </div>
          </div>
          <Link to={`/blog/${post.slug}`} className="block mt-2">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors duration-300">
              {post.title}
            </h3>
            <p className="mt-3 text-base text-gray-600 dark:text-gray-300">
              {post.summary}
            </p>
          </Link>
        </div>
        <div className="mt-6">
          <Link to={`/blog/${post.slug}`} className="font-semibold text-cyan-600 dark:text-cyan-400 group-hover:text-cyan-700 dark:group-hover:text-cyan-300 inline-flex items-center">
            Leer más
            <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

export default BlogCard;