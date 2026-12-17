<?php
// Contact form endpoint for cPanel. Reads SMTP/CRM settings from ../.env
header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

function respond(array $data, int $status = 200): void {
    http_response_code($status);
    echo json_encode($data);
    exit;
}

function load_env(string $path): array {
    $env = [];
    if (!is_file($path)) return $env;
    foreach (file($path, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES) as $line) {
        $line = trim($line);
        if ($line === '' || $line[0] === '#' || strpos($line, '=') === false) continue;
        [$k, $v] = explode('=', $line, 2);
        $v = trim($v);
        if (strlen($v) >= 2 && ($v[0] === '"' || $v[0] === "'") && substr($v, -1) === $v[0]) $v = substr($v, 1, -1);
        $env[trim($k)] = $v;
    }
    return $env;
}

function clean($v): string { return is_string($v) ? trim($v) : ''; }
function h(string $s): string { return htmlspecialchars($s, ENT_QUOTES, 'UTF-8'); }

if ($_SERVER['REQUEST_METHOD'] !== 'POST') respond(['message' => 'Method not allowed.'], 405);

$raw = file_get_contents('php://input', false, null, 0, 16 * 1024 + 1);
if ($raw === false || strlen($raw) > 16 * 1024) respond(['message' => 'Request body is too large.'], 413);
$p = json_decode($raw, true);
if (!is_array($p)) respond(['message' => 'Send a valid JSON request.'], 400);
if (clean($p['website'] ?? '') !== '') respond(['ok' => true]); // honeypot

$fullName = clean($p['fullName'] ?? '');
$email    = clean($p['email'] ?? '');
$company  = clean($p['company'] ?? '');
$phone    = clean($p['phone'] ?? '');
$teamSize = clean($p['teamSize'] ?? '');
$need     = clean($p['need'] ?? '');
$message  = clean($p['message'] ?? '');
$consent  = ($p['consent'] ?? false) === true;

$len = fn(string $s) => mb_strlen($s, 'UTF-8');
if ($fullName === '') respond(['message' => 'Enter your full name.'], 400);
if ($len($fullName) < 2 || $len($fullName) > 120 || !preg_match("/^[\p{L}\p{M}][\p{L}\p{M}\p{Zs}'’-]*$/u", $fullName))
    respond(['message' => 'Use 2–120 letters, spaces, apostrophes or hyphens for your name.'], 400);
if (strlen($email) > 254 || !filter_var($email, FILTER_VALIDATE_EMAIL)) respond(['message' => 'Enter a valid email address.'], 400);
if ($company === '') respond(['message' => 'Enter your company name.'], 400);
if ($len($company) > 120 || !preg_match("/^[\p{L}\p{M}\p{N}][\p{L}\p{M}\p{N} .,'’&()\/#:+-]*$/u", $company))
    respond(['message' => 'Use up to 120 characters with letters, numbers or common company-name punctuation.'], 400);
if (!preg_match('/^\d{10}$/', $phone)) respond(['message' => 'Enter exactly 10 digits.'], 400);
if (!in_array($teamSize, ['1 to 10', '11 to 50', '51 to 200', 'More than 200'], true)) respond(['message' => 'Choose a valid team size.'], 400);
if (!in_array($need, ['Book a demo', 'Setup help', 'Pricing question', 'Something else'], true)) respond(['message' => 'Choose a valid request type.'], 400);
if ($len($message) < 10 || $len($message) > 1000) respond(['message' => 'Your message must be between 10 and 1,000 characters.'], 400);
if (!$consent) respond(['message' => 'Please agree before sending your request.'], 400);

// Rate limit: 5 requests / 10 min / IP
$ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$rlFile = sys_get_temp_dir() . '/cc_contact_' . md5($ip) . '.json';
$now = time();
$hits = is_file($rlFile) ? (json_decode((string)file_get_contents($rlFile), true) ?: []) : [];
$hits = array_values(array_filter($hits, fn($t) => $now - $t < 600));
if (count($hits) >= 5) respond(['message' => 'Too many requests. Please try again in a few minutes.'], 429);
$hits[] = $now;
@file_put_contents($rlFile, json_encode($hits));

// Config: .env sits next to index.html (one level above /api)
$env = load_env(__DIR__ . '/../.env');
foreach (['CONTACT_TO_EMAIL', 'SMTP_HOST', 'SMTP_PORT', 'SMTP_USER', 'SMTP_PASS', 'SMTP_FROM'] as $k) {
    if (empty($env[$k])) {
        error_log("[contact] Missing $k in .env");
        respond(['message' => 'Your request could not be sent right now. Please try again later.'], 503);
    }
}

$rows = [
    'Name' => $fullName, 'Email' => $email, 'Company' => $company ?: 'Not provided',
    'Phone' => $phone ?: 'Not provided', 'Team size' => $teamSize,
];
$trs = '';
foreach ($rows as $label => $detail) {
    $trs .= '<tr><td style="padding:12px 16px;width:34%;border-bottom:1px solid #e3ebe3;color:#4d5f54;font-size:13px;">' . h($label)
        . '</td><td style="padding:12px 16px;border-bottom:1px solid #e3ebe3;color:#0b2a1a;font-size:13px;font-weight:600;">' . h($detail) . '</td></tr>';
}
$html = '<!doctype html><html lang="en"><body style="margin:0;padding:0;background-color:#f1f5ee;font-family:Arial,Helvetica,sans-serif;color:#0b2a1a;">'
    . '<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#f1f5ee;"><tr><td align="center" style="padding:32px 16px;">'
    . '<table role="presentation" width="640" cellspacing="0" cellpadding="0" border="0" style="width:100%;max-width:640px;">'
    . '<tr><td style="padding:28px 32px;background-color:#0b2a1a;border-radius:12px 12px 0 0;">'
    . '<p style="margin:0 0 8px;color:#9adaaa;font-size:10px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;">Website inquiry</p>'
    . '<h1 style="margin:0;color:#ffffff;font-size:28px;line-height:1.2;">New contact request</h1>'
    . '<p style="margin:10px 0 0;color:#d4dfd6;font-size:14px;line-height:1.6;">A team has reached out through your landing page.</p></td></tr>'
    . '<tr><td style="padding:28px 32px 32px;background-color:#ffffff;border:1px solid #c9d7ca;border-top:0;border-radius:0 0 12px 12px;">'
    . '<p style="margin:0 0 8px;color:#4d5f54;font-size:10px;font-weight:700;letter-spacing:1px;text-transform:uppercase;">Request type</p>'
    . '<p style="display:inline-block;margin:0 0 22px;padding:8px 12px;border-radius:999px;background-color:#d6f4dc;color:#15733a;font-size:12px;font-weight:700;">' . h($need) . '</p>'
    . '<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="border-collapse:collapse;background-color:#f8faf7;">' . $trs . '</table>'
    . '<p style="margin:24px 0 9px;color:#4d5f54;font-size:10px;font-weight:700;letter-spacing:1px;text-transform:uppercase;">Message</p>'
    . '<div style="padding:16px;border:1px solid #c9d7ca;border-radius:8px;background-color:#f1f5ee;font-size:14px;line-height:1.7;white-space:pre-wrap;">' . h($message) . '</div>'
    . '<p style="margin:22px 0 0;color:#4d5f54;font-size:12px;">Reply to this email to get back to ' . h($fullName) . '.</p>'
    . '</td></tr></table></td></tr></table></body></html>';
$text = "Name: $fullName\nEmail: $email\nCompany: " . ($company ?: 'Not provided') . "\nPhone: " . ($phone ?: 'Not provided')
    . "\nTeam size: $teamSize\nRequest: $need\n\nMessage:\n$message";

// ---- Minimal SMTP client (SSL 465 / STARTTLS 587 / plain) ----
function smtp_read($fp): string {
    $data = '';
    while (($line = fgets($fp, 515)) !== false) {
        $data .= $line;
        if (strlen($line) < 4 || $line[3] === ' ') break;
    }
    return $data;
}
function smtp_cmd($fp, string $cmd, array $ok): string {
    fwrite($fp, $cmd . "\r\n");
    $res = smtp_read($fp);
    if (!in_array((int)substr($res, 0, 3), $ok, true)) throw new RuntimeException('SMTP error: ' . trim($res));
    return $res;
}
function addr_only(string $from): string {
    return preg_match('/<([^>]+)>/', $from, $m) ? $m[1] : trim($from);
}
function send_smtp(array $env, string $replyTo, string $subject, string $text, string $html): void {
    $host = $env['SMTP_HOST']; $port = (int)$env['SMTP_PORT'];
    $ctx = stream_context_create(['ssl' => ['verify_peer' => true, 'verify_peer_name' => true]]);
    $fp = @stream_socket_client(($port === 465 ? 'ssl://' : 'tcp://') . "$host:$port", $en, $es, 15, STREAM_CLIENT_CONNECT, $ctx);
    if (!$fp) throw new RuntimeException("SMTP connect failed: $es");
    stream_set_timeout($fp, 15);
    try {
        $r = smtp_read($fp);
        if ((int)substr($r, 0, 3) !== 220) throw new RuntimeException('SMTP greeting: ' . trim($r));
        $name = $_SERVER['SERVER_NAME'] ?? 'localhost';
        smtp_cmd($fp, "EHLO $name", [250]);
        if ($port !== 465 && $port !== 25) {
            smtp_cmd($fp, 'STARTTLS', [220]);
            if (!stream_socket_enable_crypto($fp, true, STREAM_CRYPTO_METHOD_TLS_CLIENT)) throw new RuntimeException('STARTTLS failed');
            smtp_cmd($fp, "EHLO $name", [250]);
        }
        smtp_cmd($fp, 'AUTH LOGIN', [334]);
        smtp_cmd($fp, base64_encode($env['SMTP_USER']), [334]);
        smtp_cmd($fp, base64_encode($env['SMTP_PASS']), [235]);
        smtp_cmd($fp, 'MAIL FROM:<' . addr_only($env['SMTP_FROM']) . '>', [250]);
        smtp_cmd($fp, 'RCPT TO:<' . addr_only($env['CONTACT_TO_EMAIL']) . '>', [250, 251]);
        smtp_cmd($fp, 'DATA', [354]);

        $b = 'b' . bin2hex(random_bytes(8));
        $hdr = [
            'From: ' . $env['SMTP_FROM'],
            'To: ' . $env['CONTACT_TO_EMAIL'],
            'Reply-To: ' . $replyTo,
            'Subject: =?UTF-8?B?' . base64_encode($subject) . '?=',
            'Date: ' . date('r'),
            'MIME-Version: 1.0',
            "Content-Type: multipart/alternative; boundary=\"$b\"",
        ];
        $body = implode("\r\n", $hdr) . "\r\n\r\n"
            . "--$b\r\nContent-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n" . chunk_split(base64_encode($text))
            . "--$b\r\nContent-Type: text/html; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n" . chunk_split(base64_encode($html))
            . "--$b--\r\n";
        $body = preg_replace('/^\./m', '..', $body);
        fwrite($fp, $body . "\r\n.\r\n");
        $r = smtp_read($fp);
        if ((int)substr($r, 0, 3) !== 250) throw new RuntimeException('SMTP send: ' . trim($r));
        @fwrite($fp, "QUIT\r\n");
    } finally {
        fclose($fp);
    }
}

try {
    send_smtp($env, $email, "Command Center request: $need", $text, $html);
} catch (Throwable $e) {
    error_log('[contact] Email delivery failed: ' . $e->getMessage());
    respond(['message' => 'Your request could not be sent right now. Please try again later.'], 503);
}

// Optional CRM sync (never blocks success)
$crm = trim($env['CRM_API_URL'] ?? '');
if ($crm !== '') {
    $hdrs = ['Content-Type: application/json'];
    if (!empty($env['CRM_API_KEY'])) $hdrs[] = (trim($env['CRM_API_KEY_HEADER'] ?? '') ?: 'x-api-key') . ': ' . trim($env['CRM_API_KEY']);
    $ch = curl_init($crm);
    curl_setopt_array($ch, [
        CURLOPT_POST => true, CURLOPT_HTTPHEADER => $hdrs, CURLOPT_RETURNTRANSFER => true,
        CURLOPT_TIMEOUT => 10, CURLOPT_FOLLOWLOCATION => false,
        CURLOPT_POSTFIELDS => json_encode([
            'fullName' => $fullName, 'email' => $email, 'company' => $company, 'phone' => $phone,
            'teamSize' => $teamSize, 'need' => $need, 'message' => $message, 'source' => 'Command Center website',
        ]),
    ]);
    curl_exec($ch);
    $code = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    if ($code < 200 || $code >= 300) error_log("[contact] CRM API returned HTTP $code");
    curl_close($ch);
}

respond(['ok' => true]);
