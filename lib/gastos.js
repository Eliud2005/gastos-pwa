// lib/gastos.js
export const PRESUPUESTO_POR_DEFECTO = 2000.00;

export function calcularTotales(movimientos) {
  const ingresos = movimientos
    .filter((m) => m.tipo === 'ingreso')
    .reduce((acc, m) => acc + m.monto, 0);

  const gastos = movimientos
    .filter((m) => m.tipo === 'gasto')
    .reduce((acc, m) => acc + m.monto, 0);

  return { ingresos, gastos };
}

export function calcularSaldo(movimientos, presupuesto) {
  const { ingresos, gastos } = calcularTotales(movimientos);
  return presupuesto + ingresos - gastos;
}

export function calcularPorcentajeConsumido(movimientos, presupuesto) {
  if (!presupuesto || presupuesto <= 0) return 0;
  const { gastos } = calcularTotales(movimientos);
  return (gastos / presupuesto) * 100;
}