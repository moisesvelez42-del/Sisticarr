<?php
require_once 'backend/conexion.php';

try {
    $db = new Conexion();
    $conn = $db->getConnection();
    
    // Add Foreign Keys back
    $conn->exec("ALTER TABLE carrito ADD CONSTRAINT carrito_ibfk_2 FOREIGN KEY (producto_id) REFERENCES productos(id) ON DELETE CASCADE;");
    $conn->exec("ALTER TABLE lista_deseos ADD CONSTRAINT lista_deseos_ibfk_2 FOREIGN KEY (producto_id) REFERENCES productos(id) ON DELETE CASCADE;");
    $conn->exec("ALTER TABLE orden_detalles ADD CONSTRAINT orden_detalles_ibfk_2 FOREIGN KEY (producto_id) REFERENCES productos(id) ON DELETE CASCADE;");
    
    echo "¡Foreign keys restaurados correctamente!";
} catch (Exception $e) {
    if (strpos($e->getMessage(), "Duplicate key") !== false) {
        echo "Las llaves ya existían.";
    } else {
        echo "Error restaurando: " . $e->getMessage();
    }
}
?>
