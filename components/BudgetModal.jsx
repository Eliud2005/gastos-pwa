// components/BudgetModal.jsx
'use client';
import { useState } from 'react';

const IconoWallet = ({ className = 'w-6 h-6' }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
  </svg>
);

const IconoClose = ({ className = 'w-5 h-5' }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
  </svg>
);

export default function BudgetModal({ presupuestoActual, onGuardar, onCerrar }) {
  const [nuevo, setNuevo] = useState(presupuestoActual.toString());
  const [error, setError] = useState('');

  const valorNumerico = parseFloat(nuevo);
  const esValido = !isNaN(valorNumerico) && valorNumerico > 0;

  // Diferencia respecto al presupuesto actual
  const diferencia = esValido ? valorNumerico - presupuestoActual : 0;

  const handleGuardar = () => {
    if (!esValido) {
      setError('Ingresa un monto mayor a 0');
      return;
    }
    const exito = onGuardar(valorNumerico);
    if (exito) onCerrar();
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleGuardar();
    if (e.key === 'Escape') onCerrar();
  };

  return (
    <div
      className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 px-4 animate-fade-in"
      onClick={onCerrar}
    >
      <div
        className="bg-white rounded-3xl w-full max-w-sm shadow-2xl overflow-hidden animate-scale-in"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleKeyDown}
      >
        {/* Header del modal con gradiente */}
        <div className="relative bg-gradient-to-br from-indigo-500 via-purple-500 to-violet-600 px-6 pt-6 pb-8 text-white">
          <button
            onClick={onCerrar}
            className="absolute top-4 right-4 text-white/70 hover:text-white transition p-1 rounded-lg hover:bg-white/10"
            aria-label="Cerrar"
          >
            <IconoClose className="w-5 h-5" />
          </button>
          <div className="bg-white/20 w-12 h-12 rounded-2xl flex items-center justify-center mb-3 backdrop-blur-sm">
            <IconoWallet className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-extrabold tracking-tight">Configurar presupuesto</h3>
          <p className="text-xs text-white/70 mt-1">
            Define cuánto tienes disponible para gastar este mes
          </p>
        </div>

        {/* Cuerpo del modal */}
        <div className="px-6 py-5">
          {/* Presupuesto actual como referencia */}
          <div className="flex items-center justify-between bg-slate-50 rounded-xl px-4 py-3 mb-4 border border-slate-100">
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">
                Presupuesto actual
              </p>
              <p className="text-base font-bold text-slate-600">
                ${presupuestoActual.toFixed(2)}
              </p>
            </div>
            <div className="text-right">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">
                Nuevo
              </p>
              <p className={`text-base font-extrabold ${esValido ? 'text-indigo-600' : 'text-slate-300'}`}>
                ${esValido ? valorNumerico.toFixed(2) : '0.00'}
              </p>
            </div>
          </div>

          {/* Input del nuevo presupuesto */}
          <label className="text-xs font-bold text-slate-500 uppercase tracking-wide mb-1.5 block">
            Nuevo límite mensual
          </label>
          <div className="relative mb-2">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-lg">$</span>
            <input
              type="number"
              step="0.01"
              value={nuevo}
              onChange={(e) => {
                setNuevo(e.target.value);
                setError('');
              }}
              className={`w-full px-4 py-3.5 pl-9 bg-slate-50 border rounded-xl text-lg text-slate-900 font-bold focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition [color-scheme:light] ${
                error ? 'border-rose-300 bg-rose-50' : 'border-slate-200'
              }`}
              placeholder="2000.00"
              autoFocus
            />
          </div>

          {/* Diferencia respecto al actual */}
          {esValido && diferencia !== 0 && (
            <p className={`text-xs font-semibold mb-3 ${diferencia > 0 ? 'text-emerald-600' : 'text-rose-500'}`}>
              {diferencia > 0 ? '▲ Aumentas' : '▼ Reduces'} ${Math.abs(diferencia).toFixed(2)} respecto al actual
            </p>
          )}

          {/* Mensaje de error */}
          {error && (
            <p className="text-xs font-semibold text-rose-500 mb-3 flex items-center gap-1">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {error}
            </p>
          )}

          {/* Botones */}
          <div className="flex gap-3 mt-5">
            <button
              onClick={onCerrar}
              className="flex-1 py-3 rounded-xl bg-slate-100 text-slate-600 font-bold text-sm hover:bg-slate-200 transition active:scale-[0.98]"
            >
              Cancelar
            </button>
            <button
              onClick={handleGuardar}
              disabled={!esValido}
              className={`flex-1 py-3 rounded-xl font-bold text-sm transition active:scale-[0.98] ${
                esValido
                  ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white hover:from-indigo-600 hover:to-purple-700 shadow-lg shadow-indigo-200'
                  : 'bg-slate-200 text-slate-400 cursor-not-allowed'
              }`}
            >
              Guardar cambios
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}