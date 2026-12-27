<?php
require_once __DIR__ . '/../config/db.php';

$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'GET') {
    $stmt = $pdo->query("SELECT * FROM pages ORDER BY id DESC");
    echo json_encode($stmt->fetchAll(PDO::FETCH_ASSOC));
    exit;
}

if ($method === 'POST') {
    $data = json_decode(file_get_contents("php://input"), true);
    $stmt = $pdo->prepare("INSERT INTO pages (name, fb_page_id, access_token, active) VALUES (?, ?, ?, ?)");
    $stmt->execute([
        $data['name'] ?? '',
        $data['fb_page_id'] ?? '',
        $data['access_token'] ?? '',
        !empty($data['active']) ? 1 : 0
    ]);
    echo json_encode(["id" => $pdo->lastInsertId()]);
    exit;
}
