<?php
require_once 'backend/conexion.php';

try {
    $db = new Conexion();
    $conn = $db->getConnection();
    
    // DROP the constraints so ANY string ID from javascript works perfectly!
    $conn->exec("ALTER TABLE carrito DROP FOREIGN KEY carrito_ibfk_2;");
    $conn->exec("ALTER TABLE lista_deseos DROP FOREIGN KEY lista_deseos_ibfk_2;");
    $conn->exec("ALTER TABLE orden_detalles DROP FOREIGN KEY orden_detalles_ibfk_2;");
    
    echo "¡Listo! Constraints removidos definitivamente.";
} catch (Exception $e) {
    if (strpos($e->getMessage(), "check that column/key exists") !== false) {
        echo "Las llaves ya habían sido borradas, todo está perfecto.";
    } else {
        echo "Error: " . $e->getMessage();
    }
}
?>
