// SIM RS - Dashboard JavaScript
// This file will handle dashboard functionality

// API Base URL - Update this with your server URL
const API_BASE_URL = 'http://localhost:3000/api';

// Initialize dashboard when page loads
document.addEventListener('DOMContentLoaded', function() {
    loadDashboardData();
    loadAlerts();
    loadRecentActivities();
    
    // Refresh data every 5 minutes
    setInterval(() => {
        loadDashboardData();
        loadAlerts();
        loadRecentActivities();
    }, 300000);
});

// Load dashboard statistics
async function loadDashboardData() {
    try {
        // TODO: Replace with actual API calls when backend is ready
        // For now, using placeholder data
        
        // Simulate API calls
        const [totalItems, lowStock, expiringSoon, pendingPO] = await Promise.all([
            fetchDashboardStat('items/count'),
            fetchDashboardStat('stock/low'),
            fetchDashboardStat('batches/expiring'),
            fetchDashboardStat('purchase-orders/pending')
        ]);
        
        // Update UI
        document.getElementById('totalItems').textContent = totalItems || 0;
        document.getElementById('lowStock').textContent = lowStock || 0;
        document.getElementById('expiringSoon').textContent = expiringSoon || 0;
        document.getElementById('pendingPO').textContent = pendingPO || 0;
        
    } catch (error) {
        console.error('Error loading dashboard data:', error);
        // Show placeholder data on error
        document.getElementById('totalItems').textContent = '-';
        document.getElementById('lowStock').textContent = '-';
        document.getElementById('expiringSoon').textContent = '-';
        document.getElementById('pendingPO').textContent = '-';
    }
}

// Fetch dashboard statistic (placeholder function)
async function fetchDashboardStat(endpoint) {
    try {
        const response = await fetch(`${API_BASE_URL}/${endpoint}`);
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        const data = await response.json();
        return data.count || data.total || 0;
    } catch (error) {
        // Return null if API is not available (for development)
        console.warn(`API endpoint ${endpoint} not available yet:`, error);
        return null;
    }
}

// Load alerts and notifications
async function loadAlerts() {
    const alertsList = document.getElementById('alertsList');
    
    try {
        // TODO: Replace with actual API call
        const alerts = [
            {
                type: 'warning',
                message: '5 item dengan stok rendah',
                link: 'pages/stock.html?filter=low'
            },
            {
                type: 'danger',
                message: '3 batch akan expired dalam 30 hari',
                link: 'pages/batches.html?filter=expiring'
            }
        ];
        
        if (alerts.length === 0) {
            alertsList.innerHTML = '<p class="text-muted text-center mb-0">Tidak ada alert</p>';
            return;
        }
        
        alertsList.innerHTML = alerts.map(alert => `
            <div class="alert alert-${alert.type} alert-dismissible fade show" role="alert">
                <i class="bi bi-exclamation-triangle me-2"></i>
                <a href="${alert.link}" class="alert-link">${alert.message}</a>
                <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
            </div>
        `).join('');
        
    } catch (error) {
        console.error('Error loading alerts:', error);
        alertsList.innerHTML = '<p class="text-danger text-center">Error memuat alert</p>';
    }
}

// Load recent activities
async function loadRecentActivities() {
    const activitiesList = document.getElementById('recentActivities');
    
    try {
        // TODO: Replace with actual API call
        const activities = [
            {
                icon: 'bi-box-arrow-in-down',
                color: 'success',
                message: 'Penerimaan barang - PO-2024-001',
                time: '2 jam lalu'
            },
            {
                icon: 'bi-cart-check',
                color: 'primary',
                message: 'Purchase Order baru dibuat',
                time: '5 jam lalu'
            },
            {
                icon: 'bi-arrow-repeat',
                color: 'warning',
                message: 'Penyesuaian stok dilakukan',
                time: '1 hari lalu'
            }
        ];
        
        if (activities.length === 0) {
            activitiesList.innerHTML = '<p class="text-muted text-center mb-0">Tidak ada aktivitas</p>';
            return;
        }
        
        activitiesList.innerHTML = activities.map(activity => `
            <div class="d-flex align-items-center mb-3">
                <i class="bi ${activity.icon} text-${activity.color} fs-4 me-3"></i>
                <div class="flex-grow-1">
                    <p class="mb-0">${activity.message}</p>
                    <small class="text-muted">${activity.time}</small>
                </div>
            </div>
        `).join('');
        
    } catch (error) {
        console.error('Error loading activities:', error);
        activitiesList.innerHTML = '<p class="text-danger text-center">Error memuat aktivitas</p>';
    }
}

