// components/NotificationButton.jsx
'use client';
import { useNotificaciones } from '../hooks/useNotificaciones';

const IconoBell = ({ className = 'w-4 h-4' }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
  </svg>
);

const IconoBellOff = ({ className = 'w-4 h-4' }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.73 21a2 2 0 01-3.46 0M18.63 13A17.89 17.89 0 0118 8M6.26 6.26A5.86 5.86 0 006 8c0 7-3 9-3 9h14M18 8a6 6 0 00-9.33-5M3 3l18 18" />
  </svg>
);

const IconoCheck = ({ className = 'w-3 h-3' }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
  </svg>
);

export default function NotificationButton({ onActivar }) {
  const { permiso, soportado, solicitarPermiso, isMounted } = useNotificaciones();

  if (!isMounted || !soportado) return null;

  const handleClick = async () => {
    const exito = await solicitarPermiso();
    if (exito && onActivar) onActivar();
  };

  // ✅ Estado: activadas
  if (permiso === 'granted') {
    return (
      <div
        className="flex items-center gap-1.5 text-xs font-bold text-emerald-700 bg-emerald-100 px-3 py-1.5 rounded-full border border-emerald-200"
        title="Las notificaciones están activadas"
      >
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
        </span>
        Alertas activas
      </div>
    );
  }

  // 🚫 Estado: bloqueadas
  if (permiso === 'denied') {
    return (
      <div
        className="flex items-center gap-1.5 text-xs font-bold text-slate-500 bg-slate-100 px-3 py-1.5 rounded-full border border-slate-200 cursor-help"
        title="Habilita las notificaciones desde la configuración de tu navegador"
      >
        <IconoBellOff className="w-3.5 h-3.5" />
        Alertas bloqueadas
      </div>
    );
  }

  // 🔔 Estado: pendiente (default)
  return (
    <button
      onClick={handleClick}
      className="group flex items-center gap-1.5 text-xs font-bold text-amber-700 bg-amber-100 hover:bg-amber-200 px-3 py-1.5 rounded-full border border-amber-200 transition-all active:scale-95"
      title="Activar notificaciones de presupuesto"
    >
      <IconoBell className="w-3.5 h-3.5 transition-transform group-hover:rotate-12" />
      Activar alertas
    </button>
  );
}