-- =====================================================
-- SISTICARR S.A.S - Script DEFINITIVO de tablas y correcciones
-- Fecha: 2026-04-06
-- =====================================================

USE sisticarr_db;

-- 1. AGREGAR COLUMNAS FALTANTES A TABLA USUARIOS
ALTER TABLE usuarios 
ADD COLUMN IF NOT EXISTS documento VARCHAR(20) AFTER telefono,
ADD COLUMN IF NOT EXISTS fecha_nacimiento DATE AFTER documento,
ADD COLUMN IF NOT EXISTS biografia TEXT AFTER ciudad;

-- 2. CREAR TABLA DIRECCIONES SI NO EXISTE
CREATE TABLE IF NOT EXISTS direcciones (
    id INT AUTO_INCREMENT PRIMARY KEY,
    usuario_id INT NOT NULL,
    tipo ENUM('casa', 'oficina', 'otro') DEFAULT 'casa',
    titulo VARCHAR(100) NOT NULL,
    calle VARCHAR(255) NOT NULL,
    barrio VARCHAR(100),
    ciudad VARCHAR(100) NOT NULL,
    departamento VARCHAR(100) DEFAULT 'Santander',
    pais VARCHAR(100) DEFAULT 'Colombia',
    codigo_postal VARCHAR(20),
    telefono VARCHAR(20),
    es_predeterminada TINYINT(1) DEFAULT 0,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    fecha_actualizacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_usuario_id (usuario_id),
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 3. CREAR TABLA METODOS_PAGO SI NO EXISTE (CON COLUMNA marca)
CREATE TABLE IF NOT EXISTS metodos_pago (
    id INT AUTO_INCREMENT PRIMARY KEY,
    usuario_id INT NOT NULL,
    tipo ENUM('tarjeta_credito', 'tarjeta_debito', 'cuenta_bancaria') NOT NULL,
    titulo VARCHAR(100) NOT NULL,
    numero_enmascarado VARCHAR(19) NOT NULL,
    titular VARCHAR(150),
    marca VARCHAR(50),
    mes_expiracion VARCHAR(2),
    anio_expiracion VARCHAR(4),
    es_predeterminado TINYINT(1) DEFAULT 0,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_usuario_id (usuario_id),
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 4. AGREGAR COLUMNA marca SI NO EXISTE (por si la tabla ya existía)
ALTER TABLE metodos_pago ADD COLUMN IF NOT EXISTS marca VARCHAR(50) AFTER titular;

-- 5. CREAR TABLA PREFERENCIAS_USUARIO SI NO EXISTE
CREATE TABLE IF NOT EXISTS preferencias_usuario (
    id INT AUTO_INCREMENT PRIMARY KEY,
    usuario_id INT NOT NULL UNIQUE,
    idioma VARCHAR(10) DEFAULT 'es',
    moneda VARCHAR(10) DEFAULT 'COP',
    zona_horaria VARCHAR(50) DEFAULT 'America/Bogota',
    modo_oscuro TINYINT(1) DEFAULT 0,
    animaciones TINYINT(1) DEFAULT 1,
    autoguardado TINYINT(1) DEFAULT 1,
    perfil_publico TINYINT(1) DEFAULT 0,
    historial_compras_privado TINYINT(1) DEFAULT 1,
    cookies_personalizacion TINYINT(1) DEFAULT 1,
    analisis_datos TINYINT(1) DEFAULT 1,
    notificaciones_promociones TINYINT(1) DEFAULT 1,
    notificaciones_nuevos_productos TINYINT(1) DEFAULT 1,
    notificaciones_estado_pedidos TINYINT(1) DEFAULT 1,
    notificaciones_newsletter TINYINT(1) DEFAULT 0,
    notificaciones_mantenimiento TINYINT(1) DEFAULT 1,
    fecha_actualizacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 6. CREAR TABLA SEGURIDAD_USUARIO SI NO EXISTE
CREATE TABLE IF NOT EXISTS seguridad_usuario (
    id INT AUTO_INCREMENT PRIMARY KEY,
    usuario_id INT NOT NULL UNIQUE,
    ultimo_cambio_contrasena TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    dos_factores_activado TINYINT(1) DEFAULT 0,
    secreto_2fa VARCHAR(255),
    alertas_inicio_sesion TINYINT(1) DEFAULT 1,
    fecha_actualizacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 7. CREAR TABLA SESIONES_USUARIO SI NO EXISTE
CREATE TABLE IF NOT EXISTS sesiones_usuario (
    id INT AUTO_INCREMENT PRIMARY KEY,
    usuario_id INT NOT NULL,
    session_id VARCHAR(255) NOT NULL,
    ip_address VARCHAR(45),
    user_agent TEXT,
    dispositivo VARCHAR(100),
    ubicacion VARCHAR(255),
    ultimo_acceso TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    es_activa TINYINT(1) DEFAULT 1,
    INDEX idx_usuario_id (usuario_id),
    INDEX idx_session_id (session_id),
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 8. INSERTAR PREFERENCIAS Y SEGURIDAD PARA USUARIO 1 (SI NO EXISTEN)
INSERT INTO preferencias_usuario (usuario_id, idioma, moneda, zona_horaria, modo_oscuro, animaciones, autoguardado, perfil_publico, historial_compras_privado, cookies_personalizacion, analisis_datos, notificaciones_promociones, notificaciones_nuevos_productos, notificaciones_estado_pedidos, notificaciones_newsletter, notificaciones_mantenimiento)
VALUES (1, 'es', 'COP', 'America/Bogota', 0, 1, 1, 0, 1, 1, 1, 1, 1, 1, 0, 1)
ON DUPLICATE KEY UPDATE fecha_actualizacion = CURRENT_TIMESTAMP;

INSERT INTO seguridad_usuario (usuario_id, ultimo_cambio_contrasena, dos_factores_activado, alertas_inicio_sesion)
VALUES (1, CURRENT_TIMESTAMP, 0, 1)
ON DUPLICATE KEY UPDATE fecha_actualizacion = CURRENT_TIMESTAMP;

-- 9. VERIFICAR ESTRUCTURA DE LAS TABLAS
SELECT '=== ESTRUCTURA TABLA USUARIOS ===' as info;
DESCRIBE usuarios;

SELECT '=== ESTRUCTURA TABLA METODOS_PAGO ===' as info;
DESCRIBE metodos_pago;

SELECT '=== ESTRUCTURA TABLA DIRECCIONES ===' as info;
DESCRIBE direcciones;

SELECT '=== DATOS DEL USUARIO 1 ===' as info;
SELECT id, primer_nombre, segundo_nombre, apellidos, correo, telefono, ciudad, mensaje FROM usuarios WHERE id = 1;