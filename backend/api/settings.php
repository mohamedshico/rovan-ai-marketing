<?php
require_once __DIR__ . '/../config/db.php';

$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'GET') {
    $stmt = $pdo->query("SELECT site_name, site_password, ai_api_key, default_publish_time FROM settings WHERE id = 1");
    echo json_encode($stmt->fetch(PDO::FETCH_ASSOC) ?: new stdClass());
    exit;
}

if ($method === 'POST') {
    $data = json_decode(file_get_contents("php://input"), true);
    $stmt = $pdo->prepare("UPDATE settings SET site_name = ?, site_password = ?, ai_api_key = ?, default_publish_time = ? WHERE id = 1");
    $stmt->execute([
        $data['site_name'] ?? 'ROVAN AI Marketing',
        $data['site_password'] ?? '',
        $data['ai_api_key'] ?? '',
        $data['default_publish_time'] ?? '14:00'
    ]);
    echo json_encode(["saved" => true]);
    exit;
}
