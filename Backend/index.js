// backend/index.js
const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// Configuración de la Base de Datos conectada a Docker
const pool = new Pool({
  user: process.env.DB_USER || 'postgres',
  host: process.env.DB_HOST || 'database', 
  database: process.env.DB_NAME || 'gastos_db',
  password: process.env.DB_PASSWORD || 'admin',
  port: process.env.DB_PORT || 5432,
});

// 1. Health Check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Backend e infraestructura listos' });
});

// 2. OBTENER TODOS LOS GASTOS (READ)
app.get('/api/gastos', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM gastos ORDER BY fecha DESC');
    res.json(result.rows);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: 'Error al obtener los gastos' });
  }
});

// 3. CREAR UN NUEVO GASTO (CREATE)
app.post('/api/gastos', async (req, res) => {
  try {
    const { descripcion, monto, categoria } = req.body;
    const result = await pool.query(
      'INSERT INTO gastos (descripcion, monto, categoria) VALUES ($1, $2, $3) RETURNING *',
      [descripcion, monto, categoria]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: 'Error al crear el gasto' });
  }
});

// 4. ELIMINAR UN GASTO (DELETE)
app.delete('/api/gastos/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query('DELETE FROM gastos WHERE id = $1 RETURNING *', [id]);
    
    if (result.rowCount === 0) {
      return res.status(404).json({ message: 'Gasto no encontrado' });
    }
    res.json({ message: 'Gasto eliminado con éxito' });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: 'Error al eliminar el gasto' });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en el puerto ${PORT}`);
});