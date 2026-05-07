<?php
require_once 'backend/conexion.php';

try {
    $db = new Conexion();
    $conn = $db->getConnection();
    
    // First, remove the foreign keys attached to producto_id
    $conn->exec("ALTER TABLE orden_detalles DROP FOREIGN KEY orden_detalles_ibfk_2;");
    $conn->exec("ALTER TABLE carrito DROP FOREIGN KEY carrito_ibfk_2;");
    $conn->exec("ALTER TABLE lista_deseos DROP FOREIGN KEY lista_deseos_ibfk_2;");
    
    // Now, alter the column types to VARCHAR(50)
    $conn->exec("ALTER TABLE orden_detalles MODIFY producto_id VARCHAR(50) NOT NULL;");
    $conn->exec("ALTER TABLE carrito MODIFY producto_id VARCHAR(50) NOT NULL;");
    $conn->exec("ALTER TABLE lista_deseos MODIFY producto_id VARCHAR(50) NOT NULL;");
    
    // Finally, drop the old productos table and recreate it with VARCHAR id
    $conn->exec("DROP TABLE productos;");
    
    $conn->exec("CREATE TABLE productos (
        id VARCHAR(50) PRIMARY KEY,
        categoria_id INT,
        nombre VARCHAR(150),
        descripcion TEXT,
        precio DECIMAL(10,2),
        stock INT DEFAULT 10,
        imagen VARCHAR(255),
        creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );");
    
    // Add Foreign Keys back
    $conn->exec("ALTER TABLE carrito ADD CONSTRAINT carrito_ibfk_2 FOREIGN KEY (producto_id) REFERENCES productos(id) ON DELETE CASCADE;");
    $conn->exec("ALTER TABLE lista_deseos ADD CONSTRAINT lista_deseos_ibfk_2 FOREIGN KEY (producto_id) REFERENCES productos(id) ON DELETE CASCADE;");
    $conn->exec("ALTER TABLE orden_detalles ADD CONSTRAINT orden_detalles_ibfk_2 FOREIGN KEY (producto_id) REFERENCES productos(id) ON DELETE CASCADE;");

    // Let's insert a couple of the dummy products to avoid errors and support cart joins
    $productos = [
        ['car1-001', 'Toyota Corolla GR-S 2025', 89900000, '../assets/images/carnuevos/Corolla.png'],
        ['rep-001', 'Pastillas de Freno PerforMax Pro', 89900, '../assets/images/repuestos/pastillasF.png'],
        ['rep-003', 'Amortiguadores Monroe Reflex', 198000, '../assets/images/repuestos/Amortiguadores.png'],
        ['rep-004', 'Batería Willard 90 Amp AGM', 342000, '../assets/images/repuestos/bateria.png'],
        ['rep-005', 'Kit Filtros Completo', 124650, '../assets/images/repuestos/kitF.png']
    ];
    
    $stmt = $conn->prepare("INSERT IGNORE INTO productos (id, nombre, precio, imagen) VALUES (?, ?, ?, ?)");
    foreach($productos as $p) {
        $stmt->execute($p);
    }
    
    echo "Done resolving DB mismatches!";
} catch (Exception $e) {
    echo "Error: " . $e->getMessage();
}
?>
