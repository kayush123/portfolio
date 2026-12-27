<?php

require __DIR__ . '/mail.php';

if(!empty($_POST['name']) && !empty($_POST['email']) && !empty($_POST['subject'])) {
    $name = trim($_POST['name']);
    $email = trim($_POST['email']);
    $subject = trim($_POST['subject']);
    $message = trim($_POST['message']);
    
    // Validation
    if ($name === '') {
        exit('Name is required');
    }

    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        exit('Invalid email address');
    }

    if ($subject === '') {
        exit('Subject is required');
    }

    // Prevent HTML injection
    $nameSafe = htmlspecialchars($name, ENT_QUOTES, 'UTF-8');
    $messageSafe = nl2br(
        htmlspecialchars($message, ENT_QUOTES, 'UTF-8')
    );

    // Email body
    $body = "
    <h2>New Contact Form Message</h2>

    <p><strong>Name:</strong> {$nameSafe}</p>

    <p><strong>Email:</strong> {$email}</p>

    <p><strong>Subject:</strong> {$subject}</p>

    <p><strong>Message:</strong></p>

    <p>{$messageSafe}</p>
    ";


    $success = sendMail(
        'ayushvaishya66@gmail.com',
        'New Contact Form Message',
        $body,
        $email
    );


    if ($success) {
        $response = array('status'=>true, 'message'=>'Message sent successfully');  
        echo json_encode($response);
    } else {
        $response = array('status'=>false, 'message'=>'Unable to send message');  
        echo json_encode($response);
    }
}