<?php
// admin/working-hours.php
require_once '../config.php';

// Check if user is logged in
if (!isLoggedIn()) {
    redirect('login.php');
}

// Handle form submission
if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    if (isset($_POST['update_hours'])) {
        $stmt = $conn->prepare("UPDATE working_hours SET 
                open_time = :open_time,
                close_time = :close_time,
                is_closed = :is_closed
                WHERE id = :id");
        foreach ($_POST['hours'] as $id => $data) {
            $day = sanitize($data['day']);
            $open_time = sanitize($data['open_time']);
            $close_time = sanitize($data['close_time']);
            $is_closed = isset($data['is_closed']) ? 1 : 0;
            
            $stmt->execute([
                ':open_time' => $open_time,
                ':close_time' => $close_time,
                ':is_closed' => $is_closed,
                ':id' => $id
            ]);
        }
        $success = "Working hours updated successfully!";
    }
}

// Get current hours
$hours = $conn->query("SELECT * FROM working_hours ORDER BY id")->fetchAll();

// Get counts for sidebar badges
$quote_count = $conn->query("SELECT COUNT(*) FROM quote_requests WHERE status = 'new' AND service != 'Cart Rental Inquiry'")->fetchColumn();
$cart_count = $conn->query("SELECT COUNT(*) FROM quote_requests WHERE status = 'new' AND service = 'Cart Rental Inquiry'")->fetchColumn();
$career_count = $conn->query("SELECT COUNT(*) FROM career_applications WHERE status = 'new'")->fetchColumn();
$contact_count = $conn->query("SELECT COUNT(*) FROM contact_messages WHERE status = 'new'")->fetchColumn();

// Get formatted display string
$stmt = $conn->query("SELECT setting_value FROM site_settings WHERE setting_key = 'working_hours_display'");
$display_hours = $stmt->fetch();
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Working Hours Management - LINX Admin</title>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        :root {
            --primary: #DC2626;
            --secondary: #1E3A8A;
            --accent: #EF4444;
            --light: #FFFFFF;
            --dark: #111827;
            --gray: #6B7280;
            --light-gray: #F3F4F6;
        }

        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background: var(--light-gray);
            display: flex;
            min-height: 100vh;
        }

        /* Sidebar (same as dashboard) */
        .sidebar {
            width: 280px;
            background: linear-gradient(180deg, var(--dark) 0%, #1a1f2e 100%);
            color: white;
            height: 100vh;
            position: fixed;
            overflow-y: auto;
        }

        .sidebar-header {
            padding: 30px 20px;
            text-align: center;
            border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        }

        .sidebar-header h2 {
            color: var(--primary);
            font-size: 2rem;
        }

        .sidebar-menu {
            padding: 20px 0;
        }

        .menu-item {
            padding: 15px 25px;
            display: flex;
            align-items: center;
            gap: 15px;
            color: var(--light-gray);
            text-decoration: none;
            transition: all 0.3s ease;
            border-left: 4px solid transparent;
        }

        .menu-item:hover, .menu-item.active {
            background: rgba(220, 38, 38, 0.1);
            border-left-color: var(--primary);
            color: white;
        }

        .menu-item i {
            width: 20px;
        }

        /* Main Content */
        .main-content {
            flex: 1;
            margin-left: 280px;
            padding: 30px;
        }

        .top-bar {
            background: white;
            padding: 20px 30px;
            border-radius: 15px;
            box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
            margin-bottom: 30px;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }

        .page-title h1 {
            color: var(--dark);
            font-size: 1.8rem;
            display: flex;
            align-items: center;
            gap: 10px;
        }

        .page-title h1 i {
            color: var(--primary);
        }

        .back-link {
            color: var(--gray);
            text-decoration: none;
            display: flex;
            align-items: center;
            gap: 8px;
            transition: all 0.3s ease;
        }

        .back-link:hover {
            color: var(--primary);
        }

        /* Content Card */
        .content-card {
            background: white;
            border-radius: 15px;
            padding: 30px;
            box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
        }

        .success-message {
            background: #d1fae5;
            color: #065f46;
            padding: 15px 20px;
            border-radius: 10px;
            margin-bottom: 20px;
            display: flex;
            align-items: center;
            gap: 10px;
            border-left: 4px solid #10b981;
        }

        .info-box {
            background: var(--light-gray);
            padding: 20px;
            border-radius: 10px;
            margin-bottom: 30px;
            display: flex;
            align-items: center;
            gap: 15px;
        }

        .info-box i {
            font-size: 2rem;
            color: var(--primary);
        }

        .info-box p {
            color: var(--gray);
            line-height: 1.6;
        }

        .info-box strong {
            color: var(--dark);
        }

        .hours-table {
            width: 100%;
            border-collapse: collapse;
        }

        .hours-table th {
            text-align: left;
            padding: 15px;
            background: var(--light-gray);
            color: var(--dark);
            font-weight: 600;
        }

        .hours-table td {
            padding: 15px;
            border-bottom: 1px solid var(--light-gray);
        }

        .hours-table tr:hover td {
            background: var(--light-gray);
        }

        .time-input {
            padding: 8px 12px;
            border: 1px solid #e5e7eb;
            border-radius: 8px;
            font-family: inherit;
            width: 120px;
        }

        .time-input:focus {
            outline: none;
            border-color: var(--primary);
            box-shadow: 0 0 0 3px rgba(220, 38, 38, 0.1);
        }

        .closed-checkbox {
            width: 20px;
            height: 20px;
            cursor: pointer;
            accent-color: var(--primary);
        }

        .btn-save {
            background: var(--primary);
            color: white;
            border: none;
            padding: 15px 30px;
            border-radius: 10px;
            font-size: 1rem;
            font-weight: 600;
            cursor: pointer;
            display: flex;
            align-items: center;
            gap: 10px;
            transition: all 0.3s ease;
            margin-top: 30px;
        }

        .btn-save:hover {
            background: var(--accent);
            transform: translateY(-2px);
            box-shadow: 0 10px 20px rgba(220, 38, 38, 0.3);
        }

        .preview-box {
            margin-top: 30px;
            padding: 20px;
            background: var(--light-gray);
            border-radius: 10px;
            border-left: 4px solid var(--primary);
        }

        .preview-box h3 {
            color: var(--dark);
            margin-bottom: 10px;
            display: flex;
            align-items: center;
            gap: 8px;
        }

        .preview-box p {
            color: var(--gray);
            font-size: 1.1rem;
        }

        @media (max-width: 768px) {
            .sidebar {
                transform: translateX(-100%);
            }
            .main-content {
                margin-left: 0;
            }
        }
    </style>
</head>
<body>
    <!-- Sidebar -->
    <div class="sidebar">
        <div class="sidebar-header">
            <h2>LINX</h2>
            <p>Admin Dashboard</p>
        </div>
        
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
            <a href="working-hours.php" class="menu-item active">
                <i class="fas fa-clock"></i> Working Hours
            </a>
            <a href="settings.php" class="menu-item">
                <i class="fas fa-cog"></i> Settings
            </a>
            <a href="logout.php" class="menu-item">
                <i class="fas fa-sign-out-alt"></i> Logout
            </a>
        </div>
    </div>

    <!-- Main Content -->
    <div class="main-content">
        <div class="top-bar">
            <div class="page-title">
                <h1><i class="fas fa-clock"></i> Working Hours Management</h1>
            </div>
            <a href="dashboard.php" class="back-link">
                <i class="fas fa-arrow-left"></i> Back to Dashboard
            </a>
        </div>

        <div class="content-card">
            <?php if(isset($success)): ?>
                <div class="success-message">
                    <i class="fas fa-check-circle"></i>
                    <?php echo $success; ?>
                </div>
            <?php endif; ?>

            <div class="info-box">
                <i class="fas fa-info-circle"></i>
                <div>
                    <p>Current display on website: <strong><?php echo $display_hours['setting_value']; ?></strong></p>
                    <p style="font-size: 0.9rem; margin-top: 5px;">Update the working hours below. Changes will reflect immediately on your website.</p>
                </div>
            </div>

            <form method="POST" action="">
                <table class="hours-table">
                    <thead>
                        <tr>
                            <th>Day</th>
                            <th>Opening Time</th>
                            <th>Closing Time</th>
                            <th>Closed</th>
                        </tr>
                    </thead>
                    <tbody>
                        <?php foreach($working_hours as $hour): ?>
                        <tr>
                            <td>
                                <strong><?php echo $hour['day']; ?></strong>
                                <input type="hidden" name="hours[<?php echo $hour['id']; ?>][day]" value="<?php echo $hour['day']; ?>">
                            </td>
                            <td>
                                <input type="text" name="hours[<?php echo $hour['id']; ?>][open_time]" 
                                       value="<?php echo $hour['open_time']; ?>" 
                                       class="time-input" 
                                       placeholder="e.g., 9:00 AM"
                                       <?php echo $hour['is_closed'] ? 'disabled' : ''; ?>>
                            </td>
                            <td>
                                <input type="text" name="hours[<?php echo $hour['id']; ?>][close_time]" 
                                       value="<?php echo $hour['close_time']; ?>" 
                                       class="time-input" 
                                       placeholder="e.g., 6:00 PM"
                                       <?php echo $hour['is_closed'] ? 'disabled' : ''; ?>>
                            </td>
                            <td>
                                <input type="checkbox" name="hours[<?php echo $hour['id']; ?>][is_closed]" 
                                       class="closed-checkbox"
                                       <?php echo $hour['is_closed'] ? 'checked' : ''; ?>
                                       onchange="toggleTimeInputs(this, <?php echo $hour['id']; ?>)">
                            </td>
                        </tr>
                        <?php endforeach; ?>
                    </tbody>
                </table>

                <div class="preview-box">
                    <h3><i class="fas fa-eye"></i> Live Preview</h3>
                    <p id="previewText"><?php echo $display_hours['setting_value']; ?></p>
                </div>

                <button type="submit" name="update_hours" class="btn-save">
                    <i class="fas fa-save"></i> Save Working Hours
                </button>
            </form>
        </div>
    </div>

    <script>
        function toggleTimeInputs(checkbox, id) {
            const row = checkbox.closest('tr');
            const timeInputs = row.querySelectorAll('.time-input');
            
            timeInputs.forEach(input => {
                input.disabled = checkbox.checked;
                if (checkbox.checked) {
                    input.value = 'Closed';
                } else {
                    // Reset to default values based on day
                    const day = row.querySelector('input[type="hidden"]').value;
                    const defaults = {
                        'Monday': ['8:00 AM', '6:00 PM'],
                        'Tuesday': ['8:00 AM', '6:00 PM'],
                        'Wednesday': ['8:00 AM', '6:00 PM'],
                        'Thursday': ['8:00 AM', '6:00 PM'],
                        'Friday': ['8:00 AM', '12:00 PM'],
                        'Saturday': ['8:00 AM', '6:00 PM'],
                        'Sunday': ['Closed', 'Closed']
                    };
                    
                    if (defaults[day]) {
                        input.value = input === timeInputs[0] ? defaults[day][0] : defaults[day][1];
                    }
                }
            });
            
            updatePreview();
        }

        function updatePreview() {
            const rows = document.querySelectorAll('tbody tr');
            const preview = document.getElementById('previewText');
            let displayText = '';
            
            rows.forEach((row, index) => {
                const day = row.querySelector('input[type="hidden"]').value.substring(0, 3);
                const checkbox = row.querySelector('.closed-checkbox');
                const timeInputs = row.querySelectorAll('.time-input');
                
                if (checkbox.checked) {
                    displayText += day + ': Closed, ';
                } else {
                    displayText += day + ': ' + timeInputs[0].value + ' - ' + timeInputs[1].value + ', ';
                }
            });
            
            preview.textContent = displayText.slice(0, -2);
        }

        // Initialize preview on load
        document.addEventListener('DOMContentLoaded', updatePreview);
        
        // Update preview when inputs change
        document.querySelectorAll('.time-input, .closed-checkbox').forEach(input => {
            input.addEventListener('change', updatePreview);
        });
    </script>
</body>
</html>