<?php
// submit_quote.php
require_once '../config.php';

// Enable error reporting for debugging
error_reporting(E_ALL);
ini_set('display_errors', 1);

header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    // Get form data
    $name = isset($_POST['name']) ? sanitize($_POST['name']) : '';
    $email = isset($_POST['email']) ? sanitize($_POST['email']) : '';
    $phone = isset($_POST['phone']) ? sanitize($_POST['phone']) : '';
    $service = isset($_POST['service']) ? sanitize($_POST['service']) : 'Not Specified';
    $message = isset($_POST['message']) ? sanitize($_POST['message']) : '';
    $ip = $_SERVER['REMOTE_ADDR'];
    
    // Validate required fields
    if (empty($name) || empty($email) || empty($phone)) {
        echo json_encode(['success' => false, 'message' => 'Name, email and phone are required']);
        exit;
    }
    
    // Insert into database
    $sql = "INSERT INTO quote_requests (name, email, phone, service, message, ip_address) 
            VALUES (:name, :email, :phone, :service, :message, :ip)";
    
    try {
        $stmt = $conn->prepare($sql);
        $stmt->execute([
            ':name' => $name,
            ':email' => $email,
            ':phone' => $phone,
            ':service' => $service,
            ':message' => $message,
            ':ip' => $ip
        ]);

        // Optional: Send email notification
        $to = "admin@linx.com";
        $subject = "New Quote Request from LINX Website";
        $body = "New quote request received:\n\n";
        $body .= "Name: $name\n";
        $body .= "Email: $email\n";
        $body .= "Phone: $phone\n";
        $body .= "Service: $service\n";
        $body .= "Message: $message\n";
        
        @mail($to, $subject, $body);
        
        echo json_encode(['success' => true, 'message' => 'Quote request submitted successfully!']);
    } catch (PDOException $e) {
        echo json_encode(['success' => false, 'message' => 'Database error: ' . $e->getMessage()]);
    }
} else {
    echo json_encode(['success' => false, 'message' => 'Invalid request method']);
}
?>