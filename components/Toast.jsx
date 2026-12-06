// components/Toast.jsx
const IconoCheck = ({ className = 'w-5 h-5' }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
  </svg>
);

const IconoWarning = ({ className = 'w-5 h-5' }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
  </svg>
);

const IconoError = ({ className = 'w-5 h-5' }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
  </svg>
);

export default function Toast({ toast }) {
  if (!toast) return null;

  const estilos = {
    success: {
      bg: 'bg-gradient-to-r from-emerald-500 to-teal-600',
      icono: <IconoCheck className="w-5 h-5" />,
      barra: 'bg-emerald-300',
    },
    warning: {
      bg: 'bg-gradient-to-r from-amber-500 to-orange-600',
      icono: <IconoWarning className="w-5 h-5" />,
      barra: 'bg-amber-300',
    },
    error: {
      bg: 'bg-gradient-to-r from-rose-500 to-red-600',
      icono: <IconoError className="w-5 h-5" />,
      barra: 'bg-rose-300',
    },
  };

  const estilo = estilos[toast.tipo] || estilos.success;

  return (
    <div
      className={`fixed bottom-6 left-1/2 -translate-x-1/2 w-[calc(100%-2rem)] max-w-sm z-50 animate-slide-up`}
      role="alert"
    >
      <div
        className={`relative overflow-hidden rounded-2xl shadow-2xl text-white ${estilo.bg}`}
      >
        {/* Contenido del toast */}
        <div className="flex items-center gap-3 px-4 py-3.5">
          <div className="flex-shrink-0 bg-white/20 rounded-full p-1.5">
            {estilo.icono}
          </div>
          <p className="text-sm font-bold leading-tight flex-1">
            {toast.mensaje}
          </p>
        </div>

        {/* Barra de progreso que indica el tiempo restante */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-black/10">
          <div
            className={`h-full ${estilo.barra} animate-shrink`}
          />
        </div>
      </div>
    </div>
  );
}