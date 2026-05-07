<?php
// Script para corregir la tabla usuarios - hacer edad opcional
require_once 'conexion.php';

try {
    $database = new Conexion();
    $conn = $database->getConnection();
    
    // Hacer el campo edad opcional (puede ser NULL)
    $sql = "ALTER TABLE usuarios MODIFY edad INT NULL";
    $conn->exec($sql);
    
    echo "✅ Tabla corregida exitosamente. El campo 'edad' ahora es opcional.\n";
    echo "Puedes crear cuentas nuevas sin problemas.\n";
    
} catch(PDOException $e) {
    echo "❌ Error: " . $e->getMessage() . "\n";
    echo "Si el campo 'edad' no existe, ignora este error.\n";
}
?>
