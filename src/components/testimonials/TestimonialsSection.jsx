import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Star, ThumbsUp, UserCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import TestimonialForm from '@/components/testimonials/TestimonialForm';
import { testimonials as mockTestimonials } from '@/config/testimonials';

const TestimonialsSection = ({ professionalId }) => {
  const [testimonials, setTestimonials] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [visibleCount, setVisibleCount] = useState(3);

  useEffect(() => {
    // Filter testimonials for the current professional and only show approved ones
    const professionalTestimonials = mockTestimonials.filter(
      t => t.professional_id === professionalId && t.status === 'approved'
    );
    setTestimonials(professionalTestimonials);
  }, [professionalId]);

  const handleSuccess = () => {
    setShowForm(false);
    // Potentially refetch testimonials here
  };

  const handleLoadMore = () => {
    setVisibleCount(prevCount => prevCount + 3);
  };
  
  const StarRating = ({ rating }) => (
    <div className="flex items-center">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          className={`h-5 w-5 ${i < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
        />
      ))}
    </div>
  );

  return (
    <div className="p-6 md:p-8">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Experiencias de Pacientes</h2>
        <Button onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Cerrar Formulario' : 'Escribir una Reseña'}
        </Button>
      </div>

      {showForm && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="mb-8 overflow-hidden"
        >
          <TestimonialForm professionalId={professionalId} onSuccess={handleSuccess} />
        </motion.div>
      )}
      
      {testimonials.length === 0 && !showForm ? (
        <div className="text-center py-10 bg-gray-50 rounded-lg">
          <ThumbsUp className="mx-auto h-12 w-12 text-gray-400" />
          <p className="mt-4 text-gray-600">Sé el primero en compartir tu experiencia con este profesional.</p>
        </div>
      ) : (
        <div className="space-y-6">
          {testimonials.slice(0, visibleCount).map((testimonial) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="bg-gray-50 p-6 rounded-lg border-l-4 border-blue-500"
            >
              <div className="flex items-start justify-between">
                <div>
                   <h3 className="font-bold text-lg text-gray-800">{testimonial.title}</h3>
                   <StarRating rating={testimonial.rating} />
                </div>
                <div className="text-right">
                    <p className="font-semibold text-sm flex items-center gap-2">
                        <UserCircle className="h-5 w-5 text-gray-400" />
                        {testimonial.is_anonymous ? 'Anónimo' : testimonial.patient_name}
                    </p>
                    <p className="text-xs text-gray-500">{new Date(testimonial.created_at).toLocaleDateString('es-MX')}</p>
                </div>
              </div>
              <p className="text-gray-700 mt-4 italic">"{testimonial.testimonial_text}"</p>
            </motion.div>
          ))}
          {visibleCount < testimonials.length && (
            <div className="text-center mt-6">
              <Button onClick={handleLoadMore} variant="outline">Cargar más testimonios</Button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default TestimonialsSection;