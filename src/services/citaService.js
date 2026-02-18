export const citaService = {
  // Obtener todas las citas
  obtenerTodas: async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:8080/api/citas', {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || `Error HTTP ${response.status}`);
      }
      return data;
    } catch (error) {
      throw { mensaje: error.message || 'Error al obtener citas' };
    }
  },

  // Obtener cita por ID
  obtenerPorId: async (id) => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://localhost:8080/api/citas/${id}`, {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || `Error HTTP ${response.status}`);
      }
      return data;
    } catch (error) {
      throw { mensaje: error.message || 'Error al obtener cita' };
    }
  },

  // Crear cita
  crear: async (cita) => {
    try {
      const token = localStorage.getItem('token');
      
      // Estructura según la documentación del backend
      const citaBackend = {
        codigo: parseInt(cita.codigo) || 0,
        descripcion: cita.descripcion?.trim() || '',
        pacienteId: parseInt(cita.pacienteId) || 0,
        especialidadId: parseInt(cita.especialidadId) || 0
      };
      
      console.log('Datos de la cita a enviar:', citaBackend);
      
      // Crear JSON manualmente para asegurar formato correcto
      const jsonBody = JSON.stringify(citaBackend);
      console.log('JSON manual:', jsonBody);
      
      const response = await fetch('http://localhost:8080/api/citas', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: jsonBody
      });
      
      const data = await response.json();
      console.log('Respuesta del servidor:', data);
      
      if (!response.ok) {
        throw new Error(data.message || `Error HTTP ${response.status}`);
      }
      return data;
    } catch (error) {
      console.error('Error completo en crear cita:', error);
      throw { mensaje: error.message || 'Error al crear cita' };
    }
  },

  // Actualizar cita
  actualizar: async (id, cita) => {
    try {
      const token = localStorage.getItem('token');
      
      // Estructura según la documentación del backend
      const citaBackend = {
        codigo: parseInt(cita.codigo) || 0,
        descripcion: cita.descripcion?.trim() || '',
        pacienteId: parseInt(cita.pacienteId) || 0,
        especialidadId: parseInt(cita.especialidadId) || 0
      };
      
      const response = await fetch(`http://localhost:8080/api/citas/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(citaBackend)
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || `Error HTTP ${response.status}`);
      }
      return data;
    } catch (error) {
      throw { mensaje: error.message || 'Error al actualizar cita' };
    }
  },

  // Eliminar cita
  eliminar: async (id) => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://localhost:8080/api/citas/${id}`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || `Error HTTP ${response.status}`);
      }
      return data;
    } catch (error) {
      throw { mensaje: error.message || 'Error al eliminar cita' };
    }
  },
};
