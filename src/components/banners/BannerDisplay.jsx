import React, { useState, useEffect, useCallback } from 'react';
import BannerCarousel from '@/components/banners/BannerCarousel';
import SingleBanner from '@/components/banners/SingleBanner';
import { toast } from '@/components/ui/use-toast';

const mockBanners = [
  { id: 1, title: 'Consulta de Verano 20% OFF', description: "Válido en CDMX", professional: { slug: "dr-carlos-mendoza" }, imageUrl: "..." },
  { id: 2, title: 'Nutrición para una Nueva Vida', description: "Disponible en Monterrey", professional: { slug: "dra-ana-martinez" }, imageUrl: "..." },
  { id: 3, title: 'Apoyo Psicológico Post-cirugía', description: "Consulta online nacional", professional: { slug: "dr-roberto-silva" }, imageUrl: "..." },
];

const BannerDisplay = ({ bannerType }) => {
  const [banners, setBanners] = useState([]);
  
  useEffect(() => {
    const fetchBanners = () => {
      setBanners(mockBanners); 
    };
    
    fetchBanners();
  }, [bannerType]);

  const handleBannerView = useCallback((banner) => {
    // console.log(`Banner ${banner.id} visto`);
  }, []);

  const handleBannerClick = (banner) => {
     toast({
        title: "🚧 Redirección no implementada",
        description: `Se registraría el clic y se redirigiría a /profesional/${banner.professional.slug}.`,
    });
  };

  if (!banners || banners.length === 0) return null;

  return (
    <div className={`banner-container banner-${bannerType}`}>
      {banners.length > 1 ? (
        <BannerCarousel
          banners={banners}
          onView={handleBannerView}
          onClick={handleBannerClick}
          autoRotate={true}
          rotateInterval={8000}
          type={bannerType}
        />
      ) : (
        <SingleBanner
          banner={banners[0]}
          onView={handleBannerView}
          onClick={handleBannerClick}
          type={bannerType}
        />
      )}
    </div>
  );
};

export default React.memo(BannerDisplay);