// frontend/src/App.jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
  const [gastos, setGastos] = useState([]);
  const [descripcion, setDescripcion] = useState('');
  const [monto, setMonto] = useState('');
  const [categoria, setCategoria] = useState('Alimentación');
  const [error, setError] = useState('');

  // 1. Obtener todos los gastos
  const obtenerGastos = async () => {
    try {
      const response = await axios.get('/api/gastos');
      setGastos(response.data);
    } catch (err) {
      console.error('Error al obtener gastos:', err);
      setError('No se pudo conectar con el servidor.');
    }
  };

  useEffect(() => {
    obtenerGastos();
  }, []);

  // 2. Guardar un nuevo gasto
  const manejarEnvio = async (e) => {
    e.preventDefault();
    if (!descripcion || !monto) {
      setError('Por favor, llena todos los campos.');
      return;
    }

    try {
      setError('');
      await axios.post('/api/gastos', {
        descripcion,
        monto: parseFloat(monto),
        categoria
      });
      // Limpiar el formulario
      setDescripcion('');
      setMonto('');
      // Recargar la lista
      obtenerGastos();
    } catch (err) {
      console.error('Error al guardar:', err);
      setError('Error al guardar el gasto.');
    }
  };

  // 3. Eliminar un gasto
  const manejarEliminar = async (id) => {
    try {
      await axios.delete(`/api/gastos/${id}`);
      obtenerGastos();
    } catch (err) {
      console.error('Error al eliminar:', err);
      setError('No se pudo eliminar el gasto.');
    }
  };

  // Calcular el total acumulado
  const totalGasto = gastos.reduce((acc, curr) => acc + parseFloat(curr.monto), 0);

  return (
    <div className="container">
      <header>
        <h1>Control de Gastos Personales</h1>
        <p className="subtitle">Proyecto Final - NodeJS Avanzado</p>
      </header>

      {error && <div className="alert">{error}</div>}

      <div className="layout">
        {/* Formulario */}
        <section className="form-card">
          <h2>Nuevo Gasto</h2>
          <form onSubmit={manejarEnvio}>
            <div className="form-group">
              <label>Descripción</label>
              <input
                type="text"
                placeholder="Ej. Almuerzo, Inscripción..."
                value={descripcion}
                onChange={(e) => setDescripcion(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Monto (Q)</label>
              <input
                type="number"
                step="0.01"
                placeholder="0.00"
                value={monto}
                onChange={(e) => setMonto(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Categoría</label>
              <select value={categoria} onChange={(e) => setCategoria(e.target.value)}>
                <option value="Alimentación">Alimentación</option>
                <option value="Servicios">Servicios</option>
                <option value="Transporte">Transporte</option>
                <option value="Educación">Educación</option>
                <option value="Otros">Otros</option>
              </select>
            </div>

            <button type="submit" className="btn-primary">Agregar Gasto</button>
          </form>
        </section>

        {/* Lista y Total */}
        <section className="list-card">
          <div className="list-header">
            <h2>Historial de Transacciones</h2>
            <div className="total-badge"> Total: Q {totalGasto.toFixed(2)}</div>
          </div>

          <div className="table-responsive">
            <table>
              <thead>
                <thead>
                  <tr>
                    <th>Descripción</th>
                    <th>Categoría</th>
                    <th>Monto</th>
                    <th>Acciones</th>
                  </tr>
                </thead>
              </thead>
              <tbody>
                {gastos.length === 0 ? (
                  <tr>
                    <td colSpan="4" style={{ textAlign: 'center' }}>No hay gastos registrados</td>
                  </tr>
                ) : (
                  gastos.map((gasto) => (
                    <tr key={gasto.id}>
                      <td>{gasto.descripcion}</td>
                      <td><span className={`badge ${gasto.categoria.toLowerCase()}`}>{gasto.categoria}</span></td>
                      <td className="amount">Q {parseFloat(gasto.monto).toFixed(2)}</td>
                      <td>
                        <button onClick={() => manejarEliminar(gasto.id)} className="btn-danger">
                          Eliminar
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}

export default App;