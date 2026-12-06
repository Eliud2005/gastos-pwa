// app/page.js
'use client';
import { useState } from 'react';
// 👇 Cambiamos @/ por rutas relativas
import { useFinanzas } from '../hooks/useFinanzas';
import Header from '../components/Header';
import BalanceCard from '../components/BalanceCard';
import SummaryCards from '../components/SummaryCards';
import MovementForm from '../components/MovementForm';
import MovementList from '../components/MovementList';
import Toast from '../components/Toast';
import BudgetModal from '../components/BudgetModal';

export default function Home() {
  const {
    movimientos,
    presupuesto,
    saldo,
    porcentaje,
    ingresos,
    gastos,
    isMounted,
    toast,
    agregarMovimiento,
    eliminarMovimiento,
    actualizarPresupuesto,
    mostrarToast,
  } = useFinanzas();

  const [editandoPresupuesto, setEditandoPresupuesto] = useState(false);

  const handleAgregar = (movimiento) => {
    if (!movimiento) {
      mostrarToast('Completa concepto y monto válido', 'error');
      return;
    }
    agregarMovimiento(movimiento);
  };

  if (!isMounted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin" />
          <p className="text-slate-400 text-sm">Cargando...</p>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-100 to-slate-50 pb-24">
      <Header />
      <div className="max-w-md mx-auto px-4 -mt-12 relative z-10">
        <BalanceCard
          saldo={saldo}
          porcentaje={porcentaje}
          presupuesto={presupuesto}
          onEditarPresupuesto={() => setEditandoPresupuesto(true)}
        />
        <SummaryCards ingresos={ingresos} gastos={gastos} />
        <MovementForm onAgregar={handleAgregar} />
        <MovementList movimientos={movimientos} onEliminar={eliminarMovimiento} />
      </div>

      {editandoPresupuesto && (
        <BudgetModal
          presupuestoActual={presupuesto}
          onGuardar={actualizarPresupuesto}
          onCerrar={() => setEditandoPresupuesto(false)}
        />
      )}

      <Toast toast={toast} />
    </main>
  );
}