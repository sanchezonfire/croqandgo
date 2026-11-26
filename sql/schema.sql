-- mysql -u root -p < sql/schema.sql   (y crea el usuario que pongas en config.php)
CREATE DATABASE IF NOT EXISTS croqngo CHARACTER SET utf8mb4;
USE croqngo;
CREATE TABLE IF NOT EXISTS pedidos (
  id INT AUTO_INCREMENT PRIMARY KEY, creado TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  direccion VARCHAR(200) NOT NULL, telefono VARCHAR(20) NOT NULL, franja VARCHAR(30), notas VARCHAR(300),
  subtotal DECIMAL(8,2) NOT NULL, envio DECIMAL(8,2) NOT NULL, total DECIMAL(8,2) NOT NULL,
  estado ENUM('nuevo','preparando','en_camino','entregado','cancelado') DEFAULT 'nuevo'
);
CREATE TABLE IF NOT EXISTS pedido_lineas (
  id INT AUTO_INCREMENT PRIMARY KEY, pedido_id INT NOT NULL, producto_id VARCHAR(40) NOT NULL,
  modo ENUM('encima','aparte') NULL, cantidad INT NOT NULL, precio_unit DECIMAL(8,2) NOT NULL,
  FOREIGN KEY (pedido_id) REFERENCES pedidos(id) ON DELETE CASCADE
);
