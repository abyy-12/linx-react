<?php
// test.php
require_once 'config.php';

echo "<h2>LINX Admin System Test</h2>";

// Test database connection
if ($conn) {
    echo "<p style='color: green;'>✓ Database connected successfully!</p>";
    
    // Check if tables exist
    $tables = ['admin_users', 'quote_requests', 'career_applications', 'contact_messages', 'working_hours', 'site_settings'];
    
    echo "<h3>Checking Tables:</h3>";
    foreach ($tables as $table) {
        $stmt = $conn->prepare("SELECT EXISTS (
            SELECT FROM information_schema.tables 
            WHERE table_schema = 'public' 
            AND table_name = :table
        )");
        $stmt->execute([':table' => $table]);
        if ($stmt->fetchColumn()) {
            echo "<p style='color: green;'>✓ Table '$table' exists</p>";
        } else {
            echo "<p style='color: red;'>✗ Table '$table' is missing</p>";
        }
    }
    
    // Show admin user
    $stmt = $conn->query("SELECT * FROM admin_users");
    echo "<h3>Admin Users:</h3>";
    $admins = $stmt->fetchAll();
    if (count($admins) > 0) {
        foreach($admins as $row) {
            echo "<p>✓ Admin user: " . $row['username'] . " (ID: " . $row['id'] . ")</p>";
        }
    } else {
        echo "<p style='color: red;'>✗ No admin users found</p>";
    }
    
} else {
    echo "<p style='color: red;'>✗ Database connection failed!</p>";
}
?>