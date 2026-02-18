import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import { especialidadService } from '../services/especialidadService';

const Especialidades = () => {
  const [especialidades, setEspecialidades] = useState([]);
  const [cargando, setCargando] = useState(false);
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [editando, setEditando] = useState(null);
  const [error, setError] = useState('');
  const [formulario, setFormulario] = useState({
    codigo: '',
    nombre: '',
    descripcion: ''
  });

  useEffect(() => {
    cargarEspecialidades();
  }, []);

  const cargarEspecialidades = async () => {
    setCargando(true);
    try {
      const datos = await especialidadService.obtenerTodas();
      setEspecialidades(datos);
    } catch (err) {
      setError(err.mensaje || 'Error al cargar especialidades');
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
      if (editando) {
        await especialidadService.actualizar(editando.id, formulario);
      } else {
        await especialidadService.crear(formulario);
      }
      
      await cargarEspecialidades();
      resetearFormulario();
    } catch (err) {
      setError(err.mensaje || 'Error al guardar especialidad');
    } finally {
      setCargando(false);
    }
  };

  const editarEspecialidad = (especialidad) => {
    setEditando(especialidad);
    setFormulario({
      codigo: especialidad.codigo,
      nombre: especialidad.nombre,
      descripcion: especialidad.descripcion
    });
    setMostrarFormulario(true);
  };

  const eliminarEspecialidad = async (id) => {
    if (!window.confirm('¿Está seguro de que desea eliminar esta especialidad?')) {
      return;
    }

    setCargando(true);
    try {
      await especialidadService.eliminar(id);
      await cargarEspecialidades();
    } catch (err) {
      setError(err.mensaje || 'Error al eliminar especialidad');
    } finally {
      setCargando(false);
    }
  };

  const resetearFormulario = () => {
    setFormulario({
      codigo: '',
      nombre: '',
      descripcion: ''
    });
    setEditando(null);
    setMostrarFormulario(false);
  };

  return (
    <div>
      <Navbar />
      <div style={styles.contenedor}>
        <div style={styles.encabezado}>
          <h1 style={styles.titulo}>Gestión de Especialidades</h1>
          <button 
            onClick={() => setMostrarFormulario(true)}
            style={styles.botonAgregar}
          >
            + Nueva Especialidad
          </button>
        </div>

        {error && <div style={styles.error}>{error}</div>}

        {mostrarFormulario && (
          <div style={styles.modal}>
            <div style={styles.modalContenido}>
              <h3 style={styles.modalTitulo}>
                {editando ? 'Editar Especialidad' : 'Nueva Especialidad'}
              </h3>
              
              <form onSubmit={handleSubmit} style={styles.formulario}>
                <div style={styles.campo}>
                  <label style={styles.etiqueta}>Código:</label>
                  <input
                    type="text"
                    name="codigo"
                    value={formulario.codigo}
                    onChange={handleChange}
                    style={styles.input}
                    required
                  />
                </div>

                <div style={styles.campo}>
                  <label style={styles.etiqueta}>Nombre:</label>
                  <input
                    type="text"
                    name="nombre"
                    value={formulario.nombre}
                    onChange={handleChange}
                    style={styles.input}
                    required
                  />
                </div>

                <div style={styles.campo}>
                  <label style={styles.etiqueta}>Descripción:</label>
                  <textarea
                    name="descripcion"
                    value={formulario.descripcion}
                    onChange={handleChange}
                    style={styles.textarea}
                    rows="3"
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
                  <th style={styles.th}>ID</th>
                  <th style={styles.th}>Código</th>
                  <th style={styles.th}>Nombre</th>
                  <th style={styles.th}>Descripción</th>
                  <th style={styles.th}>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {especialidades.map((especialidad) => (
                  <tr key={especialidad.id}>
                    <td style={styles.td}>{especialidad.id}</td>
                    <td style={styles.td}>{especialidad.codigo}</td>
                    <td style={styles.td}>{especialidad.nombre}</td>
                    <td style={styles.td}>{especialidad.descripcion || '-'}</td>
                    <td style={styles.td}>
                      <button 
                        onClick={() => editarEspecialidad(especialidad)}
                        style={styles.botonEditar}
                      >
                        Editar
                      </button>
                      <button 
                        onClick={() => eliminarEspecialidad(especialidad.id)}
                        style={styles.botonEliminar}
                      >
                        Eliminar
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {especialidades.length === 0 && (
              <div style={styles.vacio}>
                No hay especialidades registradas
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
    maxWidth: '500px'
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

export default Especialidades;
