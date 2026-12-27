<?php
require_once __DIR__ . '/../config/db.php';

$stmt = $pdo->query("
    SELECT p.*, pg.fb_page_id, pg.access_token
    FROM posts p
    JOIN pages pg ON pg.id = p.page_id
    WHERE p.status = 'scheduled' AND p.scheduled_at <= NOW()
");
$duePosts = $stmt->fetchAll(PDO::FETCH_ASSOC);

foreach ($duePosts as $post) {
    $url = "https://graph.facebook.com/v19.0/{$post['fb_page_id']}/feed";
    $ch = curl_init($url);
    curl_setopt($ch, CURLOPT_POST, true);
    curl_setopt($ch, CURLOPT_POSTFIELDS, http_build_query([
        'message' => $post['content'],
        'access_token' => $post['access_token']
    ]));
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    $response = curl_exec($ch);
    $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    curl_close($ch);

    $result = json_decode($response, true);
    if ($httpCode === 200 && isset($result['id'])) {
        $upd = $pdo->prepare("UPDATE posts SET status = 'published', fb_post_id = ? WHERE id = ?");
        $upd->execute([$result['id'], $post['id']]);
    } else {
        $upd = $pdo->prepare("UPDATE posts SET status = 'failed' WHERE id = ?");
        $upd->execute([$post['id']]);
    }
}
