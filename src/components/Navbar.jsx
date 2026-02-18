import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { authService } from '../services/authService';

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const usuario = authService.getUsuario();

  const handleLogout = () => {
    authService.logout();
    navigate('/login');
  };

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <nav style={styles.navbar}>
      <div style={styles.contenedor}>
        <div style={styles.logo}>
          <h3 style={styles.logoTexto}>Citas Médicas</h3>
        </div>
        
        <div style={styles.enlaces}>
          <Link 
            to="/dashboard" 
            style={{
              ...styles.enlace,
              ...(isActive('/dashboard') ? styles.enlaceActivo : {})
            }}
          >
            Dashboard
          </Link>
          <Link 
            to="/especialidades" 
            style={{
              ...styles.enlace,
              ...(isActive('/especialidades') ? styles.enlaceActivo : {})
            }}
          >
            Especialidades
          </Link>
          <Link 
            to="/pacientes" 
            style={{
              ...styles.enlace,
              ...(isActive('/pacientes') ? styles.enlaceActivo : {})
            }}
          >
            Pacientes
          </Link>
          <Link 
            to="/citas" 
            style={{
              ...styles.enlace,
              ...(isActive('/citas') ? styles.enlaceActivo : {})
            }}
          >
            Citas
          </Link>
        </div>

        <div style={styles.usuario}>
          <span style={styles.usuarioTexto}>
            Bienvenido, {usuario.nombre} {usuario.apellido}
          </span>
          <button 
            onClick={handleLogout}
            style={styles.botonLogout}
          >
            Cerrar Sesión
          </button>
        </div>
      </div>
    </nav>
  );
};

const styles = {
  navbar: {
    backgroundColor: '#2563eb',
    color: 'white',
    padding: '0',
    boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)'
  },
  contenedor: {
    maxWidth: '1200px',
    margin: '0 auto',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '0 20px',
    height: '60px'
  },
  logo: {
    display: 'flex',
    alignItems: 'center'
  },
  logoTexto: {
    color: 'white',
    margin: 0,
    fontSize: '20px'
  },
  enlaces: {
    display: 'flex',
    gap: '30px',
    alignItems: 'center'
  },
  enlace: {
    color: 'white',
    textDecoration: 'none',
    padding: '8px 16px',
    borderRadius: '5px',
    transition: 'background-color 0.3s',
    fontSize: '16px'
  },
  enlaceActivo: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)'
  },
  usuario: {
    display: 'flex',
    alignItems: 'center',
    gap: '15px'
  },
  usuarioTexto: {
    fontSize: '14px',
    color: 'white'
  },
  botonLogout: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    color: 'white',
    border: '1px solid rgba(255, 255, 255, 0.3)',
    padding: '6px 12px',
    borderRadius: '5px',
    cursor: 'pointer',
    fontSize: '14px',
    transition: 'background-color 0.3s'
  }
};

export default Navbar;
