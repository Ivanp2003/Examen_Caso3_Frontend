export const authService = {
  // Iniciar sesión
  login: async (email, password) => {
    try {
      // Crear objeto de datos limpio
      const loginData = {
        email: email.trim(),
        password: password
      };
      
      // Conexión directa al backend
      const response = await fetch('http://localhost:8080/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(loginData)
      });
      
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.message || `Error HTTP ${response.status}`);
      }
      
      // Guardar datos del usuario si el login fue exitoso
      if (data.token) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('nombre', data.nombre);
        localStorage.setItem('apellido', data.apellido);
        localStorage.setItem('email', data.email);
      }
      
      return data;
    } catch (error) {
      // Manejar errores específicos del backend
      if (error.message.includes('401') || error.message.includes('Unauthorized')) {
        throw { mensaje: 'Usuario o contraseña incorrectos.' };
      } else if (error.message) {
        throw { mensaje: error.message };
      } else {
        throw { mensaje: 'Error al iniciar sesión' };
      }
    }
  },

  // Cerrar sesión
  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('nombre');
    localStorage.removeItem('apellido');
    localStorage.removeItem('email');
  },

  // Verificar si está autenticado
  isAuthenticated: () => {
    return !!localStorage.getItem('token');
  },

  // Obtener datos del usuario
  getUsuario: () => {
    return {
      token: localStorage.getItem('token'),
      nombre: localStorage.getItem('nombre'),
      apellido: localStorage.getItem('apellido'),
      email: localStorage.getItem('email'),
    };
  },
};
