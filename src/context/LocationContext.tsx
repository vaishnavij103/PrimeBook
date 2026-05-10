
"use client";

import React, { createContext, useContext, useEffect, useState } from 'react';

type City = 'Pune' | 'Mumbai' | 'Coimbatore' | 'Bangalore';

interface LocationContextType {
  selectedCity: City;
  setSelectedCity: (city: City) => void;
  cities: City[];
}

const LocationContext = createContext<LocationContextType | undefined>(undefined);

export const CITIES: City[] = ['Pune', 'Mumbai', 'Coimbatore', 'Bangalore'];

export function LocationProvider({ children }: { children: React.ReactNode }) {
  const [selectedCity, setSelectedCity] = useState<City>('Pune');

  useEffect(() => {
    const savedCity = localStorage.getItem('primebook_city') as City | null;
    if (savedCity && CITIES.includes(savedCity)) {
      setSelectedCity(savedCity);
    }
  }, []);

  const handleSetCity = (city: City) => {
    setSelectedCity(city);
    localStorage.setItem('primebook_city', city);
  };

  return (
    <LocationContext.Provider value={{ selectedCity, setSelectedCity: handleSetCity, cities: CITIES }}>
      {children}
    </LocationContext.Provider>
  );
}

export function useLocation() {
  const context = useContext(LocationContext);
  if (context === undefined) {
    throw new Error('useLocation must be used within a LocationProvider');
  }
  return context;
}
