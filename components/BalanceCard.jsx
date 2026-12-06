// components/BalanceCard.jsx
import { IconoEdit, IconoWallet } from './Icons';

export default function BalanceCard({ saldo, porcentaje, presupuesto, onEditarPresupuesto }) {
  const barraColor =
    porcentaje >= 80
      ? 'bg-gradient-to-r from-rose-500 to-red-600'
      : porcentaje >= 50
      ? 'bg-gradient-to-r from-amber-400 to-orange-500'
      : 'bg-gradient-to-r from-emerald-400 to-teal-500';

  return (
    <div className="bg-white rounded-3xl shadow-2xl shadow-slate-200/60 p-6 mb-4 border border-slate-100">
      {/* Fila superior: título + botón editar visible */}
      <div className="flex items-center justify-between mb-1">
        <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Saldo disponible</p>
        <button
          onClick={onEditarPresupuesto}
          className="flex items-center gap-1.5 text-xs font-bold text-indigo-600 bg-indigo-50 hover:bg-indigo-100 px-3 py-1.5 rounded-full transition-colors"
        >
          <IconoEdit className="w-3.5 h-3.5" />
          Editar presupuesto
        </button>
      </div>

      {/* Saldo grande */}
      <p className={`text-5xl font-black tracking-tighter mt-2 ${saldo < 0 ? 'text-rose-500' : 'text-slate-900'}`}>
        ${saldo.toFixed(2)}
      </p>

      {/* Barra de progreso con etiqueta flotante */}
      <div className="mt-5">
        <div className="flex justify-between items-center mb-2">
          <span className="text-xs font-semibold text-slate-500">Presupuesto consumido</span>
          <span className={`text-xs font-bold ${porcentaje >= 80 ? 'text-rose-500' : porcentaje >= 50 ? 'text-amber-500' : 'text-emerald-500'}`}>
            {porcentaje.toFixed(1)}%
          </span>
        </div>
        <div className="w-full bg-slate-100 rounded-full h-4 overflow-hidden relative">
          <div
            className={`h-4 rounded-full transition-all duration-700 ease-out ${barraColor}`}
            style={{ width: `${Math.min(porcentaje, 100)}%` }}
          >
            <div className="absolute inset-0 bg-white/20 animate-pulse rounded-full" />
          </div>
        </div>
      </div>

      {/* Presupuesto actual con botón de edición secundario */}
      <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between">
        <div>
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Presupuesto actual</p>
          <p className="text-lg font-extrabold text-slate-700">${presupuesto.toFixed(2)}</p>
        </div>
        <button
          onClick={onEditarPresupuesto}
          className="text-xs font-bold text-slate-500 hover:text-indigo-600 underline underline-offset-2 transition-colors"
        >
          Cambiar límite
        </button>
      </div>

      {/* Aviso si está por agotarse */}
      {porcentaje >= 80 && (
        <div className="mt-4 bg-rose-50 border border-rose-200 rounded-2xl p-3 flex items-start gap-2">
          <div className="bg-rose-500 text-white rounded-full p-1 flex-shrink-0 mt-0.5">
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 9v2m0 4h.01" />
            </svg>
          </div>
          <div>
            <p className="text-xs font-bold text-rose-700">Estás cerca del límite</p>
            <p className="text-[11px] text-rose-600 mt-0.5">
              Has consumido el {porcentaje.toFixed(0)}% de tu presupuesto. Considera ajustar tus gastos o editar el límite.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}