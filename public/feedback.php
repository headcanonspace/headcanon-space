<?php
declare(strict_types=1);

ini_set('display_errors', '0');
error_reporting(0);

header('Content-Type: application/json; charset=UTF-8');

function respond(int $status, array $payload): void
{
    http_response_code($status);
    echo json_encode($payload, JSON_UNESCAPED_SLASHES);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    respond(405, ['ok' => false, 'error' => 'Method not allowed.']);
}

$company = trim((string)($_POST['company'] ?? ''));
if ($company !== '') {
    respond(400, ['ok' => false, 'error' => 'Submission rejected.']);
}

$category = trim((string)($_POST['category'] ?? ''));
$allowedCategories = ['general', 'bug', 'feature', 'other'];
if (!in_array($category, $allowedCategories, true)) {
    respond(422, ['ok' => false, 'error' => 'Invalid category.']);
}

$name = trim((string)($_POST['name'] ?? ''));
$name = str_replace(["\r", "\n"], '', $name);
$nameLen = function_exists('mb_strlen') ? mb_strlen($name, 'UTF-8') : strlen($name);
if ($nameLen > 80) {
    respond(422, ['ok' => false, 'error' => 'Name must be 80 characters or fewer.']);
}

$email = trim((string)($_POST['email'] ?? ''));
$email = str_replace(["\r", "\n"], '', $email);
if ($email !== '' && filter_var($email, FILTER_VALIDATE_EMAIL) === false) {
    respond(422, ['ok' => false, 'error' => 'Invalid email address.']);
}

$message = trim((string)($_POST['message'] ?? ''));
$messageLen = function_exists('mb_strlen') ? mb_strlen($message, 'UTF-8') : strlen($message);
if ($messageLen < 10 || $messageLen > 3000) {
    respond(422, ['ok' => false, 'error' => 'Message must be between 10 and 3000 characters.']);
}

$recipient = 'hello@headcanonspace.com';
$subject = '[HeadcanonSpace Feedback] ' . $category;

$displayName = $name !== '' ? $name : '(not provided)';
$displayEmail = $email !== '' ? $email : '(not provided)';

$body = "Category: {$category}\n"
    . "Name: {$displayName}\n"
    . "Email: {$displayEmail}\n\n"
    . "Message:\n{$message}\n";

$replyTo = $email !== '' ? $email : $recipient;
$headers = [
    'From: HeadcanonSpace <hello@headcanonspace.com>',
    'Reply-To: ' . $replyTo,
    'Content-Type: text/plain; charset=UTF-8',
];

$sent = @mail($recipient, $subject, $body, implode("\r\n", $headers));
if (!$sent) {
    respond(502, ['ok' => false, 'error' => 'Email could not be sent.']);
}

respond(200, ['ok' => true]);
