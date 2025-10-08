import React from 'react';
import { Link } from 'react-router-dom';
import { Stethoscope, Mail, Phone, MapPin } from 'lucide-react';
import { FacebookIcon, InstagramIcon, LinkedinIcon } from '@/components/icons/SocialIcons';
import { toast } from '@/components/ui/use-toast';

const Footer = () => {
  const handleSocialClick = socialMedia => {
    toast({
      title: `🚧 Enlace a ${socialMedia} no implementado`,
      description: "¡Pero no te preocupes! Puedes solicitarlo en tu próximo prompt! 🚀"
    });
  };
  return (
    <footer className="bg-gray-900 text-white dark:bg-black/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="space-y-4">
            <Link to="/" className="flex items-center space-x-2">
              <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-2 rounded-lg">
                <Stethoscope className="h-6 w-6 text-white" />
              </div>
              <div>
                <span className="text-xl font-bold">Directorio Bariátrico</span>
                <p className="text-sm text-gray-400">BARIALINKS</p>
              </div>
            </Link>
            <p className="text-gray-400 text-sm">
              Conectando pacientes con profesionales certificados en cirugía bariátrica y obesidad en México.
            </p>
            <div className="flex space-x-4 pt-2">
              <button onClick={() => handleSocialClick('Facebook')} className="text-gray-400 hover:text-blue-500 transition-colors"><FacebookIcon className="h-5 w-5" /></button>
              <button onClick={() => handleSocialClick('Instagram')} className="text-gray-400 hover:text-pink-500 transition-colors"><InstagramIcon className="h-5 w-5" /></button>
              <button onClick={() => handleSocialClick('LinkedIn')} className="text-gray-400 hover:text-blue-600 transition-colors"><LinkedinIcon className="h-5 w-5" /></button>
            </div>
          </div>

          <div>
            <span className="text-lg font-semibold mb-4 block">Enlaces Rápidos</span>
            <ul className="space-y-2">
              <li><Link to="/" className="text-gray-400 hover:text-white transition-colors">Inicio</Link></li>
              <li><Link to="/directorio" className="text-gray-400 hover:text-white transition-colors">Directorio</Link></li>
              <li><Link to="/registro" className="text-gray-400 hover:text-white transition-colors">Registro Profesional</Link></li>
              <li><Link to="/nosotros" className="text-gray-400 hover:text-white transition-colors">Nosotros</Link></li>
              <li><Link to="/contacto" className="text-gray-400 hover:text-white transition-colors">Contacto</Link></li>
              <li><Link to="/admin" className="text-gray-400 hover:text-white transition-colors">Panel de Administración</Link></li>
            </ul>
          </div>

          <div>
            <span className="text-lg font-semibold mb-4 block">Especialidades</span>
            <ul className="space-y-2 text-gray-400">
              <li>Cirugía Bariátrica</li>
              <li>Nutrición Especializada</li>
              <li>Psicología de la Obesidad</li>
              <li>Equipos Multidisciplinarios</li>
              <li>Medicina Interna</li>
            </ul>
          </div>

          <div>
            <span className="text-lg font-semibold mb-4 block">Contacto</span>
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-blue-500" />
                <span className="text-gray-400 text-sm">info@cmcoem.org.mx</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-blue-500" />
                <span className="text-gray-400 text-sm">+52 55 1234 5678</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4 text-blue-500" />
                <span className="text-gray-400 text-sm">Ciudad de México, México</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} Colegio Mexicano de Cirugía de Obesidad y Enfermedades Metabólicas. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default React.memo(Footer);