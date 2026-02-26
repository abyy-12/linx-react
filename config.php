<?php
// config.php
session_start();

// Database configuration
define('DB_HOST', '127.0.0.1');
define('DB_PORT', '5432');
define('DB_USER', 'postgres');
define('DB_PASS', 'passkey12'); // Corrected with user password
define('DB_NAME', 'linx_admin');

try {
    $dsn = "pgsql:host=" . DB_HOST . ";port=" . DB_PORT . ";dbname=" . DB_NAME;
    $conn = new PDO($dsn, DB_USER, DB_PASS, [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES => false,
    ]);
} catch (PDOException $e) {
    die("Connection failed: " . $e->getMessage());
}

// Set timezone
date_default_timezone_set('Asia/Dubai');

// Site URL
define('SITE_URL', 'http://localhost/linx/'); // Change this to your actual URL

// Function to sanitize input
function sanitize($data) {
    return htmlspecialchars(trim($data), ENT_QUOTES, 'UTF-8');
}

// Function to check if user is logged in
function isLoggedIn() {
    return true; // Temporary bypass for development
    // return isset($_SESSION['admin_id']) && isset($_SESSION['admin_username']);
}

// Function to redirect
function redirect($url) {
    header("Location: $url");
    exit();
}

// Function to get working hours
function getWorkingHours() {
    global $conn;
    $stmt = $conn->query("SELECT * FROM working_hours ORDER BY 
        CASE day
            WHEN 'Monday' THEN 1
            WHEN 'Tuesday' THEN 2
            WHEN 'Wednesday' THEN 3
            WHEN 'Thursday' THEN 4
            WHEN 'Friday' THEN 5
            WHEN 'Saturday' THEN 6
            WHEN 'Sunday' THEN 7
        END");
    
    return $stmt->fetchAll();
}

// Function to get formatted working hours for display
function getFormattedWorkingHours() {
    $hours = getWorkingHours();
    $display = [];
    foreach($hours as $hour) {
        if($hour['is_closed']) {
            $display[] = $hour['day'] . ': Closed';
        } else {
            $display[] = $hour['day'] . ': ' . $hour['open_time'] . ' - ' . $hour['close_time'];
        }
    }
    return $display;
}
?>