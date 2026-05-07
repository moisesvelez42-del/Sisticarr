<?php
// Archivo: backend/conexion.php
// NOTA: La sesión se inicia en router.php, no aquí

class Conexion {
    // Configuración de la base de datos MySQL
    private $host = "localhost";
    private $db_name = "sisticarr_db";
    private $username = "root";  
    private $password = "moises98";      
    public $conn;

    /**
     * Establecer conexión con la Base de datos usando PDO.
     */
    public function getConnection() {
        $this->conn = null;
        try {
            $this->conn = new PDO("mysql:host=" . $this->host . ";dbname=" . $this->db_name . ";charset=utf8", $this->username, $this->password);
            
            // Configurar PDO para que lanze excepciones ante errores SQL
            $this->conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
        } catch(PDOException $exception) {
            die(json_encode(["exito" => false, "mensaje" => "Error de conexión a BD: " . $exception->getMessage()]));
        }
        return $this->conn;
    }
}
?>
