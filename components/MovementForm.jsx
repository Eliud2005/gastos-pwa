// components/MovementForm.jsx
'use client';
import { useState } from 'react';

const inputClass =
  'w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl text-base text-slate-900 placeholder:text-slate-400 font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition [color-scheme:light]';

const CATEGORIAS = [
  { value: 'general', label: 'General', emoji: '📌' },
  { value: 'comida', label: 'Comida', emoji: '🍔' },
  { value: 'transporte', label: 'Transporte', emoji: '🚗' },
  { value: 'compras', label: 'Compras', emoji: '🛍️' },
  { value: 'servicios', label: 'Servicios', emoji: '💡' },
];

export default function MovementForm({ onAgregar }) {
  const [concepto, setConcepto] = useState('');
  const [monto, setMonto] = useState('');
  const [categoria, setCategoria] = useState('general');
  const [tipo, setTipo] = useState('gasto');

  const valorNumerico = parseFloat(monto);
  const esValido = concepto.trim() && !isNaN(valorNumerico) && valorNumerico > 0;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!esValido) {
      onAgregar(null); // señal para error
      return;
    }

    onAgregar({
      id: Date.now(),
      concepto: concepto.trim(),
      monto: valorNumerico,
      tipo,
      categoria,
      fecha: new Date().toISOString(),
    });

    setConcepto('');
    setMonto('');
    setCategoria('general');
  };

  return (
    <div className="bg-white rounded-3xl shadow-lg shadow-slate-200/50 p-6 mb-5 border border-slate-100">
      {/* Toggle Gasto / Ingreso */}
      <div className="flex bg-slate-100 rounded-2xl p-1.5 mb-5 relative">
        <div
          className={`absolute top-1.5 bottom-1.5 w-[calc(50%-6px)] rounded-xl transition-all duration-300 ease-out ${
            tipo === 'gasto'
              ? 'left-1.5 bg-white shadow-md'
              : 'left-[calc(50%+3px)] bg-white shadow-md'
          }`}
        />
        <button
          type="button"
          onClick={() => setTipo('gasto')}
          className={`relative flex-1 py-2.5 text-sm font-bold rounded-xl transition-colors duration-300 flex items-center justify-center gap-1.5 ${
            tipo === 'gasto' ? 'text-rose-600' : 'text-slate-500 hover:text-slate-700'
          }`}
        >
          <span className={`w-1.5 h-1.5 rounded-full ${tipo === 'gasto' ? 'bg-rose-500' : 'bg-transparent'}`} />
          Gasto
        </button>
        <button
          type="button"
          onClick={() => setTipo('ingreso')}
          className={`relative flex-1 py-2.5 text-sm font-bold rounded-xl transition-colors duration-300 flex items-center justify-center gap-1.5 ${
            tipo === 'ingreso' ? 'text-emerald-600' : 'text-slate-500 hover:text-slate-700'
          }`}
        >
          <span className={`w-1.5 h-1.5 rounded-full ${tipo === 'ingreso' ? 'bg-emerald-500' : 'bg-transparent'}`} />
          Ingreso
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-3">
        {/* Concepto */}
        <div>
          <label className="text-xs font-bold text-slate-500 uppercase tracking-wide mb-1.5 block">
            Concepto
          </label>
          <input
            type="text"
            placeholder="Ej. Comida, Transporte"
            value={concepto}
            onChange={(e) => setConcepto(e.target.value)}
            className={inputClass}
          />
        </div>

        {/* Monto y Categoría */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wide mb-1.5 block">
              Monto
            </label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">$</span>
              <input
                type="number"
                step="0.01"
                placeholder="0.00"
                value={monto}
                onChange={(e) => setMonto(e.target.value)}
                className={`${inputClass} pl-8`}
              />
            </div>
          </div>
          <div>
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wide mb-1.5 block">
              Categoría
            </label>
            <select
              value={categoria}
              onChange={(e) => setCategoria(e.target.value)}
              className={`${inputClass} cursor-pointer`}
            >
              {CATEGORIAS.map((c) => (
                <option key={c.value} value={c.value}>
                  {c.emoji} {c.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Botón de envío con estado deshabilitado */}
        <button
          type="submit"
          disabled={!esValido}
          className={`w-full py-4 rounded-2xl text-white font-bold text-sm shadow-lg transition-all active:scale-[0.98] ${
            !esValido
              ? 'bg-slate-200 text-slate-400 cursor-not-allowed shadow-none'
              : tipo === 'gasto'
              ? 'bg-gradient-to-r from-rose-500 to-red-600 hover:from-rose-600 hover:to-red-700 shadow-rose-200'
              : 'bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 shadow-emerald-200'
          }`}
        >
          {esValido
            ? `Registrar ${tipo === 'gasto' ? 'Gasto' : 'Ingreso'}`
            : 'Completa los campos'}
        </button>
      </form>
    </div>
  );
}