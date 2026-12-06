// components/InstallButton.jsx
'use client';
import { useInstallPrompt } from '../hooks/useInstallPrompt';

const IconoDownload = ({ className = 'w-4 h-4' }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
  </svg>
);

export default function InstallButton() {
  const { canInstall, isInstalled, promptInstall } = useInstallPrompt();

  // No mostrar si ya está instalada o si el navegador no lo permite
  if (isInstalled || !canInstall) return null;

  return (
    <button
      onClick={promptInstall}
      className="group relative flex items-center gap-1.5 bg-white/15 hover:bg-white/25 text-white px-3 py-1.5 rounded-full text-xs font-bold transition-all duration-200 backdrop-blur-sm border border-white/20 hover:border-white/30 active:scale-95 animate-fade-in"
      title="Instalar aplicación en tu dispositivo"
    >
      <IconoDownload className="w-3.5 h-3.5 transition-transform group-hover:-translate-y-0.5" />
      <span>Instalar</span>

      {/* Puntito indicador de "disponible" */}
      <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-emerald-400 rounded-full border-2 border-indigo-600 animate-pulse" />
    </button>
  );
}