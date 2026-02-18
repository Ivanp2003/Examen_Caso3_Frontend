import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Especialidades from './pages/Especialidades';
import Pacientes from './pages/Pacientes';
import Citas from './pages/Citas';
import ProtectedRoute from './components/ProtectedRoute';
import Notificaciones from './components/Notificaciones';
import { useNotificaciones } from './hooks/useNotificaciones';
import { NotificacionesContext } from './context/NotificacionesContext';

function App() {
  const notificacionesHook = useNotificaciones();

  return (
    <NotificacionesContext.Provider value={notificacionesHook}>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          } />
          <Route path="/especialidades" element={
            <ProtectedRoute>
              <Especialidades />
            </ProtectedRoute>
          } />
          <Route path="/pacientes" element={
            <ProtectedRoute>
              <Pacientes />
            </ProtectedRoute>
          } />
          <Route path="/citas" element={
            <ProtectedRoute>
              <Citas />
            </ProtectedRoute>
          } />
        </Routes>
        <Notificaciones 
          notificaciones={notificacionesHook.notificaciones}
          onRemove={notificacionesHook.eliminarNotificacion}
        />
      </Router>
    </NotificacionesContext.Provider>
  );
}

export default App;
