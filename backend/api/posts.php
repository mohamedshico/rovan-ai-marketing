<?php
require_once __DIR__ . '/../config/db.php';

$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'GET') {
    $stmt = $pdo->query("SELECT p.*, pg.name AS page_name FROM posts p LEFT JOIN pages pg ON pg.id = p.page_id ORDER BY p.id DESC");
    echo json_encode($stmt->fetchAll(PDO::FETCH_ASSOC));
    exit;
}

if ($method === 'POST') {
    $data = json_decode(file_get_contents("php://input"), true);
    $stmt = $pdo->prepare("INSERT INTO posts (page_id, idea, content, scheduled_at, status) VALUES (?, ?, ?, ?, ?)");
    $stmt->execute([
        $data['page_id'],
        $data['idea'] ?? '',
        $data['content'] ?? '',
        str_replace('T', ' ', $data['scheduled_at']),
        $data['status'] ?? 'draft'
    ]);
    echo json_encode(["id" => $pdo->lastInsertId()]);
    exit;
}

if ($method === 'PUT') {
    $id = intval($_GET['id'] ?? 0);
    $data = json_decode(file_get_contents("php://input"), true);
    if (isset($data['status'])) {
        $stmt = $pdo->prepare("UPDATE posts SET status = ? WHERE id = ?");
        $stmt->execute([$data['status'], $id]);
    }
    echo json_encode(["updated" => true]);
    exit;
}

if ($method === 'DELETE') {
    $id = intval($_GET['id'] ?? 0);
    $stmt = $pdo->prepare("DELETE FROM posts WHERE id = ?");
    $stmt->execute([$id]);
    echo json_encode(["deleted" => true]);
    exit;
}
