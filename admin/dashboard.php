<?php
// admin/dashboard.php
require_once '../config.php';

// Check if user is logged in
if (!isLoggedIn()) {
    redirect('login.php');
}

// Get counts for dashboard
$quote_count = $conn->query("SELECT COUNT(*) FROM quote_requests WHERE status = 'new' AND service != 'Cart Rental Inquiry'")->fetchColumn();
$cart_count = $conn->query("SELECT COUNT(*) FROM quote_requests WHERE status = 'new' AND service = 'Cart Rental Inquiry'")->fetchColumn();
$career_count = $conn->query("SELECT COUNT(*) FROM career_applications WHERE status = 'new'")->fetchColumn();
$contact_count = $conn->query("SELECT COUNT(*) FROM contact_messages WHERE status = 'new'")->fetchColumn();

$total_quotes = $conn->query("SELECT COUNT(*) FROM quote_requests WHERE service != 'Cart Rental Inquiry'")->fetchColumn();
$total_cart = $conn->query("SELECT COUNT(*) FROM quote_requests WHERE service = 'Cart Rental Inquiry'")->fetchColumn();

$total_careers = $conn->query("SELECT COUNT(*) FROM career_applications")->fetchColumn();
$total_contacts = $conn->query("SELECT COUNT(*) FROM contact_messages")->fetchColumn();

// Get recent submissions
$recent_quotes = $conn->query("SELECT * FROM quote_requests ORDER BY created_at DESC LIMIT 5");
$recent_careers = $conn->query("SELECT * FROM career_applications ORDER BY created_at DESC LIMIT 5");
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>LINX Admin Dashboard</title>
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

        /* Sidebar */
        .sidebar {
            width: 280px;
            background: linear-gradient(180deg, var(--dark) 0%, #1a1f2e 100%);
            color: white;
            height: 100vh;
            position: fixed;
            overflow-y: auto;
            transition: all 0.3s ease;
            box-shadow: 2px 0 20px rgba(0, 0, 0, 0.1);
        }

        .sidebar-header {
            padding: 30px 20px;
            text-align: center;
            border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        }

        .sidebar-header h2 {
            color: var(--primary);
            font-size: 2rem;
            margin-bottom: 5px;
        }

        .sidebar-header p {
            color: var(--light-gray);
            font-size: 0.85rem;
            opacity: 0.8;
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
            font-size: 1.2rem;
        }

        .menu-item .badge {
            background: var(--primary);
            color: white;
            padding: 3px 8px;
            border-radius: 20px;
            font-size: 0.7rem;
            margin-left: auto;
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
            margin-bottom: 5px;
        }

        .page-title p {
            color: var(--gray);
            font-size: 0.9rem;
        }

        .user-info {
            display: flex;
            align-items: center;
            gap: 20px;
        }

        .user-info span {
            color: var(--gray);
        }

        .logout-btn {
            background: var(--light-gray);
            color: var(--primary);
            padding: 10px 20px;
            border-radius: 10px;
            text-decoration: none;
            font-weight: 600;
            transition: all 0.3s ease;
            display: flex;
            align-items: center;
            gap: 8px;
        }

        .logout-btn:hover {
            background: var(--primary);
            color: white;
        }

        /* Stats Grid */
        .stats-grid {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 25px;
            margin-bottom: 30px;
        }

        .stat-card {
            background: white;
            padding: 25px;
            border-radius: 15px;
            box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
            transition: all 0.3s ease;
            position: relative;
            overflow: hidden;
        }

        .stat-card::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 4px;
            background: var(--primary);
            transform: translateX(-100%);
            transition: all 0.3s ease;
        }

        .stat-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
        }

        .stat-card:hover::before {
            transform: translateX(0);
        }

        .stat-icon {
            width: 60px;
            height: 60px;
            background: linear-gradient(135deg, var(--primary), var(--accent));
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            margin-bottom: 15px;
        }

        .stat-icon i {
            font-size: 1.8rem;
            color: white;
        }

        .stat-details h3 {
            font-size: 2rem;
            color: var(--dark);
            margin-bottom: 5px;
        }

        .stat-details p {
            color: var(--gray);
            font-size: 0.9rem;
        }

        .stat-badge {
            position: absolute;
            top: 20px;
            right: 20px;
            background: var(--primary);
            color: white;
            padding: 5px 10px;
            border-radius: 20px;
            font-size: 0.8rem;
        }

        /* Tables */
        .recent-section {
            background: white;
            border-radius: 15px;
            padding: 25px;
            box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
            margin-bottom: 30px;
        }

        .section-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 20px;
            padding-bottom: 15px;
            border-bottom: 2px solid var(--light-gray);
        }

        .section-header h2 {
            color: var(--dark);
            font-size: 1.3rem;
            display: flex;
            align-items: center;
            gap: 10px;
        }

        .section-header h2 i {
            color: var(--primary);
        }

        .view-all {
            color: var(--primary);
            text-decoration: none;
            font-weight: 600;
            font-size: 0.9rem;
            transition: all 0.3s ease;
        }

        .view-all:hover {
            color: var(--accent);
        }

        .data-table {
            width: 100%;
            border-collapse: collapse;
        }

        .data-table th {
            text-align: left;
            padding: 15px 10px;
            color: var(--gray);
            font-weight: 600;
            font-size: 0.85rem;
            border-bottom: 1px solid var(--light-gray);
        }

        .data-table td {
            padding: 15px 10px;
            color: var(--dark);
            border-bottom: 1px solid var(--light-gray);
        }

        .data-table tr:hover td {
            background: var(--light-gray);
        }

        .status-badge {
            padding: 5px 12px;
            border-radius: 20px;
            font-size: 0.8rem;
            font-weight: 600;
            display: inline-block;
        }

        .status-new {
            background: #FEE2E2;
            color: var(--primary);
        }

        .status-read {
            background: #E5E7EB;
            color: var(--gray);
        }

        .status-reviewed {
            background: #DBEAFE;
            color: var(--secondary);
        }

        /* Quick Actions */
        .quick-actions {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 20px;
        }

        .action-card {
            background: white;
            padding: 25px;
            border-radius: 15px;
            text-align: center;
            transition: all 0.3s ease;
            cursor: pointer;
            border: 2px solid transparent;
        }

        .action-card:hover {
            border-color: var(--primary);
            transform: translateY(-5px);
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
        }

        .action-card i {
            font-size: 2rem;
            color: var(--primary);
            margin-bottom: 15px;
        }

        .action-card h3 {
            color: var(--dark);
            margin-bottom: 10px;
            font-size: 1.1rem;
        }

        .action-card p {
            color: var(--gray);
            font-size: 0.9rem;
        }

        /* Responsive */
        @media (max-width: 1024px) {
            .stats-grid {
                grid-template-columns: repeat(2, 1fr);
            }
            
            .quick-actions {
                grid-template-columns: repeat(2, 1fr);
            }
        }

        @media (max-width: 768px) {
            .sidebar {
                transform: translateX(-100%);
                z-index: 1000;
            }
            
            .main-content {
                margin-left: 0;
            }
            
            .stats-grid {
                grid-template-columns: 1fr;
            }
            
            .quick-actions {
                grid-template-columns: 1fr;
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
            <a href="dashboard.php" class="menu-item active">
                <i class="fas fa-home"></i>
                <span>Dashboard</span>
            </a>
            <a href="quotes.php" class="menu-item">
                <i class="fas fa-file-invoice"></i>
                <span>Quote Requests</span>
                <?php if($quote_count > 0): ?>
                    <span class="badge"><?php echo $quote_count; ?></span>
                <?php endif; ?>
            </a>
            <a href="quotes.php?type=cart" class="menu-item">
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

    <!-- Main Content -->
    <div class="main-content">
        <div class="top-bar">
            <div class="page-title">
                <h1>Welcome Back, Admin</h1>
                <p>Here's what's happening with your website today.</p>
            </div>
            <div class="user-info">
                <span><i class="fas fa-calendar"></i> <?php echo date('l, F j, Y'); ?></span>
                <a href="logout.php" class="logout-btn">
                    <i class="fas fa-sign-out-alt"></i> Logout
                </a>
            </div>
        </div>

        <!-- Statistics Cards -->
        <div class="stats-grid">
            <div class="stat-card">
                <div class="stat-icon">
                    <i class="fas fa-file-invoice"></i>
                </div>
                <div class="stat-details">
                    <h3><?php echo $total_quotes; ?></h3>
                    <p>Total Quote Requests</p>
                </div>
                <?php if($quote_count > 0): ?>
                    <div class="stat-badge"><?php echo $quote_count; ?> new</div>
                <?php endif; ?>
            </div>

            <div class="stat-card">
                <div class="stat-icon" style="background: linear-gradient(135deg, var(--secondary), #3B82F6);">
                    <i class="fas fa-shopping-cart"></i>
                </div>
                <div class="stat-details">
                    <h3><?php echo $total_cart; ?></h3>
                    <p>Total Cart Inquiries</p>
                </div>
                <?php if($cart_count > 0): ?>
                    <div class="stat-badge" style="background: var(--secondary);"><?php echo $cart_count; ?> new</div>
                <?php endif; ?>
            </div>

            <div class="stat-card">

                <div class="stat-details">
                    <h3><?php echo $total_careers; ?></h3>
                    <p>Career Applications</p>
                </div>
                <?php if($career_count > 0): ?>
                    <div class="stat-badge"><?php echo $career_count; ?> new</div>
                <?php endif; ?>
            </div>

            <div class="stat-card">
                <div class="stat-icon">
                    <i class="fas fa-envelope"></i>
                </div>
                <div class="stat-details">
                    <h3><?php echo $total_contacts; ?></h3>
                    <p>Contact Messages</p>
                </div>
                <?php if($contact_count > 0): ?>
                    <div class="stat-badge"><?php echo $contact_count; ?> new</div>
                <?php endif; ?>
            </div>

            <div class="stat-card">
                <div class="stat-icon">
                    <i class="fas fa-clock"></i>
                </div>
                <div class="stat-details">
                    <h3>7</h3>
                    <p>Working Days</p>
                </div>
            </div>
        </div>

        <!-- Recent Quote Requests -->
        <div class="recent-section">
            <div class="section-header">
                <h2><i class="fas fa-file-invoice"></i> Recent Quote Requests</h2>
                <a href="quotes.php" class="view-all">View All <i class="fas fa-arrow-right"></i></a>
            </div>
            
            <table class="data-table">
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Service</th>
                        <th>Phone</th>
                        <th>Date</th>
                        <th>Status</th>
                    </tr>
                </thead>
                <tbody>
                    <?php while($quote = $recent_quotes->fetch()): ?>
                    <tr>
                        <td><?php echo htmlspecialchars($quote['name']); ?></td>
                        <td><?php echo htmlspecialchars($quote['service']); ?></td>
                        <td><?php echo htmlspecialchars($quote['phone']); ?></td>
                        <td><?php echo date('M d, Y', strtotime($quote['created_at'])); ?></td>
                        <td>
                            <span class="status-badge status-<?php echo $quote['status']; ?>">
                                <?php echo ucfirst($quote['status']); ?>
                            </span>
                        </td>
                    </tr>
                    <?php endwhile; ?>
                </tbody>
            </table>
        </div>

        <!-- Recent Career Applications -->
        <div class="recent-section">
            <div class="section-header">
                <h2><i class="fas fa-briefcase"></i> Recent Career Applications</h2>
                <a href="careers.php" class="view-all">View All <i class="fas fa-arrow-right"></i></a>
            </div>
            
            <table class="data-table">
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Position</th>
                        <th>Experience</th>
                        <th>Date</th>
                        <th>Status</th>
                    </tr>
                </thead>
                <tbody>
                    <?php while($career = $recent_careers->fetch()): ?>
                    <tr>
                        <td><?php echo htmlspecialchars($career['full_name']); ?></td>
                        <td><?php echo htmlspecialchars($career['position']); ?></td>
                        <td><?php echo htmlspecialchars($career['experience']); ?></td>
                        <td><?php echo date('M d, Y', strtotime($career['created_at'])); ?></td>
                        <td>
                            <span class="status-badge status-<?php echo $career['status']; ?>">
                                <?php echo ucfirst($career['status']); ?>
                            </span>
                        </td>
                    </tr>
                    <?php endwhile; ?>
                </tbody>
            </table>
        </div>

        <!-- Quick Actions -->
        <h2 style="margin-bottom: 20px; color: var(--dark);">Quick Actions</h2>
        <div class="quick-actions">
            <div class="action-card" onclick="location.href='working-hours.php'">
                <i class="fas fa-clock"></i>
                <h3>Update Working Hours</h3>
                <p>Modify business hours and holiday schedules</p>
            </div>
            
            <div class="action-card" onclick="location.href='settings.php'">
                <i class="fas fa-cog"></i>
                <h3>Site Settings</h3>
                <p>Update contact information and company details</p>
            </div>
            
            <div class="action-card" onclick="location.href='../index.html'" target="_blank">
                <i class="fas fa-globe"></i>
                <h3>View Website</h3>
                <p>See your live website</p>
            </div>
        </div>
    </div>
</body>
</html>