<?php
// Put private production values in config.local.php or server environment variables.
$localConfig = __DIR__ . '/config.local.php';
if (is_file($localConfig)) {
    require_once $localConfig;
}

$configDefaults = [
    'DB_HOST' => 'localhost',
    'DB_NAME' => '',
    'DB_USER' => '',
    'DB_PASS' => '',
    'ADMIN_USER' => '',
    'ADMIN_PASSWORD_HASH' => '',
    'WHATSAPP' => '5564999896112',
    'META_PIXEL_ID' => '2844263302619726',
    'META_CAPI_ACCESS_TOKEN' => '',
    'META_GRAPH_API_VERSION' => 'v26.0',
];
foreach ($configDefaults as $key => $value) {
    if (!defined($key)) {
        $environmentValue = getenv($key);
        define($key, $environmentValue === false ? $value : $environmentValue);
    }
}

function db() {
    static $pdo = null;
    if ($pdo === null) {
        $pdo = new PDO(
            'mysql:host='.DB_HOST.';dbname='.DB_NAME.';charset=utf8mb4',
            DB_USER, DB_PASS,
            [PDO::ATTR_ERRMODE=>PDO::ERRMODE_EXCEPTION, PDO::ATTR_DEFAULT_FETCH_MODE=>PDO::FETCH_ASSOC]
        );
    }
    return $pdo;
}
function json_response($data, $status=200) {
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode($data, JSON_UNESCAPED_UNICODE);
    exit;
}
function require_admin() {
    session_start();
    if (empty($_SESSION['admin_authenticated'])) json_response(['success'=>false,'message'=>'Não autorizado.'],401);
}
function clean($v) { return trim((string)($v ?? '')); }
?>