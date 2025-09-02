<?php
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $to = "devindigitally@gmail.com"; // Devin's email
    $subject = "New Contact Form Submission";

    $message = "You have a new contact form submission:\n\n";
    $message .= "First Name: " . htmlspecialchars($_POST['first_name']) . "\n";
    $message .= "Surname: " . htmlspecialchars($_POST['surname']) . "\n";
    $message .= "Phone: " . htmlspecialchars($_POST['phone']) . "\n";
    $message .= "Email: " . htmlspecialchars($_POST['email']) . "\n\n";
    $message .= "Message:\n" . htmlspecialchars($_POST['message']) . "\n";

    $headers = "From: " . $_POST['email'] . "\r\n";
    $headers .= "Reply-To: " . $_POST['email'] . "\r\n";

    if (mail($to, $subject, $message, $headers)) {
        echo "<h2>✅ Message sent successfully. Thank you!</h2>";
    } else {
        echo "<h2>❌ Failed to send message. Please try again later.</h2>";
    }
} else {
    echo "<h2>Invalid request.</h2>";
}
?>
