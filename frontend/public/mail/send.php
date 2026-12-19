<?php
// HealthCoCare enquiry endpoint for shared hosting (no database needed).
// Receives the enquiry form (multipart) and emails it with attachments via SMTP.
declare(strict_types=1);

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception as MailException;

require __DIR__ . '/PHPMailer/Exception.php';
require __DIR__ . '/PHPMailer/PHPMailer.php';
require __DIR__ . '/PHPMailer/SMTP.php';

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

function reply(int $code, array $body): void {
    http_response_code($code);
    echo json_encode($body, JSON_UNESCAPED_UNICODE);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') reply(405, ['ok' => false, 'error' => 'Method not allowed']);

$cfg = require __DIR__ . '/config.php';
$cut = fn(string $s, int $max): string => function_exists('mb_substr') ? mb_substr($s, 0, $max) : substr($s, 0, $max);
$len = fn(string $s): int => function_exists('mb_strlen') ? mb_strlen($s) : strlen($s);
$f = fn(string $k, int $max = 200): string => trim($cut((string)($_POST[$k] ?? ''), $max));

if ($f('website') !== '') reply(200, ['ok' => true]); // honeypot

$name = $f('name', 120);
$country = $f('country', 80);
$whatsapp = $f('whatsapp', 30);
$email = strtolower($f('email', 160));
$treatment = $f('treatment', 120);
$message = $f('message', 3000);
$lang = $f('lang', 5) === 'ar' ? 'ar' : 'en';
$page = $f('source_page', 200);

if ($len($name) < 2 || $len($country) < 2 || $len($treatment) < 2) reply(422, ['ok' => false, 'error' => 'Please fill in name, country and treatment.']);
if (!preg_match('/^[+\d][\d\s\-()]{5,29}$/', $whatsapp)) reply(422, ['ok' => false, 'error' => 'Please enter a valid phone / WhatsApp number']);
if ($email !== '' && !filter_var($email, FILTER_VALIDATE_EMAIL)) reply(422, ['ok' => false, 'error' => 'Please enter a valid email']);
if (($_POST['consent'] ?? '') !== 'true') reply(422, ['ok' => false, 'error' => 'Consent is required to send your enquiry.']);

$allowed = ['pdf' => 'application/pdf', 'jpg' => 'image/jpeg', 'jpeg' => 'image/jpeg', 'png' => 'image/png'];
$files = [];
$up = $_FILES['files'] ?? null;
if ($up && !is_array($up['name'])) { foreach ($up as $k => $v) $up[$k] = [$v]; }
if ($up && !empty($up['name'])) {
    $count = count(array_filter($up['name']));
    if ($count > $cfg['max_files']) reply(422, ['ok' => false, 'error' => "You can attach up to {$cfg['max_files']} files."]);
    foreach ($up['name'] as $i => $orig) {
        if ($orig === '') continue;
        if ($up['error'][$i] !== UPLOAD_ERR_OK) reply(422, ['ok' => false, 'error' => 'A file could not be uploaded. Each file must be 10 MB or smaller.']);
        $ext = strtolower(pathinfo($orig, PATHINFO_EXTENSION));
        if (!isset($allowed[$ext])) reply(422, ['ok' => false, 'error' => 'Only PDF, JPG and PNG files are allowed.']);
        if ($up['size'][$i] > $cfg['max_file_mb'] * 1024 * 1024) reply(422, ['ok' => false, 'error' => 'Each file must be 10 MB or smaller.']);
        $files[] = [$up['tmp_name'][$i], preg_replace('/[^\w.\- ]+/u', '_', basename($orig)), $allowed[$ext]];
    }
}

if ($cfg['smtp_host'] === '' || $cfg['to_email'] === '') {
    error_log('HealthCoCare mailer: SMTP not configured in mail/config.php');
    reply(503, ['ok' => false, 'error' => 'Enquiries are not set up yet. Please contact us on WhatsApp.']);
}

$mail = new PHPMailer(true);
try {
    $mail->isSMTP();
    $mail->Host = $cfg['smtp_host'];
    $mail->Port = (int)$cfg['smtp_port'];
    $mail->SMTPSecure = $cfg['smtp_secure'] === 'ssl' ? PHPMailer::ENCRYPTION_SMTPS : ($cfg['smtp_secure'] === 'none' ? '' : PHPMailer::ENCRYPTION_STARTTLS);
    $mail->SMTPAutoTLS = $cfg['smtp_secure'] !== 'none';
    $mail->SMTPAuth = $cfg['smtp_user'] !== '';
    $mail->Username = $cfg['smtp_user'];
    $mail->Password = $cfg['smtp_password'];
    $mail->CharSet = 'UTF-8';
    $mail->setFrom($cfg['from_email'] ?: $cfg['smtp_user'], $cfg['from_name']);
    $mail->addAddress($cfg['to_email']);
    if ($email !== '') $mail->addReplyTo($email, $name);
    $mail->Subject = "New patient enquiry: {$name} ({$country}) - {$treatment}";
    $rows = [
        'Name' => $name, 'Country' => $country, 'WhatsApp / phone' => $whatsapp, 'Email' => $email ?: '-',
        'Treatment' => $treatment, 'Language' => $lang, 'Page' => $page,
        'Consent to share with chosen hospitals' => 'Yes', 'Attachments' => (string)count($files), 'Received' => gmdate('c'),
    ];
    $body = '';
    foreach ($rows as $k => $v) $body .= "{$k}: {$v}\n";
    $mail->Body = $body . "\nMessage:\n" . ($message ?: '-') . "\n";
    foreach ($files as [$tmp, $fname, $type]) $mail->addAttachment($tmp, $fname, PHPMailer::ENCODING_BASE64, $type);
    $mail->send();
    reply(200, ['ok' => true, 'email' => 'sent']);
} catch (MailException $e) {
    error_log('HealthCoCare mailer error: ' . $mail->ErrorInfo);
    reply(500, ['ok' => false, 'error' => 'Your enquiry could not be sent. Please try again or contact us on WhatsApp.']);
}
