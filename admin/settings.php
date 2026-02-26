<?php
// admin/settings.php
require_once '../config.php';

if (!isLoggedIn()) {
    redirect('login.php');
}

// Handle form submission
if ($_SERVER['REQUEST_METHOD'] == 'POST' && isset($_POST['update_settings'])) {
    $stmt = $conn->prepare("UPDATE site_settings SET setting_value = :value WHERE setting_key = :key");
    foreach ($_POST['settings'] as $key => $value) {
        $key = sanitize($key);
        $value = sanitize($value);
        $stmt->execute([':value' => $value, ':key' => $key]);
    }
    $success = "Settings updated successfully!";
}

// Get current settings
$stmt = $conn->query("SELECT * FROM site_settings");
$settings = $stmt->fetchAll(PDO::FETCH_KEY_PAIR);

// Get counts for sidebar badges
$quote_count = $conn->query("SELECT COUNT(*) FROM quote_requests WHERE status = 'new' AND service != 'Cart Rental Inquiry'")->fetchColumn();
$cart_count = $conn->query("SELECT COUNT(*) FROM quote_requests WHERE status = 'new' AND service = 'Cart Rental Inquiry'")->fetchColumn();
$career_count = $conn->query("SELECT COUNT(*) FROM career_applications WHERE status = 'new'")->fetchColumn();
$contact_count = $conn->query("SELECT COUNT(*) FROM contact_messages WHERE status = 'new'")->fetchColumn();
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Site Settings - LINX Admin</title>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        :root {
            --primary: #DC2626; --secondary: #1E3A8A; --accent: #EF4444;
            --light: #FFFFFF; --dark: #111827; --gray: #6B7280; --light-gray: #F3F4F6;
        }
        body { font-family: 'Segoe UI', sans-serif; background: var(--light-gray); display: flex; min-height: 100vh; }
        .sidebar { width: 280px; background: linear-gradient(180deg, var(--dark) 0%, #1a1f2e 100%); color: white; height: 100vh; position: fixed; overflow-y: auto; }
        .sidebar-header { padding: 30px 20px; text-align: center; border-bottom: 1px solid rgba(255,255,255,0.1); }
        .sidebar-header h2 { color: var(--primary); font-size: 2rem; }
        .sidebar-menu { padding: 20px 0; }
        .menu-item { padding: 15px 25px; display: flex; align-items: center; gap: 15px; color: var(--light-gray); text-decoration: none; transition: all 0.3s ease; border-left: 4px solid transparent; }
        .menu-item:hover, .menu-item.active { background: rgba(220,38,38,0.1); border-left-color: var(--primary); color: white; }
        .main-content { flex: 1; margin-left: 280px; padding: 30px; }
        .top-bar { background: white; padding: 20px 30px; border-radius: 15px; box-shadow: 0 4px 15px rgba(0,0,0,0.05); margin-bottom: 30px; display: flex; justify-content: space-between; align-items: center; }
        .content-card { background: white; border-radius: 15px; padding: 30px; box-shadow: 0 4px 15px rgba(0,0,0,0.05); }
        .form-group { margin-bottom: 20px; }
        .form-group label { display: block; margin-bottom: 8px; font-weight: 600; color: var(--dark); }
        .form-group input, .form-group textarea { width: 100%; padding: 12px; border: 1px solid #ddd; border-radius: 8px; font-family: inherit; }
        .btn-save { background: var(--primary); color: white; border: none; padding: 15px 30px; border-radius: 10px; font-weight: 600; cursor: pointer; transition: all 0.3s ease; }
        .btn-save:hover { background: var(--accent); transform: translateY(-2px); }
        .success-message { background: #D1FAE5; color: #065F46; padding: 15px; border-radius: 10px; margin-bottom: 20px; border-left: 4px solid #10B981; }
    </style>
</head>
<body>
    <div class="sidebar">
        <div class="sidebar-header"><h2>LINX</h2><p>Admin Dashboard</p></div>
        <div class="sidebar-menu">
            <a href="dashboard.php" class="menu-item"><i class="fas fa-home"></i> Dashboard</a>
            <a href="quotes.php" class="menu-item">
                <i class="fas fa-file-invoice"></i> Quote Requests
                <?php if($quote_count > 0): ?>
                    <span style="background: var(--primary); color: white; padding: 2px 8px; border-radius: 10px; font-size: 0.7rem; margin-left: auto;"><?php echo $quote_count; ?></span>
                <?php endif; ?>
            </a>
            <a href="quotes.php?type=cart" class="menu-item">
                <i class="fas fa-shopping-cart"></i> Cart Inquiries
                <?php if($cart_count > 0): ?>
                    <span style="background: var(--secondary); color: white; padding: 2px 8px; border-radius: 10px; font-size: 0.7rem; margin-left: auto;"><?php echo $cart_count; ?></span>
                <?php endif; ?>
            </a>
            <a href="careers.php" class="menu-item">
                <i class="fas fa-briefcase"></i> Career Applications
                <?php if($career_count > 0): ?>
                    <span style="background: var(--primary); color: white; padding: 2px 8px; border-radius: 10px; font-size: 0.7rem; margin-left: auto;"><?php echo $career_count; ?></span>
                <?php endif; ?>
            </a>
            <a href="contacts.php" class="menu-item">
                <i class="fas fa-envelope"></i> Contact Messages
                <?php if($contact_count > 0): ?>
                    <span style="background: var(--primary); color: white; padding: 2px 8px; border-radius: 10px; font-size: 0.7rem; margin-left: auto;"><?php echo $contact_count; ?></span>
                <?php endif; ?>
            </a>
            <a href="working-hours.php" class="menu-item"><i class="fas fa-clock"></i> Working Hours</a>
            <a href="settings.php" class="menu-item active"><i class="fas fa-cog"></i> Settings</a>
            <a href="logout.php" class="menu-item"><i class="fas fa-sign-out-alt"></i> Logout</a>
        </div>

    </div>
    
    <div class="main-content">
        <div class="top-bar">
            <h1><i class="fas fa-cog"></i> Site Settings</h1>
            <a href="dashboard.php" style="color: var(--gray); text-decoration: none;"><i class="fas fa-arrow-left"></i> Back</a>
        </div>
        
        <div class="content-card">
            <?php if(isset($success)): ?>
                <div class="success-message"><i class="fas fa-check-circle"></i> <?php echo $success; ?></div>
            <?php endif; ?>
            
            <form method="POST">
                <?php while($set = $settings->fetch()): ?>
                <div class="form-group">
                    <label><?php echo ucwords(str_replace('_', ' ', $set['setting_key'])); ?></label>
                    <input type="text" name="settings[<?php echo $set['setting_key']; ?>]" value="<?php echo htmlspecialchars($set['setting_value']); ?>">
                </div>
                <?php endwhile; ?>
                
                <button type="submit" name="update_settings" class="btn-save"><i class="fas fa-save"></i> Save Settings</button>
            </form>
        </div>
    </div>
</body>
</html>
