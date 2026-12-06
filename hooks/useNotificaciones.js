// hooks/useNotificaciones.js
'use client';
import { useState, useEffect } from 'react';

export function useNotificaciones() {
  const [permiso, setPermiso] = useState('default'); // 'default' | 'granted' | 'denied'
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined' && 'Notification' in window) {
      setPermiso(Notification.permission);
    }
    setIsMounted(true);
  }, []);

  const solicitarPermiso = async () => {
    if (!('Notification' in window)) return false;
    const resultado = await Notification.requestPermission();
    setPermiso(resultado);
    if (resultado === 'granted') {
      new Notification('¡Notificaciones activadas!', {
        body: 'Te avisaremos cuando superes el 80% de tu presupuesto.',
        icon: '/icon-192x192.png',
      });
    }
    return resultado === 'granted';
  };

  return {
    permiso,
    soportado: typeof window !== 'undefined' && 'Notification' in window,
    solicitarPermiso,
    isMounted,
  };
}