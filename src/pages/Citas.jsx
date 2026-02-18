import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import { citaService } from '../services/citaService';
import { pacienteService } from '../services/pacienteService';
import { especialidadService } from '../services/especialidadService';

const Citas = () => {
  const [citas, setCitas] = useState([]);
  const [pacientes, setPacientes] = useState([]);
  const [especialidades, setEspecialidades] = useState([]);
  const [cargando, setCargando] = useState(false);
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [editando, setEditando] = useState(null);
  const [error, setError] = useState('');
  const [formulario, setFormulario] = useState({
    codigo: '',
    descripcion: '',
    pacienteId: '',
    especialidadId: ''
  });

  useEffect(() => {
    cargarDatos();
  }, []);

  const cargarDatos = async () => {
    setCargando(true);
    try {
      console.log('Cargando datos para citas...');
      const [citasData, pacientesData, especialidadesData] = await Promise.all([
        citaService.obtenerTodas(),
        pacienteService.obtenerTodos(),
        especialidadService.obtenerTodas()
      ]);
      
      console.log('Citas cargadas:', citasData);
      console.log('Pacientes cargados:', pacientesData);
      console.log('Especialidades cargadas:', especialidadesData);
      
      setCitas(citasData);
      setPacientes(pacientesData);
      setEspecialidades(especialidadesData);
    } catch (err) {
      console.error('Error al cargar datos:', err);
      setError(err.mensaje || 'Error al cargar datos');
    } finally {
      setCargando(false);
    }
  };

  const handleChange = (e) => {
    setFormulario({
      ...formulario,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setCargando(true);
    setError('');

    try {
      const datosCita = {
        codigo: parseInt(formulario.codigo),
        descripcion: formulario.descripcion,
        pacienteId: parseInt(formulario.pacienteId),
        especialidadId: parseInt(formulario.especialidadId)
      };

      console.log('Datos a enviar:', datosCita);

      if (editando) {
        await citaService.actualizar(editando.id, datosCita);
      } else {
        await citaService.crear(datosCita);
      }
      
      await cargarDatos();
      resetearFormulario();
    } catch (err) {
      setError(err.mensaje || 'Error al guardar cita');
    } finally {
      setCargando(false);
    }
  };

  const editarCita = (cita) => {
    setEditando(cita);
    setFormulario({
      codigo: cita.codigo,
      descripcion: cita.descripcion,
      pacienteId: cita.pacienteId || '',
      especialidadId: cita.especialidadId || ''
    });
    setMostrarFormulario(true);
  };

  const eliminarCita = async (id) => {
    if (!window.confirm('¿Está seguro de que desea eliminar esta cita?')) {
      return;
    }

    setCargando(true);
    try {
      await citaService.eliminar(id);
      await cargarDatos();
    } catch (err) {
      setError(err.mensaje || 'Error al eliminar cita');
    } finally {
      setCargando(false);
    }
  };

  const resetearFormulario = () => {
    setFormulario({
      codigo: '',
      descripcion: '',
      pacienteId: '',
      especialidadId: ''
    });
    setEditando(null);
    setMostrarFormulario(false);
  };

  const getNombrePaciente = (cita) => {
  // Si la cita tiene los datos completos del paciente
  if (cita.pacienteNombre && cita.pacienteApellido) {
    return `${cita.pacienteNombre} ${cita.pacienteApellido}`;
  }
  // Fallback: buscar en la lista de pacientes
  const paciente = pacientes.find(p => p.id === cita.pacienteId);
  return paciente ? `${paciente.nombre} ${paciente.apellido}` : 'N/A';
};

  const getNombreEspecialidad = (cita) => {
  // Si la cita tiene el nombre de la especialidad
  if (cita.especialidadNombre) {
    return cita.especialidadNombre;
  }
  // Fallback: buscar en la lista de especialidades
  const especialidad = especialidades.find(e => e.id === cita.especialidadId);
  return especialidad ? especialidad.nombre : 'N/A';
};

  return (
    <div>
      <Navbar />
      <div style={styles.contenedor}>
        <div style={styles.encabezado}>
          <h1 style={styles.titulo}>Gestión de Citas</h1>
          <button 
            onClick={() => setMostrarFormulario(true)}
            style={styles.botonAgregar}
          >
            + Nueva Cita
          </button>
        </div>

        {error && <div style={styles.error}>{error}</div>}

        {mostrarFormulario && (
          <div style={styles.modal}>
            <div style={styles.modalContenido}>
              <h3 style={styles.modalTitulo}>
                {editando ? 'Editar Cita' : 'Nueva Cita'}
              </h3>
              
              <form onSubmit={handleSubmit} style={styles.formulario}>
                <div style={styles.fila}>
                  <div style={styles.campo}>
                    <label style={styles.etiqueta}>Código:</label>
                    <input
                      type="number"
                      name="codigo"
                      value={formulario.codigo}
                      onChange={handleChange}
                      style={styles.input}
                      required
                    />
                  </div>

                  <div style={styles.campo}>
                    <label style={styles.etiqueta}>Paciente:</label>
                    <select
                      name="pacienteId"
                      value={formulario.pacienteId}
                      onChange={handleChange}
                      style={styles.input}
                      required
                    >
                      <option value="">Seleccionar paciente...</option>
                      {pacientes.map(paciente => (
                        <option key={paciente.id} value={paciente.id}>
                          {paciente.nombre} {paciente.apellido}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div style={styles.fila}>
                  <div style={styles.campo}>
                    <label style={styles.etiqueta}>Especialidad:</label>
                    <select
                      name="especialidadId"
                      value={formulario.especialidadId}
                      onChange={handleChange}
                      style={styles.input}
                      required
                    >
                      <option value="">Seleccionar especialidad...</option>
                      {especialidades.map(especialidad => (
                        <option key={especialidad.id} value={especialidad.id}>
                          {especialidad.nombre}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div style={styles.campo}>
                  <label style={styles.etiqueta}>Descripción:</label>
                  <textarea
                    name="descripcion"
                    value={formulario.descripcion}
                    onChange={handleChange}
                    style={styles.textarea}
                    rows="3"
                    placeholder="Descripción de la cita..."
                  />
                </div>

                <div style={styles.botones}>
                  <button 
                    type="submit" 
                    style={styles.botonGuardar}
                    disabled={cargando}
                  >
                    {cargando ? 'Guardando...' : 'Guardar'}
                  </button>
                  <button 
                    type="button" 
                    onClick={resetearFormulario}
                    style={styles.botonCancelar}
                  >
                    Cancelar
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {cargando && !mostrarFormulario ? (
          <div style={styles.cargando}>Cargando...</div>
        ) : (
          <div style={styles.tablaContenedor}>
            <table style={styles.tabla}>
              <thead>
                <tr>
                  <th style={styles.th}>Código</th>
                  <th style={styles.th}>Descripción</th>
                  <th style={styles.th}>Paciente</th>
                  <th style={styles.th}>Especialidad</th>
                  <th style={styles.th}>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {citas.map((cita) => (
                  <tr key={cita.id}>
                    <td style={styles.td}>{cita.codigo}</td>
                    <td style={styles.td}>{cita.descripcion || '-'}</td>
                    <td style={styles.td}>
                      {getNombrePaciente(cita)}
                    </td>
                    <td style={styles.td}>
                      {getNombreEspecialidad(cita)}
                    </td>
                    <td style={styles.td}>
                      <button 
                        onClick={() => editarCita(cita)}
                        style={styles.botonEditar}
                      >
                        Editar
                      </button>
                      <button 
                        onClick={() => eliminarCita(cita.id)}
                        style={styles.botonEliminar}
                      >
                        Eliminar
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {citas.length === 0 && (
              <div style={styles.vacio}>
                No hay citas registradas
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

const styles = {
  contenedor: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '20px'
  },
  encabezado: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '30px'
  },
  titulo: {
    color: '#2563eb',
    fontSize: '28px',
    margin: 0
  },
  botonAgregar: {
    backgroundColor: '#2563eb',
    color: 'white',
    border: 'none',
    padding: '10px 20px',
    borderRadius: '5px',
    cursor: 'pointer',
    fontSize: '16px'
  },
  modal: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000
  },
  modalContenido: {
    backgroundColor: 'white',
    padding: '30px',
    borderRadius: '10px',
    width: '90%',
    maxWidth: '600px'
  },
  modalTitulo: {
    color: '#2563eb',
    marginBottom: '20px',
    marginTop: 0
  },
  formulario: {
    display: 'flex',
    flexDirection: 'column',
    gap: '15px'
  },
  fila: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '15px'
  },
  campo: {
    display: 'flex',
    flexDirection: 'column',
    gap: '5px'
  },
  etiqueta: {
    fontWeight: 'bold',
    color: '#333'
  },
  input: {
    padding: '10px',
    border: '1px solid #ddd',
    borderRadius: '5px',
    fontSize: '16px'
  },
  textarea: {
    padding: '10px',
    border: '1px solid #ddd',
    borderRadius: '5px',
    fontSize: '16px',
    resize: 'vertical'
  },
  botones: {
    display: 'flex',
    gap: '10px',
    justifyContent: 'flex-end',
    marginTop: '10px'
  },
  botonGuardar: {
    backgroundColor: '#2563eb',
    color: 'white',
    border: 'none',
    padding: '10px 20px',
    borderRadius: '5px',
    cursor: 'pointer'
  },
  botonCancelar: {
    backgroundColor: '#6b7280',
    color: 'white',
    border: 'none',
    padding: '10px 20px',
    borderRadius: '5px',
    cursor: 'pointer'
  },
  tablaContenedor: {
    backgroundColor: 'white',
    borderRadius: '10px',
    boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
    overflow: 'hidden'
  },
  tabla: {
    width: '100%',
    borderCollapse: 'collapse'
  },
  th: {
    backgroundColor: '#2563eb',
    color: 'white',
    padding: '12px',
    textAlign: 'left',
    fontWeight: 'bold'
  },
  td: {
    padding: '12px',
    borderBottom: '1px solid #eee'
  },
  botonEditar: {
    backgroundColor: '#f59e0b',
    color: 'white',
    border: 'none',
    padding: '5px 10px',
    borderRadius: '3px',
    cursor: 'pointer',
    marginRight: '5px'
  },
  botonEliminar: {
    backgroundColor: '#dc2626',
    color: 'white',
    border: 'none',
    padding: '5px 10px',
    borderRadius: '3px',
    cursor: 'pointer'
  },
  error: {
    backgroundColor: '#fee2e2',
    color: '#dc2626',
    padding: '10px',
    borderRadius: '5px',
    marginBottom: '20px'
  },
  cargando: {
    textAlign: 'center',
    padding: '40px',
    fontSize: '18px',
    color: '#666'
  },
  vacio: {
    textAlign: 'center',
    padding: '40px',
    color: '#666'
  }
};

export default Citas;
