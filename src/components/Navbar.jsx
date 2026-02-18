import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { authService } from '../services/authService';

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const usuario = authService.getUsuario();
  const [menuAbierto, setMenuAbierto] = useState(false);

  const toggleMenu = () => {
    setMenuAbierto(!menuAbierto);
  };

  const handleLinkClick = () => {
    setMenuAbierto(false);
  };

  const handleLogout = () => {
    authService.logout();
    navigate('/login');
  };

  const isActive = (path) => {
    return location.pathname === path;
  };

  const getResponsiveStyles = () => {
    if (typeof window !== 'undefined' && window.innerWidth <= 768) {
      return {
        contenedor: {
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '0 15px',
          height: '60px',
          flexWrap: 'wrap',
          position: 'relative'
        },
        menuToggle: {
          display: 'flex',
          flexDirection: 'column',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          padding: '5px',
          gap: '4px'
        },
        enlaces: {
          display: menuAbierto ? 'flex' : 'none',
          position: 'absolute',
          top: '60px',
          left: 0,
          right: 0,
          backgroundColor: '#2563eb',
          flexDirection: 'column',
          gap: 0,
          padding: '20px',
          width: '100%',
          boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
          zIndex: 1000
        },
        enlace: {
          color: 'white',
          textDecoration: 'none',
          padding: '15px',
          borderRadius: '5px',
          transition: 'background-color 0.3s',
          fontSize: '16px',
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
        },
        usuario: {
          display: menuAbierto ? 'flex' : 'none',
          position: 'absolute',
          top: menuAbierto ? 'auto' : '60px',
          left: 0,
          right: 0,
          backgroundColor: '#2563eb',
          flexDirection: 'column',
          gap: '15px',
          padding: '20px',
          width: '100%',
          boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
          zIndex: 999,
          alignItems: 'center'
        },
        usuarioTexto: {
          fontSize: '14px',
          color: 'white',
          textAlign: 'center'
        },
        botonLogout: {
          backgroundColor: 'rgba(255, 255, 255, 0.2)',
          color: 'white',
          border: '1px solid rgba(255, 255, 255, 0.3)',
          padding: '10px',
          borderRadius: '5px',
          cursor: 'pointer',
          fontSize: '14px',
          transition: 'background-color 0.3s',
          width: '100%'
        }
      };
    }
    return {};
  };

  const responsiveStyles = getResponsiveStyles();

  const styles = {
    navbar: {
      backgroundColor: '#2563eb',
      color: 'white',
      padding: '0',
      boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
      position: 'relative'
    },
    contenedor: responsiveStyles.contenedor || {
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
    enlaces: responsiveStyles.enlaces || {
      display: 'flex',
      gap: '30px',
      alignItems: 'center'
    },
    enlace: responsiveStyles.enlace || {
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
    usuario: responsiveStyles.usuario || {
      display: 'flex',
      alignItems: 'center',
      gap: '15px'
    },
    usuarioTexto: responsiveStyles.usuarioTexto || {
      fontSize: '14px',
      color: 'white'
    },
    botonLogout: responsiveStyles.botonLogout || {
      backgroundColor: 'rgba(255, 255, 255, 0.2)',
      color: 'white',
      border: '1px solid rgba(255, 255, 255, 0.3)',
      padding: '6px 12px',
      borderRadius: '5px',
      cursor: 'pointer',
      fontSize: '14px',
      transition: 'background-color 0.3s'
    },
    menuToggle: responsiveStyles.menuToggle || {
      display: 'none',
      flexDirection: 'column',
      background: 'none',
      border: 'none',
      cursor: 'pointer',
      padding: '5px',
      gap: '4px'
    },
    menuIcon: {
      width: '25px',
      height: '3px',
      backgroundColor: 'white',
      transition: 'all 0.3s ease',
      transformOrigin: 'center'
    }
  };

  return (
    <nav style={styles.navbar}>
      <div style={styles.contenedor}>
        <div style={styles.logo}>
          <h3 style={styles.logoTexto}>Citas Médicas</h3>
        </div>
        
        <button 
          style={styles.menuToggle}
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          <span style={styles.menuIcon}></span>
          <span style={styles.menuIcon}></span>
          <span style={styles.menuIcon}></span>
        </button>
        
        <div style={styles.enlaces}>
          <Link 
            to="/dashboard" 
            style={{
              ...styles.enlace,
              ...(isActive('/dashboard') ? styles.enlaceActivo : {})
            }}
            onClick={handleLinkClick}
          >
            Dashboard
          </Link>
          <Link 
            to="/especialidades" 
            style={{
              ...styles.enlace,
              ...(isActive('/especialidades') ? styles.enlaceActivo : {})
            }}
            onClick={handleLinkClick}
          >
            Especialidades
          </Link>
          <Link 
            to="/pacientes" 
            style={{
              ...styles.enlace,
              ...(isActive('/pacientes') ? styles.enlaceActivo : {})
            }}
            onClick={handleLinkClick}
          >
            Pacientes
          </Link>
          <Link 
            to="/citas" 
            style={{
              ...styles.enlace,
              ...(isActive('/citas') ? styles.enlaceActivo : {})
            }}
            onClick={handleLinkClick}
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

export default Navbar;
