// hooks/useFinanzas.js
'use client';
import { useState, useEffect } from 'react';
import {
  calcularSaldo,
  calcularPorcentajeConsumido,
  calcularTotales,
  PRESUPUESTO_POR_DEFECTO,
} from '../lib/gastos';

export function useFinanzas() {
  const [movimientos, setMovimientos] = useState([]);
  const [presupuesto, setPresupuesto] = useState(PRESUPUESTO_POR_DEFECTO);
  const [isMounted, setIsMounted] = useState(false);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    const savedMov = localStorage.getItem('gastos_pwa_data');
    const savedPres = localStorage.getItem('gastos_pwa_presupuesto');
    if (savedMov) setMovimientos(JSON.parse(savedMov));
    if (savedPres) setPresupuesto(parseFloat(savedPres));
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (isMounted) {
      localStorage.setItem('gastos_pwa_data', JSON.stringify(movimientos));
      localStorage.setItem('gastos_pwa_presupuesto', presupuesto.toString());
    }
  }, [movimientos, presupuesto, isMounted]);

  const saldo = calcularSaldo(movimientos, presupuesto);
  const porcentaje = calcularPorcentajeConsumido(movimientos, presupuesto);
  const { ingresos, gastos } = calcularTotales(movimientos);

  const mostrarToast = (mensaje, tipo) => {
    setToast({ mensaje, tipo });
    setTimeout(() => setToast(null), 3000);
  };

  // Notificación nativa compatible con escritorio y móvil
  const notificarNativo = async (mensaje) => {
    // Verificar soporte básico
    if (!('Notification' in window) || !('serviceWorker' in navigator)) return;

    try {
      // 1. Asegurar permiso
      if (Notification.permission !== 'granted') {
        const permiso = await Notification.requestPermission();
        if (permiso !== 'granted') return;
      }

      // 2. Obtener el registro del Service Worker
      const registration = await navigator.serviceWorker.getRegistration();
      if (!registration) return;

      // 3. Usar showNotification (funciona en Android y escritorio)
      await registration.showNotification('Alerta de Presupuesto', {
        body: mensaje,
        icon: '/icon-192x192.png',
        badge: '/icon-192x192.png',
        vibrate: [200, 100, 200],
        tag: 'alerta-presupuesto', // Evita notificaciones duplicadas
        requireInteraction: false,
      });
    } catch (error) {
      // Fallback silencioso: si falla el SW, intentar con new Notification
      console.error('Error al mostrar notificación:', error);
      try {
        new Notification('Alerta de Presupuesto', {
          body: mensaje,
          icon: '/icon-192x192.png',
        });
      } catch (e) {
        // Si también falla, no hacemos nada
      }
    }
  };

  const agregarMovimiento = (nuevoMovimiento) => {
    const nuevosMovimientos = [...movimientos, nuevoMovimiento];
    setMovimientos(nuevosMovimientos);

    const nuevoPorcentaje = calcularPorcentajeConsumido(nuevosMovimientos, presupuesto);

    if (nuevoMovimiento.tipo === 'ingreso') {
      mostrarToast('Ingreso registrado correctamente', 'success');
    } else if (nuevoPorcentaje >= 80) {
      mostrarToast('¡Alerta! Has superado el 80% del presupuesto', 'warning');
      notificarNativo('Has superado el 80% del presupuesto establecido.');
    } else {
      mostrarToast('Gasto registrado correctamente', 'success');
    }
  };

  const eliminarMovimiento = (id) => {
    setMovimientos(movimientos.filter((m) => m.id !== id));
    mostrarToast('Movimiento eliminado', 'success');
  };

  const actualizarPresupuesto = (valor) => {
    if (isNaN(valor) || valor <= 0) {
      mostrarToast('Ingresa un presupuesto válido', 'error');
      return false;
    }
    setPresupuesto(valor);
    mostrarToast('Presupuesto actualizado', 'success');
    return true;
  };

  return {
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
  };
}