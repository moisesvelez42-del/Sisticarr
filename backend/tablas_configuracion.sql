-- =====================================================
-- SISTICARR S.A.S - Script de tablas faltantes
-- Fecha: 2026-04-06
-- =====================================================

USE sisticarr_db;

-- =====================================================
-- TABLA: direcciones
-- =====================================================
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

-- =====================================================
-- TABLA: metodos_pago
-- =====================================================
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

-- =====================================================
-- TABLA: preferencias_usuario
-- =====================================================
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

-- =====================================================
-- TABLA: seguridad_usuario
-- =====================================================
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

-- =====================================================
-- TABLA: sesiones_usuario
-- =====================================================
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

-- =====================================================
-- INSERTAR REGISTROS PREDETERMINADOS PARA USUARIO ID = 1
-- (Luis Andres Hordonez Nuñez)
-- =====================================================

-- Preferencias predeterminadas para usuario 1
INSERT INTO preferencias_usuario (usuario_id, idioma, moneda, zona_horaria, modo_oscuro, animaciones, autoguardado, perfil_publico, historial_compras_privado, cookies_personalizacion, analisis_datos, notificaciones_promociones, notificaciones_nuevos_productos, notificaciones_estado_pedidos, notificaciones_newsletter, notificaciones_mantenimiento)
VALUES (1, 'es', 'COP', 'America/Bogota', 0, 1, 1, 0, 1, 1, 1, 1, 1, 1, 0, 1)
ON DUPLICATE KEY UPDATE fecha_actualizacion = CURRENT_TIMESTAMP;

-- Seguridad predeterminada para usuario 1
INSERT INTO seguridad_usuario (usuario_id, ultimo_cambio_contrasena, dos_factores_activado, alertas_inicio_sesion)
VALUES (1, CURRENT_TIMESTAMP, 0, 1)
ON DUPLICATE KEY UPDATE fecha_actualizacion = CURRENT_TIMESTAMP;

-- =====================================================
-- NOTA: Las tablas 'direcciones' y 'metodos_pago' deben
-- estar VACÍAS para el usuario 1, ya que el usuario debe
-- agregarlas他自己的.
-- El historial de pedidos se obtiene de las tablas
-- 'ordenes' y 'orden_detalles' existentes.
-- =====================================================