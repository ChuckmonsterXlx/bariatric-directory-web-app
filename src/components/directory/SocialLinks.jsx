import React from 'react';
import { toast } from '@/components/ui/use-toast';
import { InstagramIcon, FacebookIcon, LinkedinIcon, TikTokIcon, YoutubeIcon } from '@/components/icons/SocialIcons';
import { Globe } from 'lucide-react';

const socialNetworks = [
  { name: 'website', icon: Globe, color: 'hover:text-gray-500', label: 'Sitio Web' },
  { name: 'instagram', icon: InstagramIcon, color: 'hover:text-pink-500', label: 'Instagram' },
  { name: 'facebook', icon: FacebookIcon, color: 'hover:text-blue-600', label: 'Facebook' },
  { name: 'linkedin', icon: LinkedinIcon, color: 'hover:text-blue-700', label: 'LinkedIn' },
  { name: 'tiktok', icon: TikTokIcon, color: 'hover:text-black', label: 'TikTok' },
  { name: 'youtube', icon: YoutubeIcon, color: 'hover:text-red-600', label: 'YouTube' },
];

const SocialLinks = ({ professional }) => {
  const handleSocialClick = (url, networkName) => {
    if (!url) {
      toast({
        title: `Perfil de ${networkName} no disponible`,
        description: "Este profesional no ha proporcionado un enlace.",
        variant: "destructive"
      });
      return;
    }
    window.open(url.startsWith('http') ? url : `https://${url}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="flex items-center justify-center space-x-4">
      {socialNetworks.map(network => {
        const url = professional.social?.[network.name];
        if (!url) return null;

        return (
          <button
            key={network.name}
            onClick={() => handleSocialClick(url, network.label)}
            className={`text-gray-400 transition-colors duration-300 ${network.color}`}
            aria-label={`Visitar ${network.label} de ${professional.name}`}
          >
            <network.icon className="w-6 h-6" />
          </button>
        );
      })}
    </div>
  );
};

export default SocialLinks;