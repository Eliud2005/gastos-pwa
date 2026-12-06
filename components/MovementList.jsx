// components/MovementList.jsx
import { IconoWallet, IconoArrowUp, IconoArrowDown, IconoTrash } from './Icons';

// Mapa de emojis por categoría (coincide con MovementForm)
const CATEGORIA_EMOJI = {
  general: '📌',
  comida: '🍔',
  transporte: '🚗',
  compras: '🛍️',
  servicios: '💡',
};

export default function MovementList({ movimientos, onEliminar }) {
  return (
    <div className="bg-white rounded-3xl shadow-lg shadow-slate-200/50 overflow-hidden border border-slate-100">
      {/* Header de la lista */}
      <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <h2 className="font-bold text-slate-800">Movimientos recientes</h2>
        </div>
        <span className="text-xs font-bold text-slate-400 bg-slate-100 px-2.5 py-1 rounded-full">
          {movimientos.length}
        </span>
      </div>

      {movimientos.length === 0 ? (
        /* Estado vacío */
        <div className="p-10 text-center">
          <div className="bg-slate-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3 text-slate-400">
            <IconoWallet className="w-7 h-7" />
          </div>
          <p className="text-slate-500 text-sm font-medium">No hay movimientos registrados</p>
          <p className="text-slate-400 text-xs mt-1">Empieza registrando tu primer gasto o ingreso</p>
        </div>
      ) : (
        <ul className="divide-y divide-slate-100">
          {movimientos
            .slice()
            .reverse()
            .map((m) => (
              <li
                key={m.id}
                className={`flex items-center justify-between px-5 py-4 hover:bg-slate-50 transition group border-l-4 ${
                  m.tipo === 'gasto' ? 'border-l-rose-400' : 'border-l-emerald-400'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0 flex-1">
                  {/* Icono de tipo */}
                  <div
                    className={`w-11 h-11 rounded-2xl flex items-center justify-center flex-shrink-0 ${
                      m.tipo === 'gasto'
                        ? 'bg-rose-100 text-rose-600'
                        : 'bg-emerald-100 text-emerald-600'
                    }`}
                  >
                    {m.tipo === 'gasto' ? (
                      <IconoArrowDown className="w-5 h-5" />
                    ) : (
                      <IconoArrowUp className="w-5 h-5" />
                    )}
                  </div>

                  {/* Concepto y detalles */}
                  <div className="min-w-0 flex-1">
                    <p className="font-bold text-slate-800 text-sm truncate">{m.concepto}</p>
                    <div className="flex items-center gap-1.5 mt-0.5">
                      <span className="text-xs text-slate-400">
                        {new Date(m.fecha).toLocaleDateString('es-MX', {
                          day: 'numeric',
                          month: 'short',
                        })}
                      </span>
                      {m.categoria && (
                        <>
                          <span className="text-slate-300">·</span>
                          <span className="text-xs text-slate-400 capitalize flex items-center gap-0.5">
                            <span>{CATEGORIA_EMOJI[m.categoria] || '📌'}</span>
                            {m.categoria}
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                {/* Monto y botón eliminar */}
                <div className="flex items-center gap-3 flex-shrink-0 ml-2">
                  <span
                    className={`font-extrabold text-sm ${
                      m.tipo === 'gasto' ? 'text-rose-500' : 'text-emerald-500'
                    }`}
                  >
                    {m.tipo === 'gasto' ? '-' : '+'}${m.monto.toFixed(2)}
                  </span>
                  <button
                    onClick={() => onEliminar(m.id)}
                    className="text-slate-300 hover:text-rose-500 transition p-2 rounded-lg hover:bg-rose-50"
                    aria-label="Eliminar movimiento"
                    title="Eliminar"
                  >
                    <IconoTrash className="w-4 h-4" />
                  </button>
                </div>
              </li>
            ))}
        </ul>
      )}
    </div>
  );
}