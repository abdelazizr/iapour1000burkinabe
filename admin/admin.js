// #IAPour1000Burkinabe - Admin Panel JavaScript

class AdminPanel {
    constructor() {
        this.isAuthenticated = false;
        this.password = 'iapour1000admin2025'; // Change this in production!
        this.loginAttempts = 0;
        this.maxAttempts = 3;
        this.lockoutTime = 15 * 60 * 1000; // 15 minutes
        this.lockoutUntil = null;
        this.sessionTimeout = 30 * 60 * 1000; // 30 minutes
        this.sessionTimer = null;
        this.elements = this.getElements();
        this.init();
    }
    
    // Initialize admin panel
    init() {
        this.setupEventListeners();
        this.checkSession();
        this.loadStoredAttempts();
        
        console.log('🔐 Admin Panel initialized');
    }
    
    // Get DOM elements
    getElements() {
        return {
            loginForm: document.getElementById('loginForm'),
            loginFormElement: document.getElementById('loginFormElement'),
            adminPassword: document.getElementById('adminPassword'),
            loginError: document.getElementById('loginError'),
            loginAttempts: document.getElementById('loginAttempts'),
            adminDashboard: document.getElementById('adminDashboard'),
            logoutBtn: document.getElementById('logoutBtn'),
            adminTabs: document.querySelectorAll('.admin-tab'),
            adminTabContents: document.querySelectorAll('.admin-tab-content'),
            adminStatus: document.getElementById('adminStatus'),
            
            // Progress elements
            progressForm: document.getElementById('progressForm'),
            totalTrained: document.getElementById('totalTrained'),
            currentProgressAdmin: document.getElementById('currentProgressAdmin'),
            currentPercentageAdmin: document.getElementById('currentPercentageAdmin'),
            
            // Session elements
            sessionForm: document.getElementById('sessionForm'),
            sessionsContainer: document.getElementById('sessionsContainer'),
            
            // Video elements
            videoForm: document.getElementById('videoForm'),
            videoStatsGrid: document.getElementById('videoStatsGrid'),
            
            // Contact elements
            totalContacts: document.getElementById('totalContacts'),
            recentContacts: document.getElementById('recentContacts'),
            contactsList: document.getElementById('contactsList'),
            
            // Settings elements
            securityForm: document.getElementById('securityForm'),
            systemInfo: document.getElementById('systemInfo')
        };
    }
    
    // Setup event listeners
    setupEventListeners() {
        // Login form
        if (this.elements.loginFormElement) {
            this.elements.loginFormElement.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleLogin();
            });
        }
        
        // Logout button
        if (this.elements.logoutBtn) {
            this.elements.logoutBtn.addEventListener('click', () => {
                this.logout();
            });
        }
        
        // Tab navigation
        this.elements.adminTabs.forEach(tab => {
            tab.addEventListener('click', () => {
                this.switchTab(tab.dataset.tab);
            });
        });
        
        // Progress form
        if (this.elements.progressForm) {
            this.elements.progressForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.updateProgress();
            });
        }
        
        // Session form
        if (this.elements.sessionForm) {
            this.elements.sessionForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.addSession();
            });
        }
        
        // Video form
        if (this.elements.videoForm) {
            this.elements.videoForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.addVideo();
            });
        }
        
        // Security form
        if (this.elements.securityForm) {
            this.elements.securityForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.updatePassword();
            });
        }
        
        // Quick action buttons
        this.setupQuickActions();
        
        // Auto-logout on inactivity
        this.setupInactivityTimer();
        
        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (this.isAuthenticated && e.ctrlKey) {
                switch(e.key) {
                    case '1':
                        e.preventDefault();
                        this.switchTab('progress');
                        break;
                    case '2':
                        e.preventDefault();
                        this.switchTab('sessions');
                        break;
                    case '3':
                        e.preventDefault();
                        this.switchTab('videos');
                        break;
                    case '4':
                        e.preventDefault();
                        this.switchTab('contacts');
                        break;
                    case '5':
                        e.preventDefault();
                        this.switchTab('settings');
                        break;
                }
            }
        });
    }
    
    // Setup quick action buttons
    setupQuickActions() {
        // Export/Import buttons
        const exportProgressBtn = document.getElementById('exportProgressBtn');
        const importProgressBtn = document.getElementById('importProgressBtn');
        const importProgressFile = document.getElementById('importProgressFile');
        const resetProgressBtn = document.getElementById('resetProgressBtn');
        
        if (exportProgressBtn) {
            exportProgressBtn.addEventListener('click', () => {
                if (window.progressTracker) {
                    window.progressTracker.exportData();
                    this.showStatus('Données exportées avec succès', 'success');
                }
            });
        }
        
        if (importProgressBtn && importProgressFile) {
            importProgressBtn.addEventListener('click', () => {
                importProgressFile.click();
            });
            
            importProgressFile.addEventListener('change', (e) => {
                const file = e.target.files[0];
                if (file) {
                    const reader = new FileReader();
                    reader.onload = (e) => {
                        try {
                            const data = e.target.result;
                            if (window.progressTracker && window.progressTracker.importData(data)) {
                                this.showStatus('Données importées avec succès', 'success');
                                this.loadProgressData();
                            } else {
                                this.showStatus('Erreur lors de l\'importation', 'error');
                            }
                        } catch (error) {
                            this.showStatus('Fichier invalide', 'error');
                        }
                    };
                    reader.readAsText(file);
                }
            });
        }
        
        if (resetProgressBtn) {
            resetProgressBtn.addEventListener('click', () => {
                if (confirm('Êtes-vous sûr de vouloir réinitialiser toutes les données?')) {
                    if (window.progressTracker) {
                        window.progressTracker.reset();
                        this.loadProgressData();
                        this.showStatus('Données réinitialisées', 'info');
                    }
                }
            });
        }
        
        // Contact actions
        const exportContactsBtn = document.getElementById('exportContactsBtn');
        const clearContactsBtn = document.getElementById('clearContactsBtn');
        
        if (exportContactsBtn) {
            exportContactsBtn.addEventListener('click', () => {
                if (window.contactForm) {
                    window.contactForm.exportSubmissions();
                }
            });
        }
        
        if (clearContactsBtn) {
            clearContactsBtn.addEventListener('click', () => {
                if (confirm('Êtes-vous sûr de vouloir effacer l\'historique des contacts?')) {
                    localStorage.removeItem('contact_submissions');
                    this.loadContactsData();
                    this.showStatus('Historique effacé', 'info');
                }
            });
        }
        
        // Maintenance actions
        const clearCacheBtn = document.getElementById('clearCacheBtn');
        const backupDataBtn = document.getElementById('backupDataBtn');
        const viewLogsBtn = document.getElementById('viewLogsBtn');
        
        if (clearCacheBtn) {
            clearCacheBtn.addEventListener('click', () => {
                if (confirm('Vider le cache du navigateur?')) {
                    if ('caches' in window) {
                        caches.keys().then(names => {
                            names.forEach(name => caches.delete(name));
                        });
                    }
                    this.showStatus('Cache vidé', 'success');
                }
            });
        }
        
        if (backupDataBtn) {
            backupDataBtn.addEventListener('click', () => {
                this.backupAllData();
            });
        }
        
        if (viewLogsBtn) {
            viewLogsBtn.addEventListener('click', () => {
                this.showLogs();
            });
        }
    }
    
    // Handle login
    handleLogin() {
        if (this.isLockedOut()) {
            const remainingTime = Math.ceil((this.lockoutUntil - Date.now()) / 60000);
            this.showLoginError(`Compte verrouillé. Réessayez dans ${remainingTime} minute(s).`);
            return;
        }
        
        const password = this.elements.adminPassword.value;
        
        if (password === this.password) {
            this.loginAttempts = 0;
            this.isAuthenticated = true;
            this.saveSession();
            this.showDashboard();
            this.startSessionTimer();
            this.showStatus('Connexion réussie', 'success');
        } else {
            this.loginAttempts++;
            this.saveAttempts();
            
            if (this.loginAttempts >= this.maxAttempts) {
                this.lockoutUntil = Date.now() + this.lockoutTime;
                this.showLoginError(`Trop de tentatives. Compte verrouillé pour 15 minutes.`);
            } else {
                const remaining = this.maxAttempts - this.loginAttempts;
                this.showLoginError(`Mot de passe incorrect. ${remaining} tentative(s) restante(s).`);
            }
        }
        
        this.elements.adminPassword.value = '';
    }
    
    // Show login error
    showLoginError(message) {
        if (this.elements.loginError) {
            this.elements.loginError.textContent = message;
        }
        
        if (this.elements.loginAttempts) {
            this.elements.loginAttempts.textContent = `Tentatives: ${this.loginAttempts}/${this.maxAttempts}`;
        }
    }
    
    // Check if account is locked out
    isLockedOut() {
        return this.lockoutUntil && Date.now() < this.lockoutUntil;
    }
    
    // Show dashboard
    showDashboard() {
        if (this.elements.loginForm) {
            this.elements.loginForm.style.display = 'none';
        }
        if (this.elements.adminDashboard) {
            this.elements.adminDashboard.style.display = 'block';
        }
        
        // Load initial data
        this.loadAllData();
    }
    
    // Logout
    logout() {
        this.isAuthenticated = false;
        this.clearSession();
        this.clearSessionTimer();
        
        if (this.elements.loginForm) {
            this.elements.loginForm.style.display = 'flex';
        }
        if (this.elements.adminDashboard) {
            this.elements.adminDashboard.style.display = 'none';
        }
        
        this.showStatus('Déconnexion réussie', 'info');
    }
    
    // Switch tabs
    switchTab(tabName) {
        // Update tab buttons
        this.elements.adminTabs.forEach(tab => {
            tab.classList.remove('active');
            if (tab.dataset.tab === tabName) {
                tab.classList.add('active');
            }
        });
        
        // Update tab content
        this.elements.adminTabContents.forEach(content => {
            content.classList.remove('active');
            if (content.id === tabName + 'Tab') {
                content.classList.add('active');
            }
        });
        
        // Load tab-specific data
        this.loadTabData(tabName);
    }
    
    // Load tab-specific data
    loadTabData(tabName) {
        switch(tabName) {
            case 'progress':
                this.loadProgressData();
                break;
            case 'sessions':
                this.loadSessionsData();
                break;
            case 'videos':
                this.loadVideosData();
                break;
            case 'contacts':
                this.loadContactsData();
                break;
            case 'settings':
                this.loadSettingsData();
                break;
        }
    }
    
    // Load all data
    loadAllData() {
        this.loadProgressData();
        this.loadSessionsData();
        this.loadVideosData();
        this.loadContactsData();
        this.loadSettingsData();
    }
    
    // Load progress data
    loadProgressData() {
        if (window.progressTracker) {
            const data = window.progressTracker.getData();
            
            if (this.elements.currentProgressAdmin) {
                this.elements.currentProgressAdmin.textContent = data.totalTrained;
            }
            
            if (this.elements.currentPercentageAdmin) {
                const percentage = Math.round((data.totalTrained / data.goal) * 100);
                this.elements.currentPercentageAdmin.textContent = percentage + '%';
            }
            
            if (this.elements.totalTrained) {
                this.elements.totalTrained.value = data.totalTrained;
            }
            
            // Populate other fields
            const lastSessionDate = document.getElementById('lastSessionDate');
            const lastSessionCount = document.getElementById('lastSessionCount');
            const averageAttendance = document.getElementById('averageAttendance');
            
            if (lastSessionDate && data.sessions.length > 0) {
                const lastSession = data.sessions[data.sessions.length - 1];
                lastSessionDate.value = lastSession.date;
            }
            
            if (lastSessionCount && data.sessions.length > 0) {
                const lastSession = data.sessions[data.sessions.length - 1];
                lastSessionCount.value = lastSession.participants;
            }
            
            if (averageAttendance) {
                averageAttendance.value = data.statistics.averageAttendance;
            }
        }
    }
    
    // Update progress
    updateProgress() {
        const formData = new FormData(this.elements.progressForm);
        const updateData = {
            totalTrained: parseInt(formData.get('totalTrained')),
            statistics: {
                averageAttendance: parseInt(formData.get('averageAttendance')) || 15
            }
        };
        
        // Add new session if provided
        const lastSessionDate = formData.get('lastSessionDate');
        const lastSessionCount = formData.get('lastSessionCount');
        
        if (lastSessionDate && lastSessionCount) {
            updateData.newSession = {
                date: lastSessionDate,
                participants: parseInt(lastSessionCount),
                completed: true,
                topic: 'Session mise à jour via admin'
            };
        }
        
        if (window.progressTracker && window.progressTracker.updateProgress(updateData)) {
            this.showStatus('Progression mise à jour avec succès', 'success');
            this.loadProgressData();
        } else {
            this.showStatus('Erreur lors de la mise à jour', 'error');
        }
    }
    
    // Load sessions data
    loadSessionsData() {
        if (!this.elements.sessionsContainer) return;
        
        if (window.trainingCalendar) {
            const sessions = window.trainingCalendar.getUpcomingSessions(10);
            
            this.elements.sessionsContainer.innerHTML = '';
            
            if (sessions.length === 0) {
                this.elements.sessionsContainer.innerHTML = '<p>Aucune session programmée</p>';
                return;
            }
            
            sessions.forEach(session => {
                const sessionElement = document.createElement('div');
                sessionElement.className = 'session-item';
                sessionElement.innerHTML = `
                    <div class="session-info">
                        <h5>${session.topic}</h5>
                        <p><strong>Date:</strong> ${this.formatDate(session.date)}</p>
                        <p><strong>Heure:</strong> ${session.time}</p>
                        <p><strong>Durée:</strong> ${session.duration}</p>
                        <p><strong>Inscrits:</strong> ${session.registered}/${session.capacity}</p>
                    </div>
                    <div class="session-actions">
                        <button class="edit-session" onclick="adminPanel.editSession('${session.id}')">Modifier</button>
                        <button class="delete-session" onclick="adminPanel.deleteSession('${session.id}')">Supprimer</button>
                    </div>
                `;
                this.elements.sessionsContainer.appendChild(sessionElement);
            });
        }
    }
    
    // Add session
    addSession() {
        const formData = new FormData(this.elements.sessionForm);
        const sessionData = {
            date: formData.get('sessionDate'),
            time: formData.get('sessionTime'),
            topic: formData.get('sessionTopic'),
            duration: formData.get('sessionDuration'),
            capacity: parseInt(formData.get('sessionCapacity'))
        };
        
        if (window.trainingCalendar) {
            window.trainingCalendar.addSession(sessionData);
            this.elements.sessionForm.reset();
            this.loadSessionsData();
            this.showStatus('Session ajoutée avec succès', 'success');
        }
    }
    
    // Delete session
    deleteSession(sessionId) {
        if (confirm('Êtes-vous sûr de vouloir supprimer cette session?')) {
            if (window.trainingCalendar && window.trainingCalendar.removeSession(sessionId)) {
                this.loadSessionsData();
                this.showStatus('Session supprimée', 'info');
            }
        }
    }
    
    // Load videos data
    loadVideosData() {
        if (!this.elements.videoStatsGrid) return;
        
        if (window.videoManager) {
            const stats = window.videoManager.getStatistics();
            
            this.elements.videoStatsGrid.innerHTML = `
                <div class="video-stat-card">
                    <div class="stat-value">${stats.totalVideos}</div>
                    <div class="stat-label">Total Vidéos</div>
                </div>
                <div class="video-stat-card">
                    <div class="stat-value">${stats.totalViews}</div>
                    <div class="stat-label">Total Vues</div>
                </div>
                <div class="video-stat-card">
                    <div class="stat-value">${stats.averageViews}</div>
                    <div class="stat-label">Vues Moyennes</div>
                </div>
                <div class="video-stat-card">
                    <div class="stat-value">${stats.mostPopular.title.substring(0, 20)}...</div>
                    <div class="stat-label">Plus Populaire</div>
                </div>
            `;
        }
    }
    
    // Add video
    addVideo() {
        const formData = new FormData(this.elements.videoForm);
        const videoData = {
            id: formData.get('videoId'),
            title: formData.get('videoTitle'),
            date: formData.get('videoDate'),
            topic: formData.get('videoTopic'),
            duration: formData.get('videoDuration'),
            instructor: formData.get('videoInstructor')
        };
        
        if (window.videoManager) {
            window.videoManager.addVideo(videoData);
            this.elements.videoForm.reset();
            this.loadVideosData();
            this.showStatus('Vidéo ajoutée avec succès', 'success');
        }
    }
    
    // Load contacts data
    loadContactsData() {
        const submissions = JSON.parse(localStorage.getItem('contact_submissions') || '[]');
        
        if (this.elements.totalContacts) {
            this.elements.totalContacts.textContent = submissions.length;
        }
        
        // Count recent contacts (last 7 days)
        const weekAgo = Date.now() - (7 * 24 * 60 * 60 * 1000);
        const recentCount = submissions.filter(s => new Date(s.timestamp) > weekAgo).length;
        
        if (this.elements.recentContacts) {
            this.elements.recentContacts.textContent = recentCount;
        }
        
        // Display recent contacts
        if (this.elements.contactsList) {
            this.elements.contactsList.innerHTML = '';
            
            const recentSubmissions = submissions.slice(-10).reverse();
            
            if (recentSubmissions.length === 0) {
                this.elements.contactsList.innerHTML = '<p>Aucun message de contact</p>';
                return;
            }
            
            recentSubmissions.forEach(submission => {
                const contactElement = document.createElement('div');
                contactElement.className = 'contact-item';
                contactElement.innerHTML = `
                    <h5>Message #${submission.id}</h5>
                    <div class="contact-meta">${this.formatDate(submission.timestamp)}</div>
                    <div class="contact-type">${submission.inquiryType}</div>
                `;
                this.elements.contactsList.appendChild(contactElement);
            });
        }
    }
    
    // Load settings data
    loadSettingsData() {
        if (this.elements.systemInfo) {
            const info = {
                'Version': '1.0.0',
                'Dernière mise à jour': new Date().toLocaleDateString('fr-FR'),
                'Navigateur': navigator.userAgent.split(' ')[0],
                'Langue': navigator.language,
                'Stockage utilisé': this.getStorageUsage(),
                'Dernière connexion': this.getLastLogin()
            };
            
            this.elements.systemInfo.innerHTML = '';
            
            Object.entries(info).forEach(([key, value]) => {
                const infoItem = document.createElement('div');
                infoItem.className = 'system-info-item';
                infoItem.innerHTML = `
                    <span class="system-info-label">${key}:</span>
                    <span class="system-info-value">${value}</span>
                `;
                this.elements.systemInfo.appendChild(infoItem);
            });
        }
    }
    
    // Update password
    updatePassword() {
        const formData = new FormData(this.elements.securityForm);
        const newPassword = formData.get('newPassword');
        const confirmPassword = formData.get('confirmPassword');
        
        if (!newPassword) {
            this.showStatus('Veuillez entrer un nouveau mot de passe', 'error');
            return;
        }
        
        if (newPassword !== confirmPassword) {
            this.showStatus('Les mots de passe ne correspondent pas', 'error');
            return;
        }
        
        if (newPassword.length < 8) {
            this.showStatus('Le mot de passe doit contenir au moins 8 caractères', 'error');
            return;
        }
        
        this.password = newPassword;
        localStorage.setItem('admin_password_hash', btoa(newPassword)); // Simple encoding, use proper hashing in production
        
        this.elements.securityForm.reset();
        this.showStatus('Mot de passe mis à jour avec succès', 'success');
    }
    
    // Session management
    saveSession() {
        const sessionData = {
            authenticated: true,
            timestamp: Date.now()
        };
        sessionStorage.setItem('admin_session', JSON.stringify(sessionData));
    }
    
    checkSession() {
        const session = sessionStorage.getItem('admin_session');
        if (session) {
            const sessionData = JSON.parse(session);
            const now = Date.now();
            
            if (now - sessionData.timestamp < this.sessionTimeout) {
                this.isAuthenticated = true;
                this.showDashboard();
                this.startSessionTimer();
            } else {
                this.clearSession();
            }
        }
    }
    
    clearSession() {
        sessionStorage.removeItem('admin_session');
    }
    
    startSessionTimer() {
        this.clearSessionTimer();
        this.sessionTimer = setTimeout(() => {
            this.showStatus('Session expirée', 'info');
            this.logout();
        }, this.sessionTimeout);
    }
    
    clearSessionTimer() {
        if (this.sessionTimer) {
            clearTimeout(this.sessionTimer);
            this.sessionTimer = null;
        }
    }
    
    // Inactivity timer
    setupInactivityTimer() {
        let inactivityTimer;
        const resetTimer = () => {
            clearTimeout(inactivityTimer);
            if (this.isAuthenticated) {
                inactivityTimer = setTimeout(() => {
                    this.showStatus('Déconnexion pour inactivité', 'info');
                    this.logout();
                }, this.sessionTimeout);
            }
        };
        
        ['mousedown', 'mousemove', 'keypress', 'scroll', 'touchstart'].forEach(event => {
            document.addEventListener(event, resetTimer, true);
        });
    }
    
    // Utility functions
    saveAttempts() {
        localStorage.setItem('admin_attempts', JSON.stringify({
            count: this.loginAttempts,
            lockoutUntil: this.lockoutUntil
        }));
    }
    
    loadStoredAttempts() {
        const stored = localStorage.getItem('admin_attempts');
        if (stored) {
            const data = JSON.parse(stored);
            this.loginAttempts = data.count || 0;
            this.lockoutUntil = data.lockoutUntil;
            
            // Clear expired lockout
            if (this.lockoutUntil && Date.now() > this.lockoutUntil) {
                this.loginAttempts = 0;
                this.lockoutUntil = null;
                localStorage.removeItem('admin_attempts');
            }
        }
    }
    
    formatDate(dateStr) {
        const date = new Date(dateStr);
        return new Intl.DateTimeFormat('fr-FR', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        }).format(date);
    }
    
    getStorageUsage() {
        let total = 0;
        for (let key in localStorage) {
            if (localStorage.hasOwnProperty(key)) {
                total += localStorage[key].length;
            }
        }
        return Math.round(total / 1024) + ' KB';
    }
    
    getLastLogin() {
        const session = sessionStorage.getItem('admin_session');
        if (session) {
            const data = JSON.parse(session);
            return new Date(data.timestamp).toLocaleString('fr-FR');
        }
        return 'Inconnue';
    }
    
    backupAllData() {
        const backup = {
            progress: localStorage.getItem('iapour1000_progress'),
            sessions: localStorage.getItem('iapour1000_sessions'),
            videos: localStorage.getItem('iapour1000_videos'),
            contacts: localStorage.getItem('contact_submissions'),
            timestamp: new Date().toISOString()
        };
        
        const dataStr = JSON.stringify(backup, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);
        
        const link = document.createElement('a');
        link.href = url;
        link.download = `iapour1000_backup_${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        URL.revokeObjectURL(url);
        this.showStatus('Sauvegarde créée avec succès', 'success');
    }
    
    showLogs() {
        const logs = [
            `${new Date().toISOString()} - Admin panel accessed`,
            `${new Date().toISOString()} - System status: OK`,
            `${new Date().toISOString()} - Storage usage: ${this.getStorageUsage()}`
        ];
        
        alert('Logs système:\n\n' + logs.join('\n'));
    }
    
    showStatus(message, type = 'info') {
        if (!this.elements.adminStatus) return;
        
        this.elements.adminStatus.textContent = message;
        this.elements.adminStatus.className = `admin-status ${type}`;
        this.elements.adminStatus.classList.add('show');
        
        setTimeout(() => {
            this.elements.adminStatus.classList.remove('show');
        }, 5000);
    }
}

// Initialize admin panel when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    window.adminPanel = new AdminPanel();
});

// Export for global access
window.AdminPanel = AdminPanel;