// dashboards/seeker/assets/js/seeker.js

// =========================================
// SEEKER DASHBOARD FUNCTIONALITY
// =========================================

// Check authentication on page load
document.addEventListener('DOMContentLoaded', function() {
    checkAuth();
    loadUserData();
    initializeEventListeners();
});

// Authentication check
function checkAuth() {
    const token = localStorage.getItem('seekerToken');
    const user = JSON.parse(localStorage.getItem('seekerUser'));
    
    if (!token || !user) {
        window.location.href = '/login.html?redirect=dashboards/seeker/';
        return;
    }
    
    // Update UI with user info
    updateUserUI(user);
}

// Load user data from API
function loadUserData() {
    // In production, this would fetch from your backend API
    // fetch('/api/seeker/get-profile')
    //     .then(response => response.json())
    //     .then(data => updateDashboard(data))
    //     .catch(error => console.error('Error:', error));
    
    console.log('Loading seeker dashboard data...');
}

// Update UI with user data
function updateUserUI(user) {
    const userNameElements = document.querySelectorAll('.user-name, .profile-name');
    userNameElements.forEach(el => {
        if (el) el.textContent = user.name || 'Aisha Mohammed';
    });
    
    const userAvatar = document.querySelector('.user-avatar, .profile-avatar');
    if (userAvatar) {
        const initials = getUserInitials(user.name || 'Aisha Mohammed');
        userAvatar.textContent = initials;
    }
}

// Get user initials from name
function getUserInitials(name) {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
}

// Initialize event listeners
function initializeEventListeners() {
    // Mobile menu toggle
    const menuBtn = document.querySelector('.mobile-menu-btn');
    if (menuBtn) {
        menuBtn.addEventListener('click', toggleSidebar);
    }
    
    // Logout button
    const logoutBtn = document.querySelector('a[href="/logout"]');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', handleLogout);
    }
    
    // Apply buttons
    document.querySelectorAll('.apply-btn').forEach(btn => {
        btn.addEventListener('click', handleApply);
    });
}

// Toggle sidebar on mobile
function toggleSidebar() {
    document.querySelector('.sidebar').classList.toggle('open');
}

// Handle logout
function handleLogout(e) {
    e.preventDefault();
    
    // Clear local storage
    localStorage.removeItem('seekerToken');
    localStorage.removeItem('seekerUser');
    
    // Redirect to login
    window.location.href = '/login.html';
}

// Handle job application
function handleApply(e) {
    e.preventDefault();
    const jobId = e.target.closest('.job-card')?.dataset.jobId;
    
    if (jobId) {
        // In production, send to backend
        // fetch('/api/seeker/apply', {
        //     method: 'POST',
        //     headers: { 'Content-Type': 'application/json' },
        //     body: JSON.stringify({ jobId })
        // })
        
        alert('Application submitted successfully!');
    }
}

// Update dashboard with real data
function updateDashboard(data) {
    // Update stats
    document.querySelector('.stat-value').textContent = data.applications || 12;
    
    // Update applications table
    // Update recommended jobs
}

// Auto-refresh data every 5 minutes
setInterval(() => {
    if (document.visibilityState === 'visible') {
        loadUserData();
    }
}, 300000);

// Handle visibility change
document.addEventListener('visibilitychange', function() {
    if (document.visibilityState === 'visible') {
        loadUserData();
    }
});