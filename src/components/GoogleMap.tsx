'use client';

import { useEffect, useRef } from 'react';
import { Loader } from '@googlemaps/js-api-loader';

interface GoogleMapProps {
  apiKey: string;
  lat?: number;
  lng?: number;
  zoom?: number;
  title?: string;
}

export default function GoogleMap({ 
  apiKey, 
  lat = 40.7128, 
  lng = -74.0060, 
  zoom = 15,
  title = 'ClearLine Plumbing'
}: GoogleMapProps) {
  const mapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const loader = new Loader({
      apiKey: apiKey,
      version: 'weekly',
    });

    loader.load().then(() => {
      if (mapRef.current) {
        // @ts-ignore - Google Maps types
        const map = new window.google.maps.Map(mapRef.current, {
          center: { lat, lng },
          zoom: zoom,
        });

        // @ts-ignore - Google Maps types
        new window.google.maps.Marker({
          position: { lat, lng },
          map,
          title: title,
        });
      }
    }).catch((error) => {
      console.error('Error loading Google Maps:', error);
    });
  }, [apiKey, lat, lng, zoom, title]);

  return (
    <div className="w-full h-64 rounded-lg overflow-hidden shadow-lg">
      <div ref={mapRef} className="w-full h-full" />
    </div>
  );
} 