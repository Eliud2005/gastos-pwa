// components/SummaryCards.jsx
import { IconoArrowUp, IconoArrowDown } from './Icons';

export default function SummaryCards({ ingresos, gastos }) {
  const total = ingresos + gastos;
  const porcentajeIngresos = total > 0 ? (ingresos / total) * 100 : 0;
  const porcentajeGastos = total > 0 ? (gastos / total) * 100 : 0;

  return (
    <div className="mb-5">
      {/* Tarjetas principales */}
      <div className="grid grid-cols-2 gap-3">
        {/* Ingresos */}
        <div className="relative bg-white rounded-2xl shadow-lg shadow-slate-200/50 p-4 border border-slate-100 overflow-hidden group hover:shadow-xl transition-all duration-300">
          <div className="absolute top-0 right-0 w-20 h-20 bg-emerald-50 rounded-full -mr-8 -mt-8 opacity-60 group-hover:scale-110 transition-transform duration-500" />
          <div className="relative flex items-center gap-3">
            <div className="bg-gradient-to-br from-emerald-400 to-emerald-600 text-white p-2.5 rounded-xl shadow-md shadow-emerald-200">
              <IconoArrowUp className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Ingresos</p>
              <p className="font-extrabold text-emerald-600 text-lg leading-tight truncate">
                ${ingresos.toFixed(2)}
              </p>
            </div>
          </div>
        </div>

        {/* Gastos */}
        <div className="relative bg-white rounded-2xl shadow-lg shadow-slate-200/50 p-4 border border-slate-100 overflow-hidden group hover:shadow-xl transition-all duration-300">
          <div className="absolute top-0 right-0 w-20 h-20 bg-rose-50 rounded-full -mr-8 -mt-8 opacity-60 group-hover:scale-110 transition-transform duration-500" />
          <div className="relative flex items-center gap-3">
            <div className="bg-gradient-to-br from-rose-400 to-rose-600 text-white p-2.5 rounded-xl shadow-md shadow-rose-200">
              <IconoArrowDown className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Gastos</p>
              <p className="font-extrabold text-rose-600 text-lg leading-tight truncate">
                ${gastos.toFixed(2)}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Barra de proporción (solo si hay datos) */}
      {total > 0 && (
        <div className="mt-3 bg-white rounded-xl shadow-sm border border-slate-100 px-3 py-2.5">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">
              Balance del período
            </span>
            <span className="text-[10px] font-bold text-slate-500">
              {ingresos >= gastos ? '▲ Ahorro' : '▼ Déficit'}
            </span>
          </div>
          <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden flex">
            <div
              className="h-full bg-gradient-to-r from-emerald-400 to-emerald-500 transition-all duration-500"
              style={{ width: `${porcentajeIngresos}%` }}
            />
            <div
              className="h-full bg-gradient-to-r from-rose-400 to-rose-500 transition-all duration-500"
              style={{ width: `${porcentajeGastos}%` }}
            />
          </div>
          <div className="flex justify-between mt-1">
            <span className="text-[10px] font-semibold text-emerald-600">
              {porcentajeIngresos.toFixed(0)}%
            </span>
            <span className="text-[10px] font-semibold text-rose-500">
              {porcentajeGastos.toFixed(0)}%
            </span>
          </div>
        </div>
      )}
    </div>
  );
}