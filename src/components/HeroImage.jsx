import React from 'react';

const HeroImage = () => {
  return (
    <div className='flex justify-center items-center'>
      <img  
        class='w-full max-w-md'
        alt='Ilustración de un médico y un paciente conversando' src="https://images.unsplash.com/photo-1588776813677-77aaf5595b83" />
    </div>
  );
};

export default HeroImage;