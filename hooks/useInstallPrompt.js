// hooks/useInstallPrompt.js
'use client';
import { useState, useEffect, useRef } from 'react';

export function useInstallPrompt() {
  const [promptEvent, setPromptEvent] = useState(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const promptRef = useRef(null);

  useEffect(() => {
    // Si ya está instalada (modo standalone), no mostrar botón
    if (window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone) {
      setIsInstalled(true);
      return;
    }

    const handleBeforeInstall = (e) => {
      e.preventDefault(); // Evita el mini-infobar del navegador
      promptRef.current = e;
      setPromptEvent(e);
    };

    const handleAppInstalled = () => {
      setIsInstalled(true);
      setPromptEvent(null);
      promptRef.current = null;
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstall);
    window.addEventListener('appinstalled', handleAppInstalled);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  const promptInstall = async () => {
    if (!promptRef.current) return false;

    promptRef.current.prompt();
    const { outcome } = await promptRef.current.userChoice;

    if (outcome === 'accepted') {
      setIsInstalled(true);
    }
    // El evento solo se puede usar una vez
    setPromptEvent(null);
    promptRef.current = null;
    return outcome === 'accepted';
  };

  return { canInstall: !!promptEvent, isInstalled, promptInstall };
}