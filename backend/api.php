<?php
// Archivo: backend/api.php
require_once 'conexion.php';

class SistiCarrAPI {
    private $conn;

    public function __construct() {
        $database = new Conexion();
        $this->conn = $database->getConnection();
    }

    // ==========================================
    // 1. GESTIÓN DE USUARIOS
    // ==========================================

    public function registrarUsuario($datos) {
        try {
            $query = "INSERT INTO usuarios (primer_nombre, segundo_nombre, apellidos, telefono, edad, correo, contrasena, ciudad) 
                      VALUES (:p_nombre, :s_nombre, :apellidos, :telefono, :edad, :correo, :pwd, :ciudad)";
            $stmt = $this->conn->prepare($query);
            $password_hash = password_hash($datos['contraseña'] ?? $datos['contrasena'], PASSWORD_BCRYPT);
            
            $stmt->execute([
                ':p_nombre' => $datos['primerNombre'] ?? $datos['nombre'],
                ':s_nombre' => $datos['segundoNombre'] ?? null,
                ':apellidos' => $datos['apellidos'] ?? '',
                ':telefono' => $datos['telefono'] ?? null,
                ':edad' => 0,  // Campo obsoleto, valor por defecto 0
                ':correo' => $datos['correo'],
                ':pwd' => $password_hash,
                ':ciudad' => $datos['ciudad'] ?? null
            ]);
            return ["exito" => true, "mensaje" => "Usuario registrado correctamente."];
        } catch(PDOException $e) {
            if ($e->errorInfo[1] == 1062) return ["exito" => false, "mensaje" => "Este correo ya está registrado."];
            return ["exito" => false, "mensaje" => $e->getMessage()];
        }
    }

    public function loginUsuario($correo, $contrasena) {
        $query = "SELECT id, primer_nombre, apellidos, correo, contrasena, rol FROM usuarios WHERE correo = :correo LIMIT 1";
        $stmt = $this->conn->prepare($query);
        $stmt->execute([':correo' => $correo]);
        if($row = $stmt->fetch(PDO::FETCH_ASSOC)) {
            if(password_verify($contrasena, $row['contrasena'])) {
                unset($row['contrasena']);
                return ["exito" => true, "usuario" => $row];
            }
        }
        return ["exito" => false, "mensaje" => "Correo o contraseña incorrectos."];
    }

    // ==========================================
    // 2. CARRITO DE COMPRAS
    // ==========================================

    public function agregarAlCarrito($usuario_id, $producto_id, $cantidad = 1) {
        $query = "INSERT INTO carrito (usuario_id, producto_id, cantidad) 
                  VALUES (:u_id, :p_id, :cant) 
                  ON DUPLICATE KEY UPDATE cantidad = cantidad + :cant";
        $stmt = $this->conn->prepare($query);
        return $stmt->execute([':u_id' => $usuario_id, ':p_id' => $producto_id, ':cant' => $cantidad]);
    }

    public function obtenerCarrito($usuario_id) {
        // LEFT JOIN: si el producto no está en tabla productos, igual aparece en el carrito
        $query = "SELECT c.producto_id as id, c.cantidad,
                         COALESCE(p.nombre, CONCAT('Producto ', c.producto_id)) as nombre,
                         COALESCE(p.precio, 0) as precio,
                         COALESCE(p.imagen, '') as imagen,
                         COALESCE(cat.nombre, 'General') as categoria
                  FROM carrito c
                  LEFT JOIN productos p ON c.producto_id = p.id
                  LEFT JOIN categorias cat ON p.categoria_id = cat.id
                  WHERE c.usuario_id = :u_id";
        $stmt = $this->conn->prepare($query);
        $stmt->execute([':u_id' => $usuario_id]);
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }
    
    public function actualizarCantidadCarrito($usuario_id, $producto_id, $cantidad) {
        $query = "UPDATE carrito SET cantidad = :cant WHERE usuario_id = :u_id AND producto_id = :p_id";
        $stmt = $this->conn->prepare($query);
        return $stmt->execute([':cant' => $cantidad, ':u_id' => $usuario_id, ':p_id' => $producto_id]);
    }

    public function eliminarDelCarrito($usuario_id, $producto_id) {
        $query = "DELETE FROM carrito WHERE usuario_id = :u_id AND producto_id = :p_id";
        $stmt = $this->conn->prepare($query);
        return $stmt->execute([':u_id' => $usuario_id, ':p_id' => $producto_id]);
    }

    public function vaciarCarrito($usuario_id) {
        $query = "DELETE FROM carrito WHERE usuario_id = :u_id";
        $stmt = $this->conn->prepare($query);
        return $stmt->execute([':u_id' => $usuario_id]);
    }

    // ==========================================
    // 3. LISTA DE DESEOS
    // ==========================================

    public function agregarListaDeseos($usuario_id, $producto_id) {
        // En MySQL IGNORE atrapa el error "DUPLICATE KEY" pero debido a errores configuracionales usaremos esto:
        $query = "INSERT INTO lista_deseos (usuario_id, producto_id) VALUES (:u_id, :p_id) ON DUPLICATE KEY UPDATE fecha_agregado = CURRENT_TIMESTAMP";
        $stmt = $this->conn->prepare($query);
        return $stmt->execute([':u_id' => $usuario_id, ':p_id' => $producto_id]);
    }
    
    public function obtenerListaDeseos($usuario_id) {
        // LEFT JOIN: si el producto no está en tabla productos, igual aparece en wishlist
        $query = "SELECT ld.producto_id as id,
                         COALESCE(p.nombre, CONCAT('Producto ', ld.producto_id)) as nombre,
                         COALESCE(p.precio, 0) as precio,
                         COALESCE(p.imagen, '') as imagen,
                         COALESCE(cat.nombre, 'General') as categoria
                  FROM lista_deseos ld
                  LEFT JOIN productos p ON ld.producto_id = p.id
                  LEFT JOIN categorias cat ON p.categoria_id = cat.id
                  WHERE ld.usuario_id = :u_id";
        $stmt = $this->conn->prepare($query);
        $stmt->execute([':u_id' => $usuario_id]);
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    public function eliminarListaDeseos($usuario_id, $producto_id) {
        $query = "DELETE FROM lista_deseos WHERE usuario_id = :u_id AND producto_id = :p_id";
        $stmt = $this->conn->prepare($query);
        return $stmt->execute([':u_id' => $usuario_id, ':p_id' => $producto_id]);
    }

    public function vaciarListaDeseos($usuario_id) {
        $query = "DELETE FROM lista_deseos WHERE usuario_id = :u_id";
        $stmt = $this->conn->prepare($query);
        return $stmt->execute([':u_id' => $usuario_id]);
    }

    // ==========================================
    // 4. ÓRDENES
    // ==========================================
    public function procesarCheckout($usuario_id, $direccion_id, $metodo_pago_id, $total) {
        try {
            $this->conn->beginTransaction();
            
            $stmtDir = $this->conn->prepare("SELECT * FROM direcciones WHERE id = ? AND usuario_id = ?");
            $stmtDir->execute([$direccion_id, $usuario_id]);
            $dirInfo = $stmtDir->fetch(PDO::FETCH_ASSOC);
            
            if (!$dirInfo) {
                throw new Exception("Dirección no encontrada o no autorizada.");
            }
            
            // Format address
            $direccionFormateada = $dirInfo['calle'] . ', ' . $dirInfo['barrio'] . ', ' . $dirInfo['ciudad'];

            // Save order as 'pagado'
            $queryOrder = "INSERT INTO ordenes (usuario_id, total, estado, direccion_envio) VALUES (:u_id, :tot, 'pagado', :dir)";
            $stmt = $this->conn->prepare($queryOrder);
            $stmt->execute([':u_id' => $usuario_id, ':tot' => $total, ':dir' => $direccionFormateada]);
            $orden_id = $this->conn->lastInsertId();

            $queryDetails = "INSERT INTO orden_detalles (orden_id, producto_id, cantidad, precio_unitario)
                             SELECT :num_orden, c.producto_id, c.cantidad, p.precio 
                             FROM carrito c JOIN productos p ON c.producto_id = p.id WHERE c.usuario_id = :u_id";
            $stmt = $this->conn->prepare($queryDetails);
            $stmt->execute([':num_orden' => $orden_id, ':u_id' => $usuario_id]);

            if ($stmt->rowCount() == 0) {
                 throw new Exception("El carrito está vacío, no se puede generar la orden.");
            }

            // Clean cart ONLY after successful persistence
            $queryClean = "DELETE FROM carrito WHERE usuario_id = :u_id";
            $stmt = $this->conn->prepare($queryClean);
            $stmt->execute([':u_id' => $usuario_id]);

            $this->conn->commit();
            
            $id_formateado = 'SC-' . date('Y') . '-' . str_pad($orden_id, 5, '0', STR_PAD_LEFT);
            return ["exito" => true, "mensaje" => "Compra procesada exitosamente.", "orden_id" => $orden_id, "numero_pedido" => $id_formateado];
        } catch(Exception $e) {
            $this->conn->rollBack();
            return ["exito" => false, "mensaje" => "Error al procesar compra: " . $e->getMessage()];
        }
    }

    // ==========================================
    // 5. CONFIGURACIÓN - USUARIO LOGUEADO
    // ==========================================

    public function getUsuarioLogueado($usuario_id) {
        try {
            $query = "SELECT id, primer_nombre, segundo_nombre, apellidos, correo, telefono, documento, fecha_nacimiento, ciudad, biografia, fecha_registro
                      FROM usuarios WHERE id = :uid";
            $stmt = $this->conn->prepare($query);
            $stmt->execute([':uid' => $usuario_id]);
            return $stmt->fetch(PDO::FETCH_ASSOC);
        } catch(PDOException $e) {
            // Log the error so we know if it's an SQL error
            error_log("SQL Error in getUsuarioLogueado: " . $e->getMessage());
            return false;
        }
    }

    public function updatePerfil($usuario_id, $datos) {
        try {
            $query = "UPDATE usuarios SET
                      primer_nombre = :p_nombre,
                      segundo_nombre = :s_nombre,
                      apellidos = :apellidos,
                      telefono = :telefono,
                      documento = :documento,
                      fecha_nacimiento = :fecha_nac,
                      ciudad = :ciudad,
                      biografia = :biografia
                      WHERE id = :uid";
            $stmt = $this->conn->prepare($query);
            $stmt->execute([
                ':p_nombre' => $datos['primer_nombre'] ?? '',
                ':s_nombre' => $datos['segundo_nombre'] ?? null,
                ':apellidos' => $datos['apellidos'] ?? '',
                ':telefono' => $datos['telefono'] ?? '',
                ':documento' => $datos['documento'] ?? null,
                ':fecha_nac' => $datos['fecha_nacimiento'] ?? null,
                ':ciudad' => $datos['ciudad'] ?? '',
                ':biografia' => $datos['biografia'] ?? null,
                ':uid' => $usuario_id
            ]);
            return ["exito" => true, "mensaje" => "Perfil actualizado correctamente."];
        } catch(PDOException $e) {
            return ["exito" => false, "mensaje" => "Error al actualizar perfil: " . $e->getMessage()];
        }
    }

    // ==========================================
    // 6. DIRECCIONES
    // ==========================================

    public function getDirecciones($usuario_id) {
        $query = "SELECT * FROM direcciones WHERE usuario_id = :uid ORDER BY es_predeterminada DESC, fecha_creacion DESC";
        $stmt = $this->conn->prepare($query);
        $stmt->execute([':uid' => $usuario_id]);
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    public function addDireccion($usuario_id, $datos) {
        try {
            if (isset($datos['es_predeterminada']) && $datos['es_predeterminada']) {
                $this->conn->prepare("UPDATE direcciones SET es_predeterminada = 0 WHERE usuario_id = ?")->execute([$usuario_id]);
            }
            $query = "INSERT INTO direcciones (usuario_id, tipo, titulo, calle, barrio, ciudad, departamento, pais, codigo_postal, telefono, es_predeterminada)
                      VALUES (:uid, :tipo, :titulo, :calle, :barrio, :ciudad, :dept, :pais, :cp, :tel, :def)";
            $stmt = $this->conn->prepare($query);
            $stmt->execute([
                ':uid' => $usuario_id,
                ':tipo' => $datos['tipo'] ?? 'casa',
                ':titulo' => $datos['titulo'] ?? '',
                ':calle' => $datos['calle'] ?? '',
                ':barrio' => $datos['barrio'] ?? '',
                ':ciudad' => $datos['ciudad'] ?? '',
                ':dept' => $datos['departamento'] ?? 'Santander',
                ':pais' => $datos['pais'] ?? 'Colombia',
                ':cp' => $datos['codigo_postal'] ?? '',
                ':tel' => $datos['telefono'] ?? '',
                ':def' => $datos['es_predeterminada'] ?? 0
            ]);
            return ["exito" => true, "mensaje" => "Dirección agregada correctamente.", "id" => $this->conn->lastInsertId()];
        } catch(PDOException $e) {
            return ["exito" => false, "mensaje" => "Error al agregar dirección: " . $e->getMessage()];
        }
    }

    public function updateDireccion($direccion_id, $usuario_id, $datos) {
        try {
            if (isset($datos['es_predeterminada']) && $datos['es_predeterminada']) {
                $this->conn->prepare("UPDATE direcciones SET es_predeterminada = 0 WHERE usuario_id = ?")->execute([$usuario_id]);
            }
            $query = "UPDATE direcciones SET 
                      tipo = :tipo, titulo = :titulo, calle = :calle, barrio = :barrio, 
                      ciudad = :ciudad, departamento = :dept, pais = :pais, 
                      codigo_postal = :cp, telefono = :tel, es_predeterminada = :def
                      WHERE id = :id AND usuario_id = :uid";
            $stmt = $this->conn->prepare($query);
            $stmt->execute([
                ':tipo' => $datos['tipo'] ?? 'casa',
                ':titulo' => $datos['titulo'] ?? '',
                ':calle' => $datos['calle'] ?? '',
                ':barrio' => $datos['barrio'] ?? '',
                ':ciudad' => $datos['ciudad'] ?? '',
                ':dept' => $datos['departamento'] ?? 'Santander',
                ':pais' => $datos['pais'] ?? 'Colombia',
                ':cp' => $datos['codigo_postal'] ?? '',
                ':tel' => $datos['telefono'] ?? '',
                ':def' => $datos['es_predeterminada'] ?? 0,
                ':id' => $direccion_id,
                ':uid' => $usuario_id
            ]);
            return ["exito" => true, "mensaje" => "Dirección actualizada correctamente."];
        } catch(PDOException $e) {
            return ["exito" => false, "mensaje" => "Error al actualizar dirección: " . $e->getMessage()];
        }
    }

    public function deleteDireccion($direccion_id, $usuario_id) {
        try {
            $query = "DELETE FROM direcciones WHERE id = :id AND usuario_id = :uid";
            $stmt = $this->conn->prepare($query);
            $stmt->execute([':id' => $direccion_id, ':uid' => $usuario_id]);
            return ["exito" => true, "mensaje" => "Dirección eliminada correctamente."];
        } catch(PDOException $e) {
            return ["exito" => false, "mensaje" => "Error al eliminar dirección: " . $e->getMessage()];
        }
    }

    public function setDireccionPredeterminada($direccion_id, $usuario_id) {
        try {
            $this->conn->beginTransaction();
            $this->conn->prepare("UPDATE direcciones SET es_predeterminada = 0 WHERE usuario_id = ?")->execute([$usuario_id]);
            $this->conn->prepare("UPDATE direcciones SET es_predeterminada = 1 WHERE id = ? AND usuario_id = ?")->execute([$direccion_id, $usuario_id]);
            $this->conn->commit();
            return ["exito" => true, "mensaje" => "Dirección predeterminada actualizada."];
        } catch(PDOException $e) {
            $this->conn->rollBack();
            return ["exito" => false, "mensaje" => "Error: " . $e->getMessage()];
        }
    }

    // ==========================================
    // 7. MÉTODOS DE PAGO
    // ==========================================

    public function getMetodosPago($usuario_id) {
        $query = "SELECT id, tipo, titulo, numero_enmascarado, titular, marca, mes_expiracion, anio_expiracion, es_predeterminado
                  FROM metodos_pago WHERE usuario_id = :uid ORDER BY es_predeterminado DESC, fecha_creacion DESC";
        $stmt = $this->conn->prepare($query);
        $stmt->execute([':uid' => $usuario_id]);
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    public function addMetodoPago($usuario_id, $datos) {
        try {
            if (isset($datos['es_predeterminado']) && $datos['es_predeterminado']) {
                $this->conn->prepare("UPDATE metodos_pago SET es_predeterminado = 0 WHERE usuario_id = ?")->execute([$usuario_id]);
            }
            $numero = $datos['numero'] ?? '';
            $enmascarado = '**** **** **** ' . substr($numero, -4);
            $query = "INSERT INTO metodos_pago (usuario_id, tipo, titulo, numero_enmascarado, titular, marca, mes_expiracion, anio_expiracion, es_predeterminado)
                      VALUES (:uid, :tipo, :titulo, :num, :titular, :marca, :mes, :anio, :def)";
            $stmt = $this->conn->prepare($query);
            $stmt->execute([
                ':uid' => $usuario_id,
                ':tipo' => $datos['tipo'] ?? 'tarjeta_credito',
                ':titulo' => $datos['titulo'] ?? '',
                ':num' => $enmascarado,
                ':titular' => $datos['titular'] ?? '',
                ':marca' => $datos['marca'] ?? '',
                ':mes' => $datos['mes_expiracion'] ?? '',
                ':anio' => $datos['anio_expiracion'] ?? '',
                ':def' => $datos['es_predeterminado'] ?? 0
            ]);
            return ["exito" => true, "mensaje" => "Método de pago agregado correctamente.", "id" => $this->conn->lastInsertId()];
        } catch(PDOException $e) {
            return ["exito" => false, "mensaje" => "Error al agregar método de pago: " . $e->getMessage()];
        }
    }

    public function deleteMetodoPago($metodo_id, $usuario_id) {
        try {
            $query = "DELETE FROM metodos_pago WHERE id = :id AND usuario_id = :uid";
            $stmt = $this->conn->prepare($query);
            $stmt->execute([':id' => $metodo_id, ':uid' => $usuario_id]);
            return ["exito" => true, "mensaje" => "Método de pago eliminado correctamente."];
        } catch(PDOException $e) {
            return ["exito" => false, "mensaje" => "Error al eliminar método de pago: " . $e->getMessage()];
        }
    }

    public function setMetodoPagoPredeterminado($metodo_id, $usuario_id) {
        try {
            $this->conn->beginTransaction();
            $this->conn->prepare("UPDATE metodos_pago SET es_predeterminado = 0 WHERE usuario_id = ?")->execute([$usuario_id]);
            $this->conn->prepare("UPDATE metodos_pago SET es_predeterminado = 1 WHERE id = ? AND usuario_id = ?")->execute([$metodo_id, $usuario_id]);
            $this->conn->commit();
            return ["exito" => true, "mensaje" => "Método de pago predeterminado actualizado."];
        } catch(PDOException $e) {
            $this->conn->rollBack();
            return ["exito" => false, "mensaje" => "Error: " . $e->getMessage()];
        }
    }

    // ==========================================
    // 8. HISTORIAL DE PEDIDOS
    // ==========================================

    public function getHistorialPedidos($usuario_id) {
        $query = "SELECT o.id, o.total, o.estado, o.direccion_envio, o.fecha_creacion
                  FROM ordenes o
                  WHERE o.usuario_id = :uid
                  ORDER BY o.fecha_creacion DESC";
        $stmt = $this->conn->prepare($query);
        $stmt->execute([':uid' => $usuario_id]);
        $ordenes = $stmt->fetchAll(PDO::FETCH_ASSOC);
        
        $queryDetalles = "SELECT od.cantidad, od.precio_unitario, p.nombre, p.imagen as imagen 
                          FROM orden_detalles od 
                          JOIN productos p ON od.producto_id = p.id 
                          WHERE od.orden_id = :oid";
        $stmtDetalles = $this->conn->prepare($queryDetalles);
        
        foreach ($ordenes as &$orden) {
            $orden['id_formateado'] = 'SC-' . date('Y', strtotime($orden['fecha_creacion'])) . '-' . str_pad($orden['id'], 5, '0', STR_PAD_LEFT);
            $stmtDetalles->execute([':oid' => $orden['id']]);
            $orden['detalles'] = $stmtDetalles->fetchAll(PDO::FETCH_ASSOC);
        }
        return $ordenes;
    }

    public function cancelarPedido($orden_id, $usuario_id) {
        try {
            $stmt = $this->conn->prepare("UPDATE ordenes SET estado = 'cancelado' WHERE id = ? AND usuario_id = ? AND estado IN ('pendiente', 'pagado')");
            $stmt->execute([$orden_id, $usuario_id]);
            if ($stmt->rowCount() > 0) {
                return ["exito" => true, "mensaje" => "Pedido cancelado exitosamente."];
            } else {
                return ["exito" => false, "mensaje" => "No se pudo cancelar. El envío ya fue despachado o el estado es inválido."];
            }
        } catch(PDOException $e) {
            return ["exito" => false, "mensaje" => "Error al cancelar: " . $e->getMessage()];
        }
    }

    // ==========================================
    // 9. PREFERENCIAS
    // ==========================================

    public function getPreferencias($usuario_id) {
        $query = "SELECT * FROM preferencias_usuario WHERE usuario_id = :uid";
        $stmt = $this->conn->prepare($query);
        $stmt->execute([':uid' => $usuario_id]);
        $result = $stmt->fetch(PDO::FETCH_ASSOC);
        if (!$result) {
            $queryInsert = "INSERT INTO preferencias_usuario (usuario_id) VALUES (:uid)";
            $this->conn->prepare($queryInsert)->execute([':uid' => $usuario_id]);
            $stmt->execute([':uid' => $usuario_id]);
            $result = $stmt->fetch(PDO::FETCH_ASSOC);
        }
        return $result;
    }

    public function updatePreferencias($usuario_id, $datos) {
        try {
            $query = "UPDATE preferencias_usuario SET 
                      idioma = :idioma, moneda = :moneda, zona_horaria = :zona,
                      modo_oscuro = :modo, animaciones = :anim, autoguardado = :auto,
                      perfil_publico = :pub, historial_compras_privado = :hist,
                      cookies_personalizacion = :cook, analisis_datos = :anal,
                      notificaciones_promociones = :promo, notificaciones_nuevos_productos = :nuevos,
                      notificaciones_estado_pedidos = :pedidos, notificaciones_newsletter = :news,
                      notificaciones_mantenimiento = :mant
                      WHERE usuario_id = :uid";
            $stmt = $this->conn->prepare($query);
            $stmt->execute([
                ':idioma' => $datos['idioma'] ?? 'es',
                ':moneda' => $datos['moneda'] ?? 'COP',
                ':zona' => $datos['zona_horaria'] ?? 'America/Bogota',
                ':modo' => $datos['modo_oscuro'] ?? 0,
                ':anim' => $datos['animaciones'] ?? 1,
                ':auto' => $datos['autoguardado'] ?? 1,
                ':pub' => $datos['perfil_publico'] ?? 0,
                ':hist' => $datos['historial_compras_privado'] ?? 1,
                ':cook' => $datos['cookies_personalizacion'] ?? 1,
                ':anal' => $datos['analisis_datos'] ?? 1,
                ':promo' => $datos['notificaciones_promociones'] ?? 1,
                ':nuevos' => $datos['notificaciones_nuevos_productos'] ?? 1,
                ':pedidos' => $datos['notificaciones_estado_pedidos'] ?? 1,
                ':news' => $datos['notificaciones_newsletter'] ?? 0,
                ':mant' => $datos['notificaciones_mantenimiento'] ?? 1,
                ':uid' => $usuario_id
            ]);
            return ["exito" => true, "mensaje" => "Preferencias actualizadas correctamente."];
        } catch(PDOException $e) {
            return ["exito" => false, "mensaje" => "Error al actualizar preferencias: " . $e->getMessage()];
        }
    }

    // ==========================================
    // 10. SEGURIDAD
    // ==========================================

    public function getSeguridad($usuario_id) {
        $query = "SELECT * FROM seguridad_usuario WHERE usuario_id = :uid";
        $stmt = $this->conn->prepare($query);
        $stmt->execute([':uid' => $usuario_id]);
        $result = $stmt->fetch(PDO::FETCH_ASSOC);
        if (!$result) {
            $queryInsert = "INSERT INTO seguridad_usuario (usuario_id) VALUES (:uid)";
            $this->conn->prepare($queryInsert)->execute([':uid' => $usuario_id]);
            $stmt->execute([':uid' => $usuario_id]);
            $result = $stmt->fetch(PDO::FETCH_ASSOC);
        }
        return $result;
    }

    public function cambiarContrasena($usuario_id, $nueva_contrasena) {
        try {
            $hash = password_hash($nueva_contrasena, PASSWORD_BCRYPT);
            $query = "UPDATE usuarios SET contrasena = :hash WHERE id = :uid";
            $this->conn->prepare($query)->execute([':hash' => $hash, ':uid' => $usuario_id]);
            
            $query2 = "UPDATE seguridad_usuario SET ultimo_cambio_contrasena = CURRENT_TIMESTAMP WHERE usuario_id = :uid";
            $this->conn->prepare($query2)->execute([':uid' => $usuario_id]);
            
            return ["exito" => true, "mensaje" => "Contraseña actualizada correctamente."];
        } catch(PDOException $e) {
            return ["exito" => false, "mensaje" => "Error al cambiar contraseña: " . $e->getMessage()];
        }
    }

    public function eliminarCuenta($usuario_id) {
        try {
            // El motor InnoDB se encarga de usar DELETE ON CASCADE donde sea necesario,
            // por lo que eliminando al usuario se borran sus datos asociados en las demás tablas.
            $query = "DELETE FROM usuarios WHERE id = :uid";
            $stmt = $this->conn->prepare($query);
            $stmt->execute([':uid' => $usuario_id]);
            return ["exito" => true, "mensaje" => "Cuenta eliminada correctamente."];
        } catch(PDOException $e) {
            return ["exito" => false, "mensaje" => "Error al eliminar cuenta: " . $e->getMessage()];
        }
    }

    // ==========================================
    // 11. SESIONES
    // ==========================================

    public function getSesionesActivas($usuario_id) {
        $query = "SELECT id, dispositivo, ubicacion, ip_address, ultimo_acceso, fecha_creacion
                  FROM sesiones_usuario WHERE usuario_id = :uid AND es_activa = 1 ORDER BY ultimo_acceso DESC";
        $stmt = $this->conn->prepare($query);
        $stmt->execute([':uid' => $usuario_id]);
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }

    public function cerrarSesionRemota($sesion_id, $usuario_id) {
        try {
            $query = "UPDATE sesiones_usuario SET es_activa = 0 WHERE id = :id AND usuario_id = :uid";
            $stmt = $this->conn->prepare($query);
            $stmt->execute([':id' => $sesion_id, ':uid' => $usuario_id]);
            return ["exito" => true, "mensaje" => "Sesión cerrada correctamente."];
        } catch(PDOException $e) {
            return ["exito" => false, "mensaje" => "Error al cerrar sesión: " . $e->getMessage()];
        }
    }

    public function registrarSesion($usuario_id, $session_id, $ip, $user_agent, $dispositivo, $ubicacion) {
        $query = "INSERT INTO sesiones_usuario (usuario_id, session_id, ip_address, user_agent, dispositivo, ubicacion)
                  VALUES (:uid, :sid, :ip, :ua, :disp, :ubic)
                  ON DUPLICATE KEY UPDATE ultimo_acceso = CURRENT_TIMESTAMP, ip_address = :ip, es_activa = 1";
        $stmt = $this->conn->prepare($query);
        $stmt->execute([
            ':uid' => $usuario_id,
            ':sid' => $session_id,
            ':ip' => $ip,
            ':ua' => substr($user_agent, 0, 500),
            ':disp' => $dispositivo,
            ':ubic' => $ubicacion
        ]);
    }

    public function logoutSesion($session_id) {
        try {
            $query = "UPDATE sesiones_usuario SET es_activa = 0 WHERE session_id = :sid";
            $this->conn->prepare($query)->execute([':sid' => $session_id]);
            session_destroy();
            return ["exito" => true];
        } catch(PDOException $e) {
            return ["exito" => false, "mensaje" => $e->getMessage()];
        }
    }
}
?>
