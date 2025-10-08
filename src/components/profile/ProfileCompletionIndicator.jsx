import React, { useState, useEffect } from 'react';
    import { Progress } from '@/components/ui/progress';

    const ProfileCompletionIndicator = ({ professional }) => {
      const [completion, setCompletion] = useState(0);
      const [missingFields, setMissingFields] = useState([]);

      useEffect(() => {
        const calculateCompletion = () => {
          const fields = {
            'Foto de perfil': !!professional.profile_photo,
            'Descripción': !!professional.description && professional.description.length > 100,
            'Enfocado en': professional.focused_on?.length > 0,
            'Experiencia laboral': professional.experience?.length > 0,
            'Formación académica': professional.education?.length > 0,
            'Certificaciones': professional.certifications?.length > 1,
            'Ubicaciones': professional.locations?.length > 0,
            'Servicios': professional.services?.length > 0,
            'Novedades': professional.news?.length > 0
          };
          
          const completed = Object.values(fields).filter(Boolean).length;
          const total = Object.keys(fields).length;
          const percentage = Math.round((completed / total) * 100);
          
          const missing = Object.entries(fields)
            .filter(([, value]) => !value)
            .map(([key]) => key);
          
          setCompletion(percentage);
          setMissingFields(missing);
        };
        calculateCompletion();
      }, [professional]);
      
      const getProgressColor = () => {
          if (completion === 100) return "bg-green-500";
          if (completion >= 70) return "bg-yellow-500";
          return "bg-red-500";
      }

      return (
        <div className="bg-white rounded-lg shadow-lg p-6">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-bold text-lg">Completitud del Perfil</h3>
            <span className={`text-2xl font-bold ${
              completion === 100 ? 'text-green-600' : 
              completion >= 70 ? 'text-yellow-600' : 'text-red-600'
            }`}>
              {completion}%
            </span>
          </div>
          
          <Progress value={completion} className="w-full [&>div]:bg-green-500" indicatorClassName={getProgressColor()} />
          
          {completion < 100 && (
            <div className="mt-4 bg-yellow-50 border border-yellow-200 rounded p-4">
              <p className="text-sm font-medium text-yellow-800 mb-2">
                Completa tu perfil para mayor visibilidad:
              </p>
              <ul className="text-sm text-yellow-700 space-y-1 list-disc list-inside">
                {missingFields.map(field => (
                  <li key={field}>{field}</li>
                ))}
              </ul>
            </div>
          )}
          
          {completion === 100 && (
            <div className="mt-4 bg-green-50 border border-green-200 rounded p-4">
              <p className="text-sm font-bold text-green-700">
                ✓ ¡Perfil completo! Tienes máxima visibilidad en el directorio.
              </p>
            </div>
          )}
        </div>
      );
    };

    export default ProfileCompletionIndicator;