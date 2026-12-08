<?php
function meta_capi_send_lead(array $data): void {
    if (!defined('META_PIXEL_ID') || !defined('META_CAPI_ACCESS_TOKEN') ||
        META_PIXEL_ID === '' || META_CAPI_ACCESS_TOKEN === '' || !function_exists('curl_init')) return;

    $normalize = static function ($v): string { return mb_strtolower(trim((string)$v), 'UTF-8'); };
    $hash = static function ($v) use ($normalize): ?string {
        $v = $normalize($v);
        return $v === '' ? null : hash('sha256', $v);
    };

    $phone = preg_replace('/\D+/', '', (string)($data['telefone'] ?? ''));
    if ($phone !== '' && strpos($phone, '55') !== 0) $phone = '55' . $phone;

    $userData = [
        'client_ip_address' => $_SERVER['REMOTE_ADDR'] ?? '',
        'client_user_agent' => $_SERVER['HTTP_USER_AGENT'] ?? ''
    ];
    $emailHash = $hash($data['email'] ?? '');
    $phoneHash = $hash($phone);
    if ($emailHash) $userData['em'] = [$emailHash];
    if ($phoneHash) $userData['ph'] = [$phoneHash];

    $fbp = trim((string)($data['fbp'] ?? ''));
    $fbc = trim((string)($data['fbc'] ?? ''));
    if ($fbp !== '') $userData['fbp'] = $fbp;
    if ($fbc !== '') $userData['fbc'] = $fbc;

    $eventId = preg_replace('/[^A-Za-z0-9_.:-]/', '', (string)($data['meta_event_id'] ?? ''));
    if ($eventId === '') $eventId = 'lead_' . bin2hex(random_bytes(12));

    $sourceUrl = (string)($data['event_source_url'] ?? '');
    if (!filter_var($sourceUrl, FILTER_VALIDATE_URL) ||
        !in_array(parse_url($sourceUrl, PHP_URL_SCHEME), ['http', 'https'], true)) $sourceUrl = '';

    $event = [
        'event_name' => 'Lead',
        'event_time' => time(),
        'event_id' => $eventId,
        'action_source' => 'website',
        'user_data' => $userData,
        'custom_data' => [
            'currency' => 'BRL',
            'value' => (float)($data['total'] ?? 0),
            'content_ids' => [(string)($data['produto_id'] ?? '')],
            'content_name' => (string)($data['produto_nome'] ?? ''),
            'content_type' => 'product',
            'order_code' => (string)($data['codigo'] ?? '')
        ]
    ];
    if ($sourceUrl !== '') $event['event_source_url'] = $sourceUrl;

    $payload = json_encode(['data' => [$event]], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    if ($payload === false) return;

    $url = 'https://graph.facebook.com/' . META_GRAPH_API_VERSION . '/' .
        rawurlencode(META_PIXEL_ID) . '/events?access_token=' . rawurlencode(META_CAPI_ACCESS_TOKEN);
    $ch = curl_init($url);
    curl_setopt_array($ch, [
        CURLOPT_POST => true, CURLOPT_POSTFIELDS => $payload,
        CURLOPT_HTTPHEADER => ['Content-Type: application/json'],
        CURLOPT_RETURNTRANSFER => true, CURLOPT_CONNECTTIMEOUT => 2, CURLOPT_TIMEOUT => 4
    ]);
    curl_exec($ch);
    curl_close($ch);
}
