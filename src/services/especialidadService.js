export const especialidadService = {
  // Obtener todas las especialidades
  obtenerTodas: async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:8080/api/especialidades', {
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
      throw { mensaje: error.message || 'Error al obtener especialidades' };
    }
  },

  // Obtener especialidad por ID
  obtenerPorId: async (id) => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://localhost:8080/api/especialidades/${id}`, {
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
      throw { mensaje: error.message || 'Error al obtener especialidad' };
    }
  },

  // Crear especialidad
  crear: async (especialidad) => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:8080/api/especialidades', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(especialidad)
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || `Error HTTP ${response.status}`);
      }
      return data;
    } catch (error) {
      throw { mensaje: error.message || 'Error al crear especialidad' };
    }
  },

  // Actualizar especialidad
  actualizar: async (id, especialidad) => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://localhost:8080/api/especialidades/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(especialidad)
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || `Error HTTP ${response.status}`);
      }
      return data;
    } catch (error) {
      throw { mensaje: error.message || 'Error al actualizar especialidad' };
    }
  },

  // Eliminar especialidad
  eliminar: async (id) => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://localhost:8080/api/especialidades/${id}`, {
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
      throw { mensaje: error.message || 'Error al eliminar especialidad' };
    }
  },
};
