import React from 'react';
import { InstagramIcon, FacebookIcon, LinkedinIcon, TikTokIcon, YoutubeIcon } from '@/components/icons/SocialIcons';
import { Globe, Phone } from 'lucide-react';

const SocialInput = ({ icon: Icon, placeholder, value, onChange }) => (
  <div className="relative">
    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
      <Icon className="h-5 w-5 text-gray-400" />
    </div>
    <input
      type="url"
      value={value}
      onChange={onChange}
      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
      placeholder={placeholder}
    />
  </div>
);

const ContactStep = ({ formData, handleInputChange }) => {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Contacto y Redes Sociales</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">WhatsApp Business *</label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Phone className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="tel"
              value={formData.whatsapp}
              onChange={(e) => handleInputChange('whatsapp', e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="+52 XX XXXX XXXX"
            />
          </div>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Sitio Web Personal</label>
           <SocialInput
            icon={Globe}
            placeholder="https://su-sitio-web.com"
            value={formData.website}
            onChange={(e) => handleInputChange('website', e.target.value)}
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-2">Redes Sociales (Opcional)</label>
          <div className="space-y-4">
            <SocialInput
              icon={InstagramIcon}
              placeholder="https://instagram.com/su_usuario"
              value={formData.instagram}
              onChange={(e) => handleInputChange('instagram', e.target.value)}
            />
            <SocialInput
              icon={FacebookIcon}
              placeholder="https://facebook.com/su_pagina"
              value={formData.facebook}
              onChange={(e) => handleInputChange('facebook', e.target.value)}
            />
            <SocialInput
              icon={LinkedinIcon}
              placeholder="https://linkedin.com/in/su_perfil"
              value={formData.linkedin}
              onChange={(e) => handleInputChange('linkedin', e.target.value)}
            />
            <SocialInput
              icon={TikTokIcon}
              placeholder="https://tiktok.com/@su_usuario"
              value={formData.tiktok}
              onChange={(e) => handleInputChange('tiktok', e.target.value)}
            />
            <SocialInput
              icon={YoutubeIcon}
              placeholder="https://youtube.com/c/su_canal"
              value={formData.youtube}
              onChange={(e) => handleInputChange('youtube', e.target.value)}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactStep;