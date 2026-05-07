<?php
require_once 'backend/conexion.php';

try {
    $db = new Conexion();
    $conn = $db->getConnection();
    
    // Read the generated SQL file
    $sql = file_get_contents('import.sql');
    
    // Execute the SQL imports
    $conn->exec($sql);
    
    echo "¡Productos importados correctamente a MySQL!";
} catch (Exception $e) {
    echo "Error importando: " . $e->getMessage();
}
?>
