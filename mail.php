<?php

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

require __DIR__ . '/vendor/autoload.php';
$dotenv = Dotenv\Dotenv::createImmutable(__DIR__);
$dotenv->load();

function sendMail(
string $to,
string $subject,
string $body,
string $replyTo = ''
): bool {

$mail = new PHPMailer(true);

try {
// SMTP configuration
$mail->isSMTP();
$mail->Host = 'smtp.gmail.com';
$mail->SMTPAuth = true;
$mail->Username = getenv('SMTP_USERNAME');
$mail->Password = getenv('SMTP_PASSWORD');
$mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
$mail->Port = 587;

// Sender
$mail->setFrom(
'ayushvaishya66@gmail.com',
'Portfolio Website'
);

// Recipient
$mail->addAddress($to);

// Reply-To
if ($replyTo !== '') {
$mail->addReplyTo($replyTo);
}

// Email content
$mail->isHTML(true);
$mail->Subject = $subject;
$mail->Body = $body;

// Plain-text fallback
$mail->AltBody = strip_tags($body);

return $mail->send();
echo "here"; die;

} catch (Exception $e) {
echo $mail->ErrorInfo; die;
error_log('Mailer Error: ' . $mail->ErrorInfo);

return false;
}
}