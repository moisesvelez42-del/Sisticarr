<?php
// Configurar cookie de sesión ANTES de session_start() para que funcione en toda la web
ini_set('session.cookie_httponly', 1);
ini_set('session.cookie_secure', 0);
ini_set('session.cookie_samesite', 'Lax');
ini_set('session.cookie_lifetime', 86400);
ini_set('session.cookie_path', '/');

session_start();
header('Content-Type: application/json');
require_once 'api.php';

try {
    $api = new SistiCarrAPI();

    $input = $_POST;
    if (empty($input)) {
        $input = json_decode(file_get_contents('php://input'), true);
    }
    
    // Session fallback: if PHP session cookie was lost during navigation,
    // restore the session using the userId sent from sessionStorage
    if (!isset($_SESSION['usuario_id']) && !empty($input['_uid_fallback'])) {
        $uid = intval($input['_uid_fallback']);
        if ($uid > 0) {
            $_SESSION['usuario_id'] = $uid;
            // Intentar restaurar el nombre del usuario desde la BD
            try {
                require_once 'conexion.php';
                $db = new Conexion();
                $pdo = $db->getConnection();
                $stmt = $pdo->prepare("SELECT primer_nombre FROM usuarios WHERE id = ?");
                $stmt->execute([$uid]);
                $row = $stmt->fetch(PDO::FETCH_ASSOC);
                if ($row) {
                    $_SESSION['usuario_nombre'] = $row['primer_nombre'];
                }
            } catch (Exception $e) {
                // Silenciar error de restauración
            }
        }
    }
    
    if (!isset($input['action'])) {
        echo json_encode(["exito" => false, "mensaje" => "Acción no especificada."]);
        exit;
    }
    $action = $input['action'];

    switch ($action) {
        case 'register':
            $resultado = $api->registrarUsuario($input);
            if ($resultado['exito']) {
                $loginRes = $api->loginUsuario($input['correo'], $input['contraseña'] ?? $input['contrasena']);
                if ($loginRes['exito'] && isset($loginRes['usuario'])) {
                    $_SESSION['usuario_id'] = $loginRes['usuario']['id'];
                    $_SESSION['usuario_nombre'] = $loginRes['usuario']['primer_nombre'];
                    // Incluir usuario en la respuesta para JavaScript
                    $resultado['usuario'] = $loginRes['usuario'];
                }
            }
            echo json_encode($resultado);
            break;

        case 'login':
            $correo = $input['correo'] ?? '';
            $pwd = $input['contrasena'] ?? '';
            $resultado = $api->loginUsuario($correo, $pwd);
            if ($resultado['exito'] && isset($resultado['usuario'])) {
                $_SESSION['usuario_id'] = $resultado['usuario']['id'];
                $_SESSION['usuario_nombre'] = $resultado['usuario']['primer_nombre'];
                // Include nombre so JS can update UI without reloading
                $resultado['nombre'] = $resultado['usuario']['primer_nombre'];
            }
            echo json_encode($resultado);
            break;

        case 'logout':
            session_destroy();
            echo json_encode(["exito" => true, "mensaje" => "Sesión cerrada"]);
            break;

        case 'check_session':
            if (isset($_SESSION['usuario_id'])) {
                // Include cart/wish count
                $cartItems = $api->obtenerCarrito($_SESSION['usuario_id']);
                $wishItems = $api->obtenerListaDeseos($_SESSION['usuario_id']);

                echo json_encode([
                    "exito" => true,
                    "usuario_id" => $_SESSION['usuario_id'],
                    "nombre" => $_SESSION['usuario_nombre'],
                    "cart_count" => array_sum(array_column($cartItems, 'cantidad')),
                    "wish_count" => count($wishItems)
                ]);
            }
            else {
                echo json_encode(["exito" => false]);
            }
            break;

        // --- CARRITO ---
        case 'get_cart':
            if (!isset($_SESSION['usuario_id'])) {
                echo json_encode(["exito" => false, "items" => [], "mensaje" => "No has iniciado sesión"]);
                exit;
            }
            $items = $api->obtenerCarrito($_SESSION['usuario_id']);
            echo json_encode(["exito" => true, "items" => $items]);
            break;

        case 'add_cart':
            if (!isset($_SESSION['usuario_id'])) {
                echo json_encode(["exito" => false, "mensaje" => "Debes iniciar sesión para comprar"]);
                exit;
            }
            $producto_id = trim($input['producto_id'] ?? '');
            // Validar formato: letras, números y guiones (ej: rep-001, car1-001, pin-001)
            if (empty($producto_id) || !preg_match('/^[a-z0-9\-]+$/i', $producto_id)) {
                echo json_encode(["exito" => false, "mensaje" => "ID de producto inválido."]);
                exit;
            }
            $cantidad = max(1, intval($input['cantidad'] ?? 1));
            if ($api->agregarAlCarrito($_SESSION['usuario_id'], $producto_id, $cantidad)) {
                echo json_encode(["exito" => true, "mensaje" => "Producto agregado al carrito."]);
            }
            else {
                echo json_encode(["exito" => false, "mensaje" => "Error de base de datos."]);
            }
            break;

        case 'update_cart':
            if (!isset($_SESSION['usuario_id']))
                exit;
            $producto_id = $input['producto_id'];
            $cantidad = $input['cantidad'];
            $api->actualizarCantidadCarrito($_SESSION['usuario_id'], $producto_id, $cantidad);
            echo json_encode(["exito" => true]);
            break;

        case 'remove_cart':
            if (!isset($_SESSION['usuario_id']))
                exit;
            $producto_id = $input['producto_id'];
            if ($api->eliminarDelCarrito($_SESSION['usuario_id'], $producto_id)) {
                echo json_encode(["exito" => true]);
            }
            break;

        case 'clear_cart':
            if (!isset($_SESSION['usuario_id']))
                exit;
            $api->vaciarCarrito($_SESSION['usuario_id']);
            echo json_encode(["exito" => true]);
            break;

        case 'process_checkout':
        case 'procesar_checkout':
            if (!isset($_SESSION['usuario_id']))
                exit;
            $total = $input['total'] ?? 0;
            $direccion_id = intval($input['direccion_id'] ?? 0);
            $metodo_pago_id = intval($input['metodo_pago_id'] ?? 0);
            if ($direccion_id <= 0 || $metodo_pago_id <= 0) {
                echo json_encode(["exito" => false, "mensaje" => "Debe seleccionar una dirección y un método de pago validos."]);
                exit;
            }
            $res = $api->procesarCheckout($_SESSION['usuario_id'], $direccion_id, $metodo_pago_id, $total);
            echo json_encode($res);
            break;

        // --- WISHLIST ---
        case 'get_wishlist':
            if (!isset($_SESSION['usuario_id'])) {
                echo json_encode(["exito" => false, "items" => []]);
                exit;
            }
            $items = $api->obtenerListaDeseos($_SESSION['usuario_id']);
            echo json_encode(["exito" => true, "items" => $items]);
            break;

        case 'add_wishlist':
            if (!isset($_SESSION['usuario_id'])) {
                echo json_encode(["exito" => false, "mensaje" => "Debes iniciar sesión para añadir a favoritos"]);
                exit;
            }
            $producto_id = trim($input['producto_id'] ?? '');
            if (empty($producto_id) || !preg_match('/^[a-z0-9\-]+$/i', $producto_id)) {
                echo json_encode(["exito" => false, "mensaje" => "ID de producto inválido."]);
                exit;
            }
            if ($api->agregarListaDeseos($_SESSION['usuario_id'], $producto_id)) {
                echo json_encode(["exito" => true, "mensaje" => "Agregado a la lista de deseos."]);
            }
            break;

        case 'remove_wishlist':
            if (!isset($_SESSION['usuario_id']))
                exit;
            $producto_id = $input['producto_id'];
            $api->eliminarListaDeseos($_SESSION['usuario_id'], $producto_id);
            echo json_encode(["exito" => true, "mensaje" => "Eliminado de la lista de deseos."]);
            break;

        case 'clear_wishlist':
            if (!isset($_SESSION['usuario_id'])) {
                echo json_encode(["exito" => false, "mensaje" => "No has iniciado sesión."]);
                exit;
            }
            $api->vaciarListaDeseos($_SESSION['usuario_id']);
            echo json_encode(["exito" => true, "mensaje" => "Lista de deseos vaciada."]);
            break;

        case 'get_usuario_logueado':
            if (!isset($_SESSION['usuario_id'])) {
                error_log("get_usuario_logueado: No hay usuario_id en sesión. _uid_fallback=" . ($input['_uid_fallback'] ?? 'none'));
                echo json_encode(["exito" => false, "mensaje" => "No has iniciado sesión."]);
                exit;
            }            try {
                error_log("get_usuario_logueado: Buscando usuario_id=" . $_SESSION['usuario_id']);
                $usuario = $api->getUsuarioLogueado($_SESSION['usuario_id']);
                if ($usuario) {
                    error_log("get_usuario_logueado: Usuario encontrado: " . json_encode($usuario));
                    echo json_encode(["exito" => true, "usuario" => $usuario]);
                } else {
                    error_log("get_usuario_logueado: Usuario no encontrado en BD");
                    echo json_encode(["exito" => false, "mensaje" => "Usuario no encontrado en la base de datos."]);
                }
            } catch (Exception $e) {
                error_log("get_usuario_logueado: Error SQL: " . $e->getMessage());
                echo json_encode(["exito" => false, "mensaje" => "Error SQL: " . $e->getMessage()]);
            }
            break;

        case 'update_perfil':
            if (!isset($_SESSION['usuario_id'])) {
                echo json_encode(["exito" => false, "mensaje" => "No has iniciado sesión."]);
                exit;
            }
            $resultado = $api->updatePerfil($_SESSION['usuario_id'], $input);
            echo json_encode($resultado);
            break;

        case 'get_direcciones_usuario':
        case 'get_direcciones':
            if (!isset($_SESSION['usuario_id'])) {
                echo json_encode(["exito" => false, "direcciones" => [], "mensaje" => "No has iniciado sesión."]);
                exit;
            }
            $direcciones = $api->getDirecciones($_SESSION['usuario_id']);
            echo json_encode(["exito" => true, "direcciones" => $direcciones]);
            break;

        case 'add_direccion':
            if (!isset($_SESSION['usuario_id'])) {
                echo json_encode(["exito" => false, "mensaje" => "No has iniciado sesión."]);
                exit;
            }
            $resultado = $api->addDireccion($_SESSION['usuario_id'], $input);
            echo json_encode($resultado);
            break;

        case 'update_direccion':
            if (!isset($_SESSION['usuario_id'])) {
                echo json_encode(["exito" => false, "mensaje" => "No has iniciado sesión."]);
                exit;
            }
            $id = intval($input['id'] ?? 0);
            if ($id <= 0) {
                echo json_encode(["exito" => false, "mensaje" => "ID de dirección inválido."]);
                exit;
            }
            $resultado = $api->updateDireccion($id, $_SESSION['usuario_id'], $input);
            echo json_encode($resultado);
            break;

        case 'delete_direccion':
            if (!isset($_SESSION['usuario_id'])) {
                echo json_encode(["exito" => false, "mensaje" => "No has iniciado sesión."]);
                exit;
            }
            $id = intval($input['id'] ?? 0);
            if ($id <= 0) {
                echo json_encode(["exito" => false, "mensaje" => "ID de dirección inválido."]);
                exit;
            }
            $resultado = $api->deleteDireccion($id, $_SESSION['usuario_id']);
            echo json_encode($resultado);
            break;

        case 'set_direccion_predeterminada':
            if (!isset($_SESSION['usuario_id'])) {
                echo json_encode(["exito" => false, "mensaje" => "No has iniciado sesión."]);
                exit;
            }
            $id = intval($input['id'] ?? 0);
            if ($id <= 0) {
                echo json_encode(["exito" => false, "mensaje" => "ID de dirección inválido."]);
                exit;
            }
            $resultado = $api->setDireccionPredeterminada($id, $_SESSION['usuario_id']);
            echo json_encode($resultado);
            break;

        case 'get_metodos_pago_usuario':
        case 'get_metodos_pago':
            if (!isset($_SESSION['usuario_id'])) {
                echo json_encode(["exito" => false, "metodos" => [], "mensaje" => "No has iniciado sesión."]);
                exit;
            }
            $metodos = $api->getMetodosPago($_SESSION['usuario_id']);
            echo json_encode(["exito" => true, "metodos" => $metodos]);
            break;

        case 'add_metodo_pago':
            if (!isset($_SESSION['usuario_id'])) {
                echo json_encode(["exito" => false, "mensaje" => "No has iniciado sesión."]);
                exit;
            }
            $resultado = $api->addMetodoPago($_SESSION['usuario_id'], $input);
            echo json_encode($resultado);
            break;

        case 'delete_metodo_pago':
            if (!isset($_SESSION['usuario_id'])) {
                echo json_encode(["exito" => false, "mensaje" => "No has iniciado sesión."]);
                exit;
            }
            $id = intval($input['id'] ?? 0);
            if ($id <= 0) {
                echo json_encode(["exito" => false, "mensaje" => "ID de método inválido."]);
                exit;
            }
            $resultado = $api->deleteMetodoPago($id, $_SESSION['usuario_id']);
            echo json_encode($resultado);
            break;

        case 'set_metodo_pago_predeterminado':
            if (!isset($_SESSION['usuario_id'])) {
                echo json_encode(["exito" => false, "mensaje" => "No has iniciado sesión."]);
                exit;
            }
            $id = intval($input['id'] ?? 0);
            if ($id <= 0) {
                echo json_encode(["exito" => false, "mensaje" => "ID de método inválido."]);
                exit;
            }
            $resultado = $api->setMetodoPagoPredeterminado($id, $_SESSION['usuario_id']);
            echo json_encode($resultado);
            break;

        case 'get_historial_pedidos':
            if (!isset($_SESSION['usuario_id'])) {
                echo json_encode(["exito" => false, "pedidos" => [], "mensaje" => "No has iniciado sesión."]);
                exit;
            }
            $pedidos = $api->getHistorialPedidos($_SESSION['usuario_id']);
            echo json_encode(["exito" => true, "pedidos" => $pedidos]);
            break;

        case 'cancelar_pedido':
            if (!isset($_SESSION['usuario_id'])) {
                echo json_encode(["exito" => false, "mensaje" => "No has iniciado sesión."]);
                exit;
            }
            $id = intval($input['id'] ?? 0);
            $resultado = $api->cancelarPedido($id, $_SESSION['usuario_id']);
            echo json_encode($resultado);
            break;

        case 'get_preferencias':
            if (!isset($_SESSION['usuario_id'])) {
                echo json_encode(["exito" => false, "preferencias" => null, "mensaje" => "No has iniciado sesión."]);
                exit;
            }
            $preferencias = $api->getPreferencias($_SESSION['usuario_id']);
            echo json_encode(["exito" => true, "preferencias" => $preferencias]);
            break;

        case 'update_preferencias':
            if (!isset($_SESSION['usuario_id'])) {
                echo json_encode(["exito" => false, "mensaje" => "No has iniciado sesión."]);
                exit;
            }
            $resultado = $api->updatePreferencias($_SESSION['usuario_id'], $input);
            echo json_encode($resultado);
            break;

        case 'get_seguridad':
            if (!isset($_SESSION['usuario_id'])) {
                echo json_encode(["exito" => false, "seguridad" => null, "mensaje" => "No has iniciado sesión."]);
                exit;
            }
            $seguridad = $api->getSeguridad($_SESSION['usuario_id']);
            echo json_encode(["exito" => true, "seguridad" => $seguridad]);
            break;

        case 'cambiar_contrasena':
            if (!isset($_SESSION['usuario_id'])) {
                echo json_encode(["exito" => false, "mensaje" => "No has iniciado sesión."]);
                exit;
            }
            $nueva = $input['nueva_contrasena'] ?? '';
            if (strlen($nueva) < 8) {
                echo json_encode(["exito" => false, "mensaje" => "La contraseña debe tener al menos 8 caracteres."]);
                exit;
            }
            $resultado = $api->cambiarContrasena($_SESSION['usuario_id'], $nueva);
            echo json_encode($resultado);
            break;

        case 'eliminar_cuenta':
            if (!isset($_SESSION['usuario_id'])) {
                echo json_encode(["exito" => false, "mensaje" => "No has iniciado sesión."]);
                exit;
            }
            $resultado = $api->eliminarCuenta($_SESSION['usuario_id']);
            if ($resultado['exito']) {
                session_destroy();
            }
            echo json_encode($resultado);
            break;

        case 'get_sesiones_activas':
            if (!isset($_SESSION['usuario_id'])) {
                echo json_encode(["exito" => false, "sesiones" => [], "mensaje" => "No has iniciado sesión."]);
                exit;
            }
            $sesiones = $api->getSesionesActivas($_SESSION['usuario_id']);
            echo json_encode(["exito" => true, "sesiones" => $sesiones]);
            break;

        case 'cerrar_sesion_remota':
            if (!isset($_SESSION['usuario_id'])) {
                echo json_encode(["exito" => false, "mensaje" => "No has iniciado sesión."]);
                exit;
            }
            $id = intval($input['id'] ?? 0);
            if ($id <= 0) {
                echo json_encode(["exito" => false, "mensaje" => "ID de sesión inválido."]);
                exit;
            }
            $resultado = $api->cerrarSesionRemota($id, $_SESSION['usuario_id']);
            echo json_encode($resultado);
            break;

        default:
            echo json_encode(["exito" => false, "mensaje" => "Ruta desconocida."]);
            break;
    }
}
catch (Exception $e) {
    die(json_encode(["exito" => false, "mensaje" => "Error interno PHP: " . $e->getMessage()]));
}
?>