-- backend/init.sql
CREATE TABLE IF NOT EXISTS gastos (
    id SERIAL PRIMARY KEY,
    descripcion VARCHAR(255) NOT NULL,
    monto NUMERIC(10, 2) NOT NULL,
    categoria VARCHAR(100) NOT NULL,
    fecha TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insertar algunos datos iniciales de prueba
INSERT INTO gastos (descripcion, monto, categoria) VALUES
('Supermercado Semanal', 450.00, 'Alimentación'),
('Pago de Internet', 299.00, 'Servicios'),
('Gasolina', 200.00, 'Transporte')
ON CONFLICT DO NOTHING;