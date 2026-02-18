import { useState } from 'react';

export const useNotificaciones = () => {
  const [notificaciones, setNotificaciones] = useState([]);

  const agregarNotificacion = (mensaje, tipo = 'info') => {
    const id = Date.now() + Math.random();
    const nuevaNotificacion = {
      id,
      mensaje,
      tipo // 'success', 'error', 'warning', 'info'
    };
    
    setNotificaciones(prev => [...prev, nuevaNotificacion]);
  };

  const eliminarNotificacion = (id) => {
    setNotificaciones(prev => prev.filter(n => n.id !== id));
  };

  const limpiarNotificaciones = () => {
    setNotificaciones([]);
  };

  // Métodos de conveniencia
  const mostrarExito = (mensaje) => agregarNotificacion(mensaje, 'success');
  const mostrarError = (mensaje) => agregarNotificacion(mensaje, 'error');
  const mostrarAdvertencia = (mensaje) => agregarNotificacion(mensaje, 'warning');
  const mostrarInfo = (mensaje) => agregarNotificacion(mensaje, 'info');

  return {
    notificaciones,
    agregarNotificacion,
    eliminarNotificacion,
    limpiarNotificaciones,
    mostrarExito,
    mostrarError,
    mostrarAdvertencia,
    mostrarInfo
  };
};
