<?php
// admin/quotes.php
require_once '../config.php';

if (!isLoggedIn()) {
    redirect('login.php');
}

// Handle status update
if (isset($_POST['update_status'])) {
    $id = sanitize($_POST['id']);
    $status = sanitize($_POST['status']);
    $stmt = $conn->prepare("UPDATE quote_requests SET status = :status WHERE id = :id");
    $stmt->execute([':status' => $status, ':id' => $id]);
}

// Get filter type
$type = $_GET['type'] ?? '';
$is_cart = ($type === 'cart');

// Get all quotes with filtering
if ($is_cart) {
    $quotes = $conn->query("SELECT * FROM quote_requests WHERE service = 'Cart Rental Inquiry' ORDER BY created_at DESC");
} else {
    $quotes = $conn->query("SELECT * FROM quote_requests WHERE service != 'Cart Rental Inquiry' ORDER BY created_at DESC");
}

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
    <title>Quote Requests - LINX Admin</title>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        :root {
            --primary: #DC2626; --secondary: #1E3A8A; --accent: #EF4444;
            --light: #FFFFFF; --dark: #111827; --gray: #6B7280; --light-gray: #F3F4F6;
        }
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background: var(--light-gray); display: flex; min-height: 100vh; }
        
        /* Sidebar */
        .sidebar { width: 280px; background: linear-gradient(180deg, var(--dark) 0%, #1a1f2e 100%); color: white; height: 100vh; position: fixed; overflow-y: auto; box-shadow: 2px 0 20px rgba(0, 0, 0, 0.1); }
        .sidebar-header { padding: 30px 20px; text-align: center; border-bottom: 1px solid rgba(255, 255, 255, 0.1); }
        .sidebar-header h2 { color: var(--primary); font-size: 2rem; margin-bottom: 5px; }
        .sidebar-header p { color: var(--light-gray); font-size: 0.85rem; opacity: 0.8; }
        .sidebar-menu { padding: 20px 0; }
        .menu-item { padding: 15px 25px; display: flex; align-items: center; gap: 15px; color: var(--light-gray); text-decoration: none; transition: all 0.3s ease; border-left: 4px solid transparent; }
        .menu-item:hover, .menu-item.active { background: rgba(220, 38, 38, 0.1); border-left-color: var(--primary); color: white; }
        .menu-item i { width: 20px; font-size: 1.2rem; }
        .menu-item .badge { background: var(--primary); color: white; padding: 3px 8px; border-radius: 20px; font-size: 0.7rem; margin-left: auto; }

        /* Main Content */
        .main-content { flex: 1; margin-left: 280px; padding: 30px; }
        .top-bar { background: white; padding: 20px 30px; border-radius: 15px; box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05); margin-bottom: 30px; display: flex; justify-content: space-between; align-items: center; }
        .top-bar h1 { color: var(--dark); font-size: 1.8rem; display: flex; align-items: center; gap: 10px; }
        .top-bar h1 i { color: var(--primary); }
        .back-link { color: var(--gray); text-decoration: none; display: flex; align-items: center; gap: 8px; transition: all 0.3s ease; font-weight: 600; }
        .back-link:hover { color: var(--primary); }

        /* Content Card */
        .content-card { background: white; border-radius: 15px; padding: 30px; box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05); }
        .data-table { width: 100%; border-collapse: collapse; }
        .data-table th { text-align: left; padding: 15px; background: var(--light-gray); color: var(--dark); font-weight: 600; font-size: 0.85rem; }
        .data-table td { padding: 15px; border-bottom: 1px solid var(--light-gray); color: var(--dark); }
        .data-table tr:hover td { background: var(--light-gray); }

        /* Status Styling */
        .status-select { padding: 5px 10px; border-radius: 20px; border: 1px solid var(--light-gray); font-size: 0.85rem; font-weight: 600; cursor: pointer; }
        .status-new { background: #FEE2E2; color: var(--primary); }
        .status-read { background: #E5E7EB; color: var(--gray); }
        .status-replied { background: #DBEAFE; color: var(--secondary); }
        .status-archived { background: #D1D5DB; color: var(--dark); }

        .btn-view { background: transparent; color: var(--primary); border: 1px solid var(--primary); padding: 5px 10px; border-radius: 5px; cursor: pointer; transition: all 0.3s ease; }
        .btn-view:hover { background: var(--primary); color: white; }

        @media (max-width: 768px) {
            .sidebar { transform: translateX(-100%); }
            .main-content { margin-left: 0; }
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
            <a href="dashboard.php" class="menu-item">
                <i class="fas fa-home"></i>
                <span>Dashboard</span>
            </a>
            <a href="quotes.php" class="menu-item <?php echo !$is_cart ? 'active' : ''; ?>">
                <i class="fas fa-file-invoice"></i>
                <span>Quote Requests</span>
                <?php if($quote_count > 0): ?>
                    <span class="badge"><?php echo $quote_count; ?></span>
                <?php endif; ?>
            </a>
            <a href="quotes.php?type=cart" class="menu-item <?php echo $is_cart ? 'active' : ''; ?>">
                <i class="fas fa-shopping-cart"></i>
                <span>Cart Inquiries</span>
                <?php if($cart_count > 0): ?>
                    <span class="badge" style="background: var(--secondary);"><?php echo $cart_count; ?></span>
                <?php endif; ?>
            </a>

            <a href="careers.php" class="menu-item">
                <i class="fas fa-briefcase"></i>
                <span>Career Applications</span>
                <?php if($career_count > 0): ?>
                    <span class="badge"><?php echo $career_count; ?></span>
                <?php endif; ?>
            </a>
            <a href="contacts.php" class="menu-item">
                <i class="fas fa-envelope"></i>
                <span>Contact Messages</span>
                <?php if($contact_count > 0): ?>
                    <span class="badge"><?php echo $contact_count; ?></span>
                <?php endif; ?>
            </a>
            <a href="working-hours.php" class="menu-item">
                <i class="fas fa-clock"></i>
                <span>Working Hours</span>
            </a>
            <a href="settings.php" class="menu-item">
                <i class="fas fa-cog"></i>
                <span>Settings</span>
            </a>
            <a href="logout.php" class="menu-item">
                <i class="fas fa-sign-out-alt"></i>
                <span>Logout</span>
            </a>
        </div>
    </div>
    
    <div class="main-content">
        <div class="top-bar">
            <h1><i class="fas <?php echo $is_cart ? 'fa-shopping-cart' : 'fa-file-invoice'; ?>"></i> <?php echo $is_cart ? 'Cart Rental Inquiries' : 'Quote Requests'; ?></h1>
            <a href="dashboard.php" class="back-link"><i class="fas fa-arrow-left"></i> Back to Dashboard</a>
        </div>

        
        <div class="content-card">
            <table class="data-table">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Phone</th>
                        <?php if($is_cart): ?>
                            <th>Equipment</th>
                            <th>Start Date</th>
                            <th>End Date</th>
                        <?php else: ?>
                            <th>Service</th>
                            <th>Date</th>
                        <?php endif; ?>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    <?php while($quote = $quotes->fetch()): ?>
                    <tr>
                        <td>#<?php echo $quote['id']; ?></td>
                        <td><?php echo htmlspecialchars($quote['name']); ?></td>
                        <td><?php echo htmlspecialchars($quote['email']); ?></td>
                        <td><?php echo htmlspecialchars($quote['phone']); ?></td>
                        <?php if($is_cart): ?>
                            <td style="font-size: 0.85rem; line-height: 1.5; min-width: 300px; vertical-align: top;" title="<?php echo htmlspecialchars($quote['equipment_list'] ?? ''); ?>">
                                <?php echo htmlspecialchars($quote['equipment_list'] ?? 'N/A'); ?>
                            </td>
                            <td><?php echo $quote['start_date'] ? date('d, M, Y', strtotime($quote['start_date'])) : 'N/A'; ?></td>
                            <td><?php echo $quote['end_date'] ? date('d, M, Y', strtotime($quote['end_date'])) : 'N/A'; ?></td>
                        <?php else: ?>
                            <td><?php echo htmlspecialchars($quote['service']); ?></td>
                            <td><?php echo date('d, M, Y', strtotime($quote['created_at'])); ?></td>
                        <?php endif; ?>
                        <td>
                            <form method="POST" style="display: inline;">
                                <input type="hidden" name="id" value="<?php echo $quote['id']; ?>">
                                <select name="status" class="status-select status-<?php echo $quote['status']; ?>" onchange="this.form.submit()">
                                    <option value="new" <?php echo $quote['status'] == 'new' ? 'selected' : ''; ?>>New</option>
                                    <option value="read" <?php echo $quote['status'] == 'read' ? 'selected' : ''; ?>>Read</option>
                                    <option value="replied" <?php echo $quote['status'] == 'replied' ? 'selected' : ''; ?>>Replied</option>
                                    <option value="archived" <?php echo $quote['status'] == 'archived' ? 'selected' : ''; ?>>Archived</option>
                                </select>
                                <input type="hidden" name="update_status" value="1">
                            </form>
                        </td>
                        <td>
                            <button class="btn-view" onclick="alert('Inquiry Details:\nName: <?php echo addslashes($quote['name']); ?>\nPhone: <?php echo addslashes($quote['phone']); ?>\nEmail: <?php echo addslashes($quote['email']); ?>\n\n<?php if($is_cart): ?>Equipment: <?php echo addslashes($quote['equipment_list']); ?>\nStart Date: <?php echo $quote['start_date']; ?>\nEnd Date: <?php echo $quote['end_date']; ?><?php else: ?>Service: <?php echo addslashes($quote['service']); ?><?php endif; ?>\n\nMessage:\n<?php echo addslashes(str_replace(["\r", "\n"], [' ', ' '], $quote['message'])); ?>')">
                                <i class="fas fa-eye"></i> View
                            </button>
                        </td>
                    </tr>
                    <?php endwhile; ?>
                </tbody>
            </table>
        </div>
    </div>
</body>
</html>