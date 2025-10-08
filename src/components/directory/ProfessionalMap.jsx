import React, { useEffect, useState, useRef } from 'react';
import { GoogleMap, useJsApiLoader, MarkerF, InfoWindowF } from '@react-google-maps/api';
import { MarkerClusterer } from '@googlemaps/markerclusterer';
import { Link } from 'react-router-dom';

const containerStyle = {
  width: '100%',
  height: '100%',
  borderRadius: '1.5rem',
};

const defaultCenter = {
  lat: 23.6345,
  lng: -102.5528
};

const MapInfoWindow = ({ professional, onClose }) => (
    <div className="p-2 text-gray-800">
        <div className="flex items-center mb-2">
            <img  src={professional.image} alt={professional.name} className="w-12 h-12 rounded-full mr-3 object-cover" />
            <div>
                <h4 className="font-bold text-base">{professional.name}</h4>
                <p className="text-sm text-blue-600">{professional.specialty}</p>
            </div>
        </div>
        <Link to={`/profesional/${professional.id}`} className="text-sm text-blue-700 hover:underline">
            Ver perfil completo
        </Link>
    </div>
);


const ProfessionalMap = ({ professionals, center, zoom }) => {
  const { isLoaded, loadError } = useJsApiLoader({
    googleMapsApiKey: "" // User needs to provide this
  });

  const mapRef = useRef(null);
  const [activeMarker, setActiveMarker] = useState(null);
  const [clusterer, setClusterer] = useState(null);

  useEffect(() => {
    if (mapRef.current && professionals.length > 0 && isLoaded) {
      if (clusterer) {
        clusterer.clearMarkers();
      }
      
      const newClusterer = new MarkerClusterer({ map: mapRef.current });
      
      const markers = professionals.map(prof => {
        const marker = new window.google.maps.Marker({
            position: { lat: prof.lat, lng: prof.lng },
            title: prof.name
        });
        
        marker.addListener('click', () => {
          setActiveMarker(prof.id);
        });

        return marker;
      });

      newClusterer.addMarkers(markers);
      setClusterer(newClusterer);
    }
  }, [professionals, isLoaded]);

  const handleActiveMarker = (markerId) => {
    setActiveMarker(markerId);
  };

  const handleMapLoad = (map) => {
    mapRef.current = map;
  }

  if (loadError) {
    return (
        <div className="flex items-center justify-center h-full bg-red-100 text-red-700 p-4 rounded-2xl">
            Error al cargar el mapa. Por favor, verifica la clave API de Google Maps.
        </div>
    );
  }

  if (!isLoaded) {
    return (
        <div className="flex items-center justify-center h-full bg-gray-200 animate-pulse rounded-2xl">
            Cargando mapa...
        </div>
    );
  }

  return (
    <GoogleMap
      mapContainerStyle={containerStyle}
      center={center || defaultCenter}
      zoom={zoom || 5}
      onLoad={handleMapLoad}
      onClick={() => setActiveMarker(null)}
      options={{
        mapTypeControl: false,
        streetViewControl: false,
        fullscreenControl: false,
        zoomControl: true,
        styles: [
            {
              "featureType": "all",
              "elementType": "labels.text.fill",
              "stylers": [
                { "color": "#7c93a3" },
                { "lightness": "-10" }
              ]
            },
            {
              "featureType": "poi.park",
              "elementType": "geometry.fill",
              "stylers": [
                { "color": "#a9de83" }
              ]
            },
            {
              "featureType": "road.highway",
              "elementType": "geometry.fill",
              "stylers": [
                { "color": "#f3d380" }
              ]
            },
          ]
      }}
    >
       {professionals.map(prof => (
        activeMarker === prof.id && (
          <InfoWindowF
            key={`info-${prof.id}`}
            position={{ lat: prof.lat, lng: prof.lng }}
            onCloseClick={() => setActiveMarker(null)}
          >
            <MapInfoWindow professional={prof} />
          </InfoWindowF>
        )
      ))}
    </GoogleMap>
  );
};

export default ProfessionalMap;