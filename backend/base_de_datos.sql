CREATE DATABASE IF NOT EXISTS cotillones_pepito CHARACTER SET utf8mb4;
USE cotillones_pepito;

CREATE TABLE usuarios (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  correo VARCHAR(150) NOT NULL UNIQUE,
  telefono VARCHAR(15) NOT NULL,
  password VARCHAR(200) NOT NULL,
  rol ENUM('cliente','admin') NOT NULL DEFAULT 'cliente'
);

CREATE TABLE productos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(150) NOT NULL,
  categoria VARCHAR(50) NOT NULL,
  material VARCHAR(50),
  precio DECIMAL(10,2) NOT NULL,
  presentacion VARCHAR(100),
  tipo_venta VARCHAR(30),
  imagen VARCHAR(255),
  activo BOOLEAN NOT NULL DEFAULT 1,
  nuevo BOOLEAN NOT NULL DEFAULT 0,
  mas_vendido BOOLEAN NOT NULL DEFAULT 0
);

CREATE TABLE combos (
  codigo VARCHAR(20) PRIMARY KEY,
  nombre VARCHAR(150) NOT NULL,
  categoria VARCHAR(50) NOT NULL,
  descripcion TEXT,
  incluye TEXT,
  precio DECIMAL(10,2) NOT NULL,
  imagen VARCHAR(255),
  activo BOOLEAN NOT NULL DEFAULT 1
);

CREATE TABLE modelos (
  id INT PRIMARY KEY,
  tipo VARCHAR(30) NOT NULL,
  nombre VARCHAR(150) NOT NULL,
  slug VARCHAR(60) NOT NULL,
  descripcion TEXT,
  material VARCHAR(50),
  imagen VARCHAR(255)
);

CREATE TABLE cotizaciones (
  id INT AUTO_INCREMENT PRIMARY KEY,
  tipo VARCHAR(30) NOT NULL,
  modelo VARCHAR(60) NOT NULL,
  nombre VARCHAR(100) NOT NULL,
  telefono VARCHAR(15) NOT NULL,
  cantidad INT NOT NULL,
  diseno TEXT NOT NULL,
  fecha_entrega DATE NULL,
  comentarios TEXT,
  imagen VARCHAR(255),
  imagen_adicional VARCHAR(255),
  creado TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE ventas (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  telefono VARCHAR(15) NOT NULL,
  total DECIMAL(10,2) NOT NULL,
  creado TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE detalle_ventas (
  id INT AUTO_INCREMENT PRIMARY KEY,
  venta_id INT NOT NULL,
  codigo VARCHAR(20) NOT NULL,
  nombre VARCHAR(150) NOT NULL,
  cantidad INT NOT NULL,
  precio DECIMAL(10,2) NOT NULL,
  FOREIGN KEY (venta_id) REFERENCES ventas(id)
);

INSERT INTO productos (id, nombre, categoria, material, precio, presentacion, tipo_venta, imagen, activo, nuevo, mas_vendido) VALUES
(1, 'Globos de colores', 'globos', 'Látex', 15, 'Paquete de 12 unidades', 'Paquete', '', 1, 0, 0),
(2, 'Set de globos Azul con estrella metalizada', 'globos', 'Metalizado', 55, 'Paquete de 9 piezas', 'Paquete', '/IMG/globos/setglobosazul.webp', 1, 1, 1),
(3, 'Vasos de bluey', 'vasos', 'carton', 15, 'Paquete de 10 unidades', 'Paquete', '/IMG/vasos/vasobluey.jpg', 1, 1, 0),
(4, 'Vasos de colores', 'vasos', 'Plástico', 18, 'Paquete de 25 unidades', 'Paquete', '', 1, 0, 0),
(5, 'Platillos descartables de colores', 'platillos', 'Plástico', 10, 'Paquete de 10 unidades', 'Paquete', '/IMG/platillos/platilloscolores.jpg', 1, 1, 0),
(6, 'Servilletas Baby Shower Elefante', 'servilletas', 'Papel', 10, 'Paquete de 50 unidades', 'Paquete', '/IMG/servilletas/babyshowerazul1.jpg', 1, 1, 0),
(7, 'Vela de Flor Musical', 'velas', 'plastico', 25, 'Paquete de 1 unidad', 'unidad', '/IMG/velas/velaflor.jpg', 1, 1, 1),
(8, 'Gorros de fiesta', 'gorros', 'Cartulina', 15, 'Paquete de 10 unidades', 'Paquete', 'https://placehold.co/500x400/dceeff/333333?text=Gorros', 1, 0, 0),
(9, 'Mantel rectangular', 'manteles', 'Plástico', 22, 'Por unidad', 'Unidad', 'https://placehold.co/500x400/e8e8ff/333333?text=Mantel', 1, 0, 0),
(10, 'Bandeja decorativa', 'bandejas', 'Cartón', 18, 'Por unidad', 'Unidad', 'https://placehold.co/500x400/ffe0e0/333333?text=Bandeja', 1, 0, 0),
(11, 'Canasta para regalo', 'canastas', 'Mimbre', 35, 'Por unidad', 'Unidad', 'https://placehold.co/500x400/fff0b3/333333?text=Canasta', 1, 0, 0),
(12, 'Centro de mesa', 'centros-de-mesa', 'Decorativo', 30, 'Por unidad', 'Unidad', 'https://placehold.co/500x400/dceeff/333333?text=Centro+de+mesa', 1, 0, 0),
(13, 'Bombillas de colores', 'bombillas', 'Plástico', 10, 'Paquete de 20 unidades', 'Paquete', 'https://placehold.co/500x400/e8e8ff/333333?text=Bombillas', 1, 0, 0),
(14, 'Cucharillas descartables', 'cucharillas', 'Plástico', 12, 'Paquete de 25 unidades', 'Paquete', 'https://placehold.co/500x400/ffe0e0/333333?text=Cucharillas', 1, 0, 0),
(15, 'Letrero de cumpleaños', 'letreros', 'Cartulina', 20, 'Por unidad', 'Unidad', 'https://placehold.co/500x400/fff0b3/333333?text=Letrero', 1, 0, 0),
(16, 'Invitaciones de cumpleaños', 'invitaciones', 'Papel', 25, 'Paquete de 10 unidades', 'Paquete', 'https://placehold.co/500x400/dceeff/333333?text=Invitaciones', 1, 0, 0),
(17, 'Adornos para fiestas', 'decoracion', 'Papel', 18, 'Paquete de 5 unidades', 'Paquete', 'https://placehold.co/500x400/e8e8ff/333333?text=Decoracion', 1, 0, 0);

INSERT INTO combos (codigo, nombre, categoria, descripcion, incluye, precio, imagen, activo) VALUES
('combo-1', 'Combo Cumpleañero Minecraft', 'cumpleanos', 'Celebra el cumpleaños de un fanático de Minecraft con este combo especial.', '8 globos de colores|20 vasos|20 platillos|20 servilletas', 70, '/IMG/combos/combominecraft.png', 1),
('combo-2', 'Combo Baby Shower Unicornio', 'baby-shower', 'Combo temático para celebrar la llegada de un bebé.', '15 Vasos|15 Platillos|30 Servilletas', 35, '/IMG/combos/combounicornio.jpg', 1),
('combo-3', 'Combo Matrimonio', 'matrimonio', 'Detalles decorativos para una celebración especial.', 'Centros de mesa|Servilletas decoradas|Vasos|Platillos|Adornos', 180, 'https://placehold.co/500x400/e8e8ff/333333?text=Matrimonio', 1),
('combo-4', 'Combo Halloween', 'halloween', 'Accesorios y decoración para una fiesta temática.', 'Globos temáticos|Gorros|Vasos|Servilletas|Adornos', 95, 'https://placehold.co/500x400/ffe0e0/333333?text=Halloween', 1),
('combo-5', 'Combo Navidad', 'navidad', 'Complementos para compartir una celebración navideña.', 'Mantel decorativo|Vasos|Platillos|Servilletas|Adornos navideños', 110, 'https://placehold.co/500x400/dceeff/333333?text=Navidad', 1),
('combo-6', 'Combo Carnaval', 'carnaval', 'Colores y accesorios para disfrutar el Carnaval.', 'Globos de colores|Gorros|Vasos|Platillos|Adornos', 75, 'https://placehold.co/500x400/fff0b3/333333?text=Carnaval', 1),
('combo-7', 'Combo Graduación', 'graduacion', 'Detalles para celebrar un logro académico.', 'Gorros decorativos|Globos|Vasos|Platillos|Letrero de felicitación', 100, 'https://placehold.co/500x400/e8e8ff/333333?text=Graduacion', 1),
('combo-8', 'Gorritas de año nuevo estrella', 'ano-nuevo', 'Artículos para recibir el nuevo año.', 'Paquete de 12 gorros de fiesta', 60, '/IMG/combos/combogorritas1.jpg', 1),
('combo-9', 'Combo Licenciamiento', 'licenciamiento', 'Accesorios para celebrar una nueva etapa.', 'Globos|Gorros|Vasos|Platillos|Letrero personalizado', 105, 'https://placehold.co/500x400/ffe0e0/333333?text=Licenciamiento', 1);

INSERT INTO modelos (id, tipo, nombre, slug, descripcion, material, imagen) VALUES
(1, 'mochilas', 'Mochila lonchera', 'lonchera', 'Mochila con forma de lonchera, ideal para diseños personalizados.', 'Tela', 'https://placehold.co/500x400/fff0b3/333333?text=Mochila+Lonchera'),
(2, 'mochilas', 'Mochila galleta', 'galleta', 'Mochila con diseño y forma de galleta.', 'Tela', 'https://placehold.co/500x400/ffe0e0/333333?text=Mochila+Galleta'),
(3, 'mochilas', 'Mochila cilíndrica horizontal', 'cilindrica-horizontal', 'Modelo de mochila con forma cilíndrica y horizontal.', 'Tela', 'https://placehold.co/500x400/dceeff/333333?text=Mochila+Cilindrica'),
(4, 'pinatas', 'Piñata de cartón en carrusel', 'carrusel', 'Piñata de cartón con diseño y estructura tipo carrusel.', 'Cartón', 'https://placehold.co/500x400/fff0b3/333333?text=Pinata+Carrusel'),
(5, 'pinatas', 'Piñata cuadrada de cartón', 'cuadrada', 'Piñata de forma cuadrada elaborada en cartón.', 'Cartón', 'https://placehold.co/500x400/ffe0e0/333333?text=Pinata+Cuadrada'),
(6, 'pinatas', 'Piñata de plastoformo en forma de flor', 'flor', 'Piñata de plastoformo con forma de flor.', 'Plastoformo', 'https://placehold.co/500x400/dceeff/333333?text=Pinata+Flor'),
(7, 'murales', 'Mural doble plaza', 'doble-plaza', 'Mural de formato doble plaza para decorar celebraciones.', 'Por definir', 'https://placehold.co/500x400/fff0b3/333333?text=Mural+Doble+Plaza'),
(8, 'murales', 'Mural de una plaza', 'una-plaza', 'Mural de formato de una plaza.', 'Por definir', 'https://placehold.co/500x400/ffe0e0/333333?text=Mural+Una+Plaza'),
(9, 'murales', 'Marco tipo selfie', 'marco-selfie', 'Mural con forma de marco para tomarse fotografías.', 'Por definir', 'https://placehold.co/500x400/dceeff/333333?text=Marco+Selfie');
