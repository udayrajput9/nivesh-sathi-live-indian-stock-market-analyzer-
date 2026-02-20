// Nivesh Sathi - Main Application JavaScript for Docker Deployment

// Global Application State
class NiveshSathiApp {
    constructor() {
        this.currentUser = null;
        this.currentPage = 'dashboard';
        this.isLoggedIn = false;
        this.notifications = [];
        this.stocks = [];
        this.charts = {};

        // Initialize app
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.loadMockData();
        this.showLoadingScreen();

        // Simulate app loading
        setTimeout(() => {
            this.hideLoadingScreen();
            this.showLoginScreen();
        }, 2000);
    }

    setupEventListeners() {
        // Login form
        const loginForm = document.getElementById('login-form');
        if (loginForm) {
            loginForm.addEventListener('submit', this.handleLogin.bind(this));
        }

        // Signup form
        const signupForm = document.getElementById('signup-form');
        if (signupForm) {
            signupForm.addEventListener('submit', this.handleSignup.bind(this));
        }

        // Mobile menu toggle
        const menuToggle = document.getElementById('menu-toggle');
        const sidebarClose = document.getElementById('sidebar-close');
        const mobileOverlay = document.getElementById('mobile-overlay');

        if (menuToggle) {
            menuToggle.addEventListener('click', this.toggleSidebar.bind(this));
        }

        if (sidebarClose) {
            sidebarClose.addEventListener('click', this.closeSidebar.bind(this));
        }

        if (mobileOverlay) {
            mobileOverlay.addEventListener('click', this.closeSidebar.bind(this));
        }

        // Navigation
        document.querySelectorAll('.nav-item').forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                const page = item.getAttribute('data-page');
                if (page) {
                    this.navigateToPage(page);
                }
            });
        });

        // Notification button
        const notificationBtn = document.getElementById('notification-btn');
        if (notificationBtn) {
            notificationBtn.addEventListener('click', this.toggleNotifications.bind(this));
        }

        // Password visibility toggle
        document.querySelectorAll('.password-toggle').forEach(btn => {
            btn.addEventListener('click', this.togglePasswordVisibility.bind(this));
        });

        // Password strength checker
        const passwordInput = document.getElementById('new-password');
        if (passwordInput) {
            passwordInput.addEventListener('input', this.checkPasswordStrength.bind(this));
        }
    }

    loadMockData() {
        // Mock user data
        this.users = [
            {
                id: 1,
                username: 'premium_user',
                name: 'Premium User',
                email: 'premium@niveshsathi.com',
                subscription: 'Premium',
                coins: 2500,
                level: 4,
                role: 'user'
            },
            {
                id: 2,
                username: 'basic_user',
                name: 'Basic User',
                email: 'basic@niveshsathi.com',
                subscription: 'Basic',
                coins: 100,
                level: 1,
                role: 'user'
            },
            {
                id: 3,
                username: 'admin',
                name: 'Administrator',
                email: 'admin@niveshsathi.com',
                subscription: 'Premium',
                coins: 5000,
                level: 5,
                role: 'admin'
            }
        ];

        // Mock stock data
        this.stocks = [
            {
                symbol: 'RELIANCE',
                name: 'Reliance Industries Ltd',
                price: 2847.30,
                change: -8.70,
                changePercent: -0.30,
                volume: 6500000,
                trend: 'neutral'
            },
            {
                symbol: 'TCS',
                name: 'Tata Consultancy Services',
                price: 4125.60,
                change: 45.80,
                changePercent: 1.12,
                volume: 2800000,
                trend: 'bullish'
            },
            {
                symbol: 'HDFCBANK',
                name: 'HDFC Bank Ltd',
                price: 1634.25,
                change: 18.45,
                changePercent: 1.14,
                volume: 8900000,
                trend: 'bullish'
            },
            {
                symbol: 'INFY',
                name: 'Infosys Ltd',
                price: 1789.40,
                change: -12.60,
                changePercent: -0.70,
                volume: 4200000,
                trend: 'bearish'
            },
            {
                symbol: 'ITC',
                name: 'ITC Ltd',
                price: 452.30,
                change: 8.45,
                changePercent: 1.90,
                volume: 12500000,
                trend: 'bullish'
            }
        ];

        // Mock notifications
        this.notifications = [
            {
                id: 1,
                title: 'Operator Activity Detected',
                message: 'Strong buying detected in TCS with 92% confidence',
                type: 'operator',
                read: false,
                timestamp: new Date(Date.now() - 15 * 60 * 1000)
            },
            {
                id: 2,
                title: 'Price Alert',
                message: 'RELIANCE has crossed your target price of ₹2850',
                type: 'alert',
                read: false,
                timestamp: new Date(Date.now() - 30 * 60 * 1000)
            },
            {
                id: 3,
                title: 'Market Update',
                message: 'Nifty 50 up 0.8% in morning session',
                type: 'market',
                read: true,
                timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000)
            }
        ];

        // Mock activity
        this.recentActivity = [
            {
                id: 1,
                type: 'operator',
                title: 'Operator Entry Detected',
                description: 'Smart money entry in TCS with high confidence',
                timestamp: new Date(Date.now() - 10 * 60 * 1000)
            },
            {
                id: 2,
                type: 'watchlist',
                title: 'Stock Added to Watchlist',
                description: 'Added HDFCBANK to "Banking Stocks" watchlist',
                timestamp: new Date(Date.now() - 45 * 60 * 1000)
            },
            {
                id: 3,
                type: 'pattern',
                title: 'Pattern Detected',
                description: 'Bullish breakout pattern in ITC',
                timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000)
            }
        ];
    }

    showLoadingScreen() {
        const loadingScreen = document.getElementById('loading-screen');
        if (loadingScreen) {
            loadingScreen.style.display = 'flex';
        }
    }

    hideLoadingScreen() {
        const loadingScreen = document.getElementById('loading-screen');
        if (loadingScreen) {
            loadingScreen.style.display = 'none';
        }
    }

    showLoginScreen() {
        this.showScreen('login-screen');
    }

    showSignupScreen() {
        this.showScreen('signup-screen');
    }

    showScreen(screenId) {
        // Hide all screens
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });

        // Show target screen
        const targetScreen = document.getElementById(screenId);
        if (targetScreen) {
            targetScreen.classList.add('active');
        }
    }

    handleLogin(e) {
        e.preventDefault();

        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;

        if (!username || !password) {
            this.showAlert('Please fill in all fields', 'error');
            return;
        }

        // Show loading
        this.showLoading(true);

        // Simulate login process
        setTimeout(() => {
            // Mock authentication - in real app, this would be an API call
            this.currentUser = {
                id: 1,
                username: username,
                name: username.charAt(0).toUpperCase() + username.slice(1),
                email: `${username}@niveshsathi.com`,
                subscription: 'Basic',
                coins: 100,
                level: 1,
                role: 'user'
            };

            this.isLoggedIn = true;
            this.showLoading(false);
            this.showAlert('Login successful!', 'success');
            this.showDashboard();
        }, 1500);
    }

    handleSignup(e) {
        e.preventDefault();

        const firstName = document.getElementById('first-name').value;
        const lastName = document.getElementById('last-name').value;
        const email = document.getElementById('email').value;
        const username = document.getElementById('new-username').value;
        const password = document.getElementById('new-password').value;
        const agreeTerms = document.getElementById('agree-terms').checked;

        if (!firstName || !lastName || !email || !username || !password) {
            this.showAlert('Please fill in all fields', 'error');
            return;
        }

        if (!agreeTerms) {
            this.showAlert('Please agree to the Terms of Service', 'error');
            return;
        }

        if (password.length < 8) {
            this.showAlert('Password must be at least 8 characters long', 'error');
            return;
        }

        // Show loading
        this.showLoading(true);

        // Simulate signup process
        setTimeout(() => {
            this.currentUser = {
                id: Date.now(),
                username: username,
                name: `${firstName} ${lastName}`,
                email: email,
                subscription: 'Basic',
                coins: 100,
                level: 1,
                role: 'user'
            };

            this.isLoggedIn = true;
            this.showLoading(false);
            this.showAlert('Account created successfully!', 'success');
            this.showDashboard();
        }, 2000);
    }

    loginDemo(button) {
        const userType = button.getAttribute('data-user');

        // Show loading
        this.showLoading(true);

        setTimeout(() => {
            let user;
            switch (userType) {
                case 'Premium':
                    user = this.users.find(u => u.subscription === 'Premium');
                    break;
                case 'Admin':
                    user = this.users.find(u => u.role === 'admin');
                    break;
                default:
                    user = this.users.find(u => u.subscription === 'Basic');
            }

            this.currentUser = user;
            this.isLoggedIn = true;
            this.showLoading(false);
            this.showAlert(`Logged in as ${userType} user!`, 'success');
            this.showDashboard();
        }, 1000);
    }

    showDashboard() {
        this.showScreen('dashboard-screen');
        this.updateUserInterface();
        this.initializeDashboard();
        this.createMarketChart();
        this.loadTopStocks();
        this.loadRecentActivity();
        this.updateNotificationCount();
    }

    updateUserInterface() {
        if (!this.currentUser) return;

        // Update user info in sidebar
        const sidebarUsername = document.getElementById('sidebar-username');
        const sidebarSubscription = document.getElementById('sidebar-subscription');
        const userCoins = document.getElementById('user-coins');
        const userLevel = document.getElementById('user-level');
        const userInitials = document.getElementById('user-initials');
        const dashboardCoins = document.getElementById('dashboard-coins');

        if (sidebarUsername) sidebarUsername.textContent = this.currentUser.name;
        if (sidebarSubscription) sidebarSubscription.textContent = `${this.currentUser.subscription} Plan`;
        if (userCoins) userCoins.textContent = this.currentUser.coins;
        if (userLevel) userLevel.textContent = this.currentUser.level;
        if (dashboardCoins) dashboardCoins.textContent = this.currentUser.coins;

        if (userInitials) {
            const initials = this.currentUser.name.split(' ').map(n => n[0]).join('').toUpperCase();
            userInitials.textContent = initials;
        }

        // Show admin menu if user is admin
        if (this.currentUser.role === 'admin') {
            document.querySelectorAll('.admin-only').forEach(el => {
                el.classList.remove('hidden');
                el.classList.add('visible');
            });
        }

        // Update premium features visibility
        if (this.currentUser.subscription === 'Premium' || this.currentUser.role === 'admin') {
            document.querySelectorAll('.premium-feature').forEach(el => {
                el.style.opacity = '1';
            });
        }
    }

    initializeDashboard() {
        // Set active navigation
        this.setActiveNavigation('dashboard');
    }

    setActiveNavigation(page) {
        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.remove('active');
        });

        const activeItem = document.querySelector(`[data-page="${page}"]`);
        if (activeItem) {
            activeItem.classList.add('active');
        }

        this.currentPage = page;
    }

    createMarketChart() {
        const canvas = document.getElementById('market-chart');
        if (!canvas) return;

        const ctx = canvas.getContext('2d');

        // Destroy existing chart
        if (this.charts.marketChart) {
            this.charts.marketChart.destroy();
        }

        // Generate mock market data
        const labels = [];
        const data = [];
        const now = new Date();

        for (let i = 29; i >= 0; i--) {
            const date = new Date(now);
            date.setDate(date.getDate() - i);
            labels.push(date.toLocaleDateString());

            // Simulate market movement
            const baseValue = 18500;
            const randomVariation = (Math.random() - 0.5) * 200;
            const trendValue = i * 5; // Slight upward trend
            data.push(baseValue + randomVariation + trendValue);
        }

        this.charts.marketChart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: labels,
                datasets: [{
                    label: 'Nifty 50',
                    data: data,
                    borderColor: '#218097',
                    backgroundColor: 'rgba(33, 128, 151, 0.1)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4,
                    pointRadius: 0,
                    pointHoverRadius: 6
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        mode: 'index',
                        intersect: false,
                        backgroundColor: 'rgba(0, 0, 0, 0.8)',
                        titleColor: '#ffffff',
                        bodyColor: '#ffffff',
                        borderColor: '#218097',
                        borderWidth: 1
                    }
                },
                scales: {
                    x: {
                        display: true,
                        grid: {
                            display: false
                        },
                        ticks: {
                            maxTicksLimit: 7
                        }
                    },
                    y: {
                        display: true,
                        grid: {
                            color: 'rgba(0, 0, 0, 0.1)'
                        },
                        ticks: {
                            callback: function(value) {
                                return '₹' + value.toLocaleString();
                            }
                        }
                    }
                },
                interaction: {
                    mode: 'index',
                    intersect: false
                }
            }
        });
    }

    loadTopStocks() {
        const container = document.getElementById('top-stocks-grid');
        if (!container) return;

        container.innerHTML = '';

        this.stocks.slice(0, 4).forEach(stock => {
            const stockCard = this.createStockCard(stock);
            container.appendChild(stockCard);
        });
    }

    createStockCard(stock) {
        const card = document.createElement('div');
        card.className = 'stock-card';

        const changeClass = stock.change > 0 ? 'positive' : stock.change < 0 ? 'negative' : 'neutral';
        const changeSymbol = stock.change > 0 ? '+' : '';

        card.innerHTML = `
            <div class="stock-header">
                <div class="stock-info">
                    <h3>${stock.symbol}</h3>
                    <p>${stock.name}</p>
                </div>
                <div class="stock-price">
                    <div class="price">₹${stock.price.toLocaleString()}</div>
                    <div class="change ${changeClass}">
                        ${changeSymbol}${stock.change} (${changeSymbol}${stock.changePercent}%)
                    </div>
                </div>
            </div>
        `;

        card.addEventListener('click', () => {
            this.viewStock(stock.symbol);
        });

        return card;
    }

    loadRecentActivity() {
        const container = document.getElementById('recent-activity');
        if (!container) return;

        container.innerHTML = '';

        this.recentActivity.slice(0, 3).forEach(activity => {
            const activityItem = this.createActivityItem(activity);
            container.appendChild(activityItem);
        });
    }

    createActivityItem(activity) {
        const item = document.createElement('div');
        item.className = 'activity-item';

        const iconClass = this.getActivityIcon(activity.type);
        const timeAgo = this.getTimeAgo(activity.timestamp);

        item.innerHTML = `
            <div class="activity-icon">
                <i class="${iconClass}"></i>
            </div>
            <div class="activity-content">
                <h4>${activity.title}</h4>
                <p>${activity.description}</p>
            </div>
            <div class="activity-time">
                ${timeAgo}
            </div>
        `;

        return item;
    }

    getActivityIcon(type) {
        const icons = {
            operator: 'fas fa-robot',
            watchlist: 'fas fa-list',
            pattern: 'fas fa-chart-line',
            alert: 'fas fa-bell',
            market: 'fas fa-chart-bar'
        };
        return icons[type] || 'fas fa-info-circle';
    }

    getTimeAgo(timestamp) {
        const now = new Date();
        const diff = now - timestamp;
        const minutes = Math.floor(diff / 60000);
        const hours = Math.floor(diff / 3600000);

        if (minutes < 60) {
            return `${minutes}m ago`;
        } else if (hours < 24) {
            return `${hours}h ago`;
        } else {
            return timestamp.toLocaleDateString();
        }
    }

    updateNotificationCount() {
        const badge = document.getElementById('notification-badge');
        if (!badge) return;

        const unreadCount = this.notifications.filter(n => !n.read).length;
        badge.textContent = unreadCount;
        badge.style.display = unreadCount > 0 ? 'flex' : 'none';
    }

    toggleSidebar() {
        const sidebar = document.getElementById('sidebar');
        const overlay = document.getElementById('mobile-overlay');

        if (sidebar && overlay) {
            sidebar.classList.toggle('active');
            overlay.classList.toggle('active');
        }
    }

    closeSidebar() {
        const sidebar = document.getElementById('sidebar');
        const overlay = document.getElementById('mobile-overlay');

        if (sidebar && overlay) {
            sidebar.classList.remove('active');
            overlay.classList.remove('active');
        }
    }

    toggleNotifications() {
        const dropdown = document.getElementById('notification-dropdown');
        if (!dropdown) return;

        const isVisible = dropdown.style.display === 'block';
        dropdown.style.display = isVisible ? 'none' : 'block';

        if (!isVisible) {
            this.loadNotifications();
        }
    }

    loadNotifications() {
        const container = document.getElementById('notification-list');
        if (!container) return;

        container.innerHTML = '';

        this.notifications.forEach(notification => {
            const item = document.createElement('div');
            item.className = `notification-item ${notification.read ? '' : 'unread'}`;

            const timeAgo = this.getTimeAgo(notification.timestamp);

            item.innerHTML = `
                <h4>${notification.title}</h4>
                <p>${notification.message}</p>
                <span class="time">${timeAgo}</span>
            `;

            item.addEventListener('click', () => {
                this.markNotificationRead(notification.id);
            });

            container.appendChild(item);
        });
    }

    markNotificationRead(notificationId) {
        const notification = this.notifications.find(n => n.id === notificationId);
        if (notification) {
            notification.read = true;
            this.updateNotificationCount();
            this.loadNotifications();
        }
    }

    markAllNotificationsRead() {
        this.notifications.forEach(n => n.read = true);
        this.updateNotificationCount();
        this.loadNotifications();
    }

    navigateToPage(page) {
        // Hide all pages
        document.querySelectorAll('.page').forEach(p => {
            p.classList.remove('active');
        });

        // Show target page
        const targetPage = document.getElementById(`${page}-page`);
        if (targetPage) {
            targetPage.classList.add('active');
            this.setActiveNavigation(page);
        } else {
            // Handle pages that don't exist yet
            this.showAlert(`${page.charAt(0).toUpperCase() + page.slice(1)} page coming soon!`, 'info');
        }

        // Close sidebar on mobile
        this.closeSidebar();
    }

    togglePasswordVisibility(e) {
        const button = e.target;
        const input = button.previousElementSibling;
        const icon = button.querySelector('i');

        if (input.type === 'password') {
            input.type = 'text';
            icon.classList.remove('fa-eye');
            icon.classList.add('fa-eye-slash');
        } else {
            input.type = 'password';
            icon.classList.remove('fa-eye-slash');
            icon.classList.add('fa-eye');
        }
    }

    checkPasswordStrength(e) {
        const password = e.target.value;
        const strengthBar = document.querySelector('.strength-bar');
        const strengthText = document.querySelector('.strength-text');

        if (!strengthBar || !strengthText) return;

        let strength = 0;
        let strengthLabel = '';
        let color = '';

        if (password.length >= 8) strength += 25;
        if (/[a-z]/.test(password)) strength += 25;
        if (/[A-Z]/.test(password)) strength += 25;
        if (/[0-9]/.test(password)) strength += 25;

        if (strength < 25) {
            strengthLabel = 'Very Weak';
            color = '#ff5252';
        } else if (strength < 50) {
            strengthLabel = 'Weak';
            color = '#ffc107';
        } else if (strength < 75) {
            strengthLabel = 'Good';
            color = '#2196f3';
        } else {
            strengthLabel = 'Strong';
            color = '#00cc66';
        }

        strengthBar.style.width = `${strength}%`;
        strengthBar.style.backgroundColor = color;
        strengthText.textContent = strengthLabel;
        strengthText.style.color = color;
    }

    viewStock(symbol) {
        this.showAlert(`Stock details for ${symbol} coming soon!`, 'info');
    }

    refreshData() {
        this.showAlert('Data refreshed!', 'success');
        this.createMarketChart();
        this.loadTopStocks();
    }

    showUpgradeModal() {
        const modal = document.getElementById('upgrade-modal');
        if (modal) {
            modal.classList.add('active');
        }
    }

    closeModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.remove('active');
        }
    }

    upgradeToPremium() {
        this.showAlert('Upgrade functionality coming soon!', 'info');
        this.closeModal('upgrade-modal');
    }

    logout() {
        this.currentUser = null;
        this.isLoggedIn = false;
        this.showAlert('Logged out successfully!', 'success');
        this.showLoginScreen();
    }

    loginWithGoogle() {
        this.showAlert('Google OAuth integration coming soon!', 'info');
    }

    signupWithGoogle() {
        this.showAlert('Google OAuth integration coming soon!', 'info');
    }

    showLoading(show) {
        let overlay = document.getElementById('app-loading');

        if (show && !overlay) {
            overlay = document.createElement('div');
            overlay.id = 'app-loading';
            overlay.innerHTML = `
                <div style="
                    position: fixed;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    background: rgba(0, 0, 0, 0.7);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    z-index: 10000;
                    color: white;
                    font-family: var(--font-family);
                ">
                    <div style="text-align: center;">
                        <div style="
                            width: 40px;
                            height: 40px;
                            border: 4px solid rgba(255, 255, 255, 0.3);
                            border-top: 4px solid #218097;
                            border-radius: 50%;
                            animation: spin 1s linear infinite;
                            margin: 0 auto 16px;
                        "></div>
                        <p>Loading...</p>
                    </div>
                </div>
            `;
            document.body.appendChild(overlay);
        } else if (!show && overlay) {
            overlay.remove();
        }
    }

    showAlert(message, type = 'info') {
        const alert = document.createElement('div');
        alert.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: white;
            color: #333;
            padding: 16px 20px;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
            z-index: 10001;
            max-width: 350px;
            font-family: var(--font-family);
            border-left: 4px solid ${this.getAlertColor(type)};
        `;

        alert.innerHTML = `
            <div style="display: flex; align-items: center; gap: 8px;">
                <i class="${this.getAlertIcon(type)}" style="color: ${this.getAlertColor(type)};"></i>
                <span>${message}</span>
                <button onclick="this.parentElement.parentElement.remove()" style="
                    background: none;
                    border: none;
                    cursor: pointer;
                    padding: 4px;
                    margin-left: auto;
                ">
                    <i class="fas fa-times" style="color: #666;"></i>
                </button>
            </div>
        `;

        document.body.appendChild(alert);

        setTimeout(() => {
            if (alert.parentElement) {
                alert.remove();
            }
        }, 5000);
    }

    getAlertColor(type) {
        const colors = {
            success: '#00cc66',
            error: '#ff5252',
            warning: '#ffc107',
            info: '#2196f3'
        };
        return colors[type] || colors.info;
    }

    getAlertIcon(type) {
        const icons = {
            success: 'fas fa-check-circle',
            error: 'fas fa-exclamation-circle',
            warning: 'fas fa-exclamation-triangle',
            info: 'fas fa-info-circle'
        };
        return icons[type] || icons.info;
    }
}

// Global functions for HTML onclick handlers
window.showSignupScreen = function() {
    app.showSignupScreen();
};

window.showLoginScreen = function() {
    app.showLoginScreen();
};

window.loginDemo = function(button) {
    app.loginDemo(button);
};

window.loginWithGoogle = function() {
    app.loginWithGoogle();
};

window.signupWithGoogle = function() {
    app.signupWithGoogle();
};

window.toggleUserMenu = function() {
    // Placeholder for user menu toggle
    app.showAlert('User menu coming soon!', 'info');
};

window.refreshData = function() {
    app.refreshData();
};

window.showUpgradeModal = function() {
    app.showUpgradeModal();
};

window.closeModal = function(modalId) {
    app.closeModal(modalId);
};

window.upgradeToPremium = function() {
    app.upgradeToPremium();
};

window.logout = function() {
    app.logout();
};

window.markAllNotificationsRead = function() {
    app.markAllNotificationsRead();
};

window.showStocksPage = function() {
    app.navigateToPage('stocks');
};

window.showNotificationsPage = function() {
    app.navigateToPage('notifications');
};

window.togglePassword = function() {
    // This is handled by event listeners
};

window.showTermsScreen = function() {
    app.showAlert('Terms of Service coming soon!', 'info');
};

window.showPrivacyScreen = function() {
    app.showAlert('Privacy Policy coming soon!', 'info');
};

// Initialize app
function initializeApp() {
    window.app = new NiveshSathiApp();
}

// Auto-initialize when DOM is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeApp);
} else {
    initializeApp();
}

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
    module.exports = NiveshSathiApp;
}
