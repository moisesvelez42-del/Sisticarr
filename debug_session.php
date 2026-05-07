<?php
ini_set('session.cookie_httponly', 0);
ini_set('session.cookie_secure', 0);
ini_set('session.cookie_samesite', 'Lax');
ini_set('session.cookie_lifetime', 86400);
ini_set('session.cookie_path', '/');

session_start();

header('Content-Type: application/json');

$action = $_GET['action'] ?? 'check';

if ($action === 'set') {
    $_SESSION['test_user'] = 'luis';
    echo json_encode([
        'action' => 'set',
        'session_id' => session_id(),
        'session_data' => $_SESSION,
        'cookie_header' => headers_sent() ? 'already sent' : 'pending'
    ]);
} else {
    echo json_encode([
        'action' => 'check',
        'session_id' => session_id(),
        'session_data' => $_SESSION,
        'cookie_in_request' => isset($_COOKIE[session_name()]) ? $_COOKIE[session_name()] : 'NO COOKIE SENT'
    ]);
}
?>
