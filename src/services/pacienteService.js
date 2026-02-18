export const pacienteService = {
  // Obtener todos los pacientes
  obtenerTodos: async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:8080/api/pacientes', {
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
      throw { mensaje: error.message || 'Error al obtener pacientes' };
    }
  },

  // Obtener paciente por ID
  obtenerPorId: async (id) => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://localhost:8080/api/pacientes/${id}`, {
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
      throw { mensaje: error.message || 'Error al obtener paciente' };
    }
  },

  // Crear paciente
  crear: async (paciente) => {
    try {
      const token = localStorage.getItem('token');
      
      // Enviar todos los campos que el backend espera según el SQL
      const pacienteBackend = {
        nombre: paciente.nombre?.trim() || '',
        apellido: paciente.apellido?.trim() || '',
        cedula: paciente.cedula?.trim() || '',
        fechaNacimiento: paciente.fechaNacimiento || null,
        genero: paciente.genero || null,
        ciudad: paciente.ciudad?.trim() || '',
        direccion: paciente.direccion?.trim() || '',
        telefono: paciente.telefono?.trim() || '',
        email: paciente.email?.trim() || ''
      };
      
      console.log('Datos del paciente a enviar (con ciudad):', pacienteBackend);
      console.log('JSON enviado:', JSON.stringify(pacienteBackend));
      
      const response = await fetch('http://localhost:8080/api/pacientes', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(pacienteBackend)
      });
      
      const data = await response.json();
      console.log('Respuesta del servidor:', data);
      
      if (!response.ok) {
        throw new Error(data.message || `Error HTTP ${response.status}`);
      }
      return data;
    } catch (error) {
      console.error('Error completo:', error);
      throw { mensaje: error.message || 'Error al crear paciente' };
    }
  },

  // Actualizar paciente
  actualizar: async (id, paciente) => {
    try {
      const token = localStorage.getItem('token');
      
      // Enviar todos los campos que el backend espera según la documentación
      const pacienteBackend = {
        nombre: paciente.nombre?.trim() || '',
        apellido: paciente.apellido?.trim() || '',
        cedula: paciente.cedula?.trim() || '',
        fechaNacimiento: paciente.fechaNacimiento || null,
        genero: paciente.genero || null,
        ciudad: paciente.ciudad?.trim() || '',
        direccion: paciente.direccion?.trim() || '',
        telefono: paciente.telefono?.trim() || '',
        email: paciente.email?.trim() || ''
      };
      
      const response = await fetch(`http://localhost:8080/api/pacientes/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(pacienteBackend)
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || `Error HTTP ${response.status}`);
      }
      return data;
    } catch (error) {
      throw { mensaje: error.message || 'Error al actualizar paciente' };
    }
  },

  // Eliminar paciente
  eliminar: async (id) => {
    try {
      const token = localStorage.getItem('token');
      
      console.log('Intentando eliminar paciente con ID:', id);
      
      const response = await fetch(`http://localhost:8080/api/pacientes/${id}`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      });
      
      const data = await response.json();
      console.log('Status HTTP:', response.status);
      console.log('Respuesta del servidor al eliminar:', data);
      
      if (!response.ok) {
        // Mostrar el mensaje exacto del backend
        const errorMessage = data.mensaje || data.message || `Error HTTP ${response.status}`;
        console.error('Error específico del backend:', errorMessage);
        
        // Si es error de foreign key, mostrar mensaje amigable
        if (errorMessage.includes('foreign key constraint') || errorMessage.includes('Cannot delete or update a parent row')) {
          throw new Error('No se puede eliminar el paciente porque tiene citas asociadas. Elimine primero las citas del paciente.');
        }
        
        throw new Error(errorMessage);
      }
      return data;
    } catch (error) {
      console.error('Error completo al eliminar paciente:', error);
      throw { mensaje: error.message || 'Error al eliminar paciente' };
    }
  },
};
