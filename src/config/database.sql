-- =========================================
-- CREAR BASE DE DATOS
-- =========================================

CREATE DATABASE IF NOT EXISTS tienda_celulares;

USE tienda_celulares;

-- =========================================
-- CREAR TABLA CELULAR
-- =========================================

CREATE TABLE celular (
    idcelular INT AUTO_INCREMENT PRIMARY KEY,
    marca VARCHAR(100) NOT NULL,
    modelo VARCHAR(150) NOT NULL,
    precio DECIMAL(10,2) NOT NULL,
    foto VARCHAR(255),
    descripcion TEXT
);

-- =========================================
-- SEEDERS / DATOS INICIALES
-- =========================================

INSERT INTO celular (marca, modelo, precio, foto, descripcion) VALUES
('Samsung', 'Galaxy S24 Ultra', 1299.99, 's24ultra.jpg', 'Smartphone premium con cámara de 200MP y pantalla AMOLED de 120Hz.'),

('Apple', 'iPhone 15 Pro Max', 1399.99, 'iphone15promax.jpg', 'iPhone de gama alta con chip A17 Pro y titanio.'),

('Xiaomi', 'Redmi Note 13 Pro', 399.99, 'redminote13pro.jpg', 'Celular de gama media con excelente batería y cámara.'),

('Motorola', 'Moto G84', 299.99, 'motog84.jpg', 'Equipo equilibrado con Android limpio y buena autonomía.'),

('Huawei', 'P60 Pro', 999.99, 'p60pro.jpg', 'Smartphone premium con gran rendimiento fotográfico.'),

('Realme', 'Realme 12 Pro Plus', 449.99, 'realme12proplus.jpg', 'Celular moderno con diseño elegante y buena cámara.'),

('OnePlus', 'OnePlus 12', 899.99, 'oneplus12.jpg', 'Dispositivo potente con carga ultra rápida.'),

('Google', 'Pixel 8 Pro', 1099.99, 'pixel8pro.jpg', 'Celular enfocado en fotografía e inteligencia artificial.'),

('Nokia', 'G42 5G', 249.99, 'nokiag42.jpg', 'Teléfono económico con conectividad 5G.'),

('Sony', 'Xperia 1 V', 1199.99, 'xperia1v.jpg', 'Smartphone premium para fotografía y video profesional.'),

('Honor', 'Magic 6 Pro', 949.99, 'magic6pro.jpg', 'Equipo potente con excelente pantalla OLED.'),

('Oppo', 'Reno 11 Pro', 599.99, 'reno11pro.jpg', 'Celular elegante con cámara retrato avanzada.'),

('Vivo', 'V30 Pro', 649.99, 'v30pro.jpg', 'Smartphone moderno con gran calidad fotográfica.'),

('Infinix', 'Zero 30', 329.99, 'zero30.jpg', 'Equipo económico con diseño premium y buena potencia.'),

('Asus', 'ROG Phone 8', 1499.99, 'rogphone8.jpg', 'Celular gamer con alto rendimiento y refrigeración avanzada.');