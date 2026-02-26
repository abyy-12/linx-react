<?php
// submit_career.php
require_once '../config.php';

if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    $full_name = sanitize($_POST['full_name']);
    $email = sanitize($_POST['email']);
    $phone = sanitize($_POST['phone']);
    $position = sanitize($_POST['position']);
    $department = sanitize($_POST['interest']); // Using 'interest' as department
    $experience = sanitize($_POST['experience']);
    $cover_letter = sanitize($_POST['cover_letter']);
    $ip = $_SERVER['REMOTE_ADDR'];
    
    // Handle file upload
    $resume_path = '';
    if (isset($_FILES['resume']) && $_FILES['resume']['error'] == 0) {
        $upload_dir = '../uploads/resumes/';
        if (!file_exists($upload_dir)) {
            mkdir($upload_dir, 0777, true);
        }
        
        $file_name = time() . '_' . basename($_FILES['resume']['name']);
        $target_file = $upload_dir . $file_name;
        
        if (move_uploaded_file($_FILES['resume']['tmp_name'], $target_file)) {
            $resume_path = 'uploads/resumes/' . $file_name; // Relative to root
        }
    }
    
    $sql = "INSERT INTO career_applications (full_name, email, phone, position, department, experience, cover_letter, resume_path, ip_address) 
            VALUES (:full_name, :email, :phone, :position, :department, :experience, :cover_letter, :resume_path, :ip)";
    
    try {
        $stmt = $conn->prepare($sql);
        $stmt->execute([
            ':full_name' => $full_name,
            ':email' => $email,
            ':phone' => $phone,
            ':position' => $position,
            ':department' => $department,
            ':experience' => $experience,
            ':cover_letter' => $cover_letter,
            ':resume_path' => $resume_path,
            ':ip' => $ip
        ]);
        echo json_encode(['success' => true, 'message' => 'Application submitted successfully!']);
    } catch (PDOException $e) {
        echo json_encode(['success' => false, 'message' => 'Database error: ' . $e->getMessage()]);
    }
}
?>