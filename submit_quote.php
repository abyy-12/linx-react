<?php
// submit_quote.php
require_once 'config.php';

if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    $name = sanitize($_POST['name']);
    $email = sanitize($_POST['email']);
    $phone = sanitize($_POST['phone']);
    $service = sanitize($_POST['service'] ?? '');
    $message = sanitize($_POST['message']);
    $equipment_list = sanitize($_POST['equipment_list'] ?? '');
    $start_date = sanitize($_POST['start_date'] ?? '');
    $end_date = sanitize($_POST['end_date'] ?? '');
    $ip = $_SERVER['REMOTE_ADDR'];
    
    $sql = "INSERT INTO quote_requests (name, email, phone, service, message, equipment_list, start_date, end_date, ip_address) 
            VALUES (:name, :email, :phone, :service, :message, :equipment_list, :start_date, :end_date, :ip)";
    
    try {
        $stmt = $conn->prepare($sql);
        $result = $stmt->execute([
            ':name' => $name,
            ':email' => $email,
            ':phone' => $phone,
            ':service' => $service,
            ':message' => $message,
            ':equipment_list' => $equipment_list,
            ':start_date' => $start_date,
            ':end_date' => $end_date,
            ':ip' => $ip
        ]);

        if ($result) {
            // Send email notification to admin (optional, can be configured)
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
        } else {
            echo json_encode(['success' => false, 'message' => 'Error submitting request.']);
        }
    } catch (PDOException $e) {
        echo json_encode(['success' => false, 'message' => 'Database error: ' . $e->getMessage()]);
    }
}
?>
