import React, { useRef, useEffect, useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { motion } from 'framer-motion';

const SponsorCard = ({ sponsor, onImpression, onClick }) => {
  const { ref, inView } = useInView({
    threshold: 0.5,
    triggerOnce: true,
  });

  const [hasTrackedImpression, setHasTrackedImpression] = useState(false);

  useEffect(() => {
    if (inView && !hasTrackedImpression) {
      onImpression();
      setHasTrackedImpression(true);
    }
  }, [inView, hasTrackedImpression, onImpression]);

  const handleClick = () => {
    onClick();
    window.open(sponsor.website_url, '_blank', 'noopener,noreferrer');
  };

  const content = sponsor.content[0] || {};

  return (
    <motion.div
      ref={ref}
      className="sponsor-card bg-white rounded-lg shadow-sm hover:shadow-lg transition-shadow overflow-hidden flex flex-col"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      {content.media_url && (
        <img
          src={content.media_url}
          alt={content.title}
          className="w-full h-32 object-cover"
        />
      )}
      
      <div className="p-4 flex flex-col flex-grow">
        <div className="flex items-center gap-3 mb-3">
          <img
            src={sponsor.company_logo}
            alt={`${sponsor.company_name} logo`}
            className="w-12 h-12 object-contain flex-shrink-0"
          />
          <div className="flex-1">
            <h4 className="font-semibold text-gray-900 text-sm">
              {sponsor.company_name}
            </h4>
            <span className="text-xs text-gray-500 capitalize">
              {sponsor.sponsor_category.replace('_', ' ')}
            </span>
          </div>
        </div>
        
        <p className="text-sm text-gray-600 mb-4 line-clamp-2 flex-grow">
          {content.description}
        </p>
        
        <button
          onClick={handleClick}
          className="w-full mt-auto px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white text-sm font-medium rounded-lg transition-colors"
        >
          {content.call_to_action_text || 'Conocer más'}
        </button>
      </div>
    </motion.div>
  );
};

export default SponsorCard;