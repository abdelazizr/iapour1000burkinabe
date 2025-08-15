// #IAPour1000Burkinabe - Progress Tracker Component

class ProgressTracker {
    constructor() {
        this.storageKey = 'iapour1000_progress';
        this.data = this.loadFromStorage();
        this.elements = this.getElements();
        this.init();
    }
    
    // Initialize the progress tracker
    init() {
        this.render();
        this.setupEventListeners();
        this.startPeriodicUpdate();
        
        console.log('📊 Progress Tracker initialized');
    }
    
    // Get DOM elements
    getElements() {
        return {
            heroProgressNumber: document.getElementById('heroProgressNumber'),
            currentCount: document.getElementById('currentCount'),
            progressFill: document.getElementById('progressFill'),
            progressPercentage: document.getElementById('progressPercentage'),
            sessionsCompleted: document.getElementById('sessionsCompleted'),
            averageAttendance: document.getElementById('averageAttendance'),
            completionRate: document.getElementById('completionRate')
        };
    }
    
    // Load data from localStorage
    loadFromStorage() {
        try {
            const stored = localStorage.getItem(this.storageKey);
            if (stored) {
                const data = JSON.parse(stored);
                return this.validateData(data);
            }
        } catch (error) {
            console.warn('Error loading progress data:', error);
        }
        
        // Return default data if no valid stored data
        return this.getDefaultData();
    }
    
    // Get default progress data
    getDefaultData() {
        return {
            totalTrained: 350,
            goal: 1000,
            sessions: [
                {
                    id: 'session_001',
                    date: '2025-01-10',
                    topic: 'Introduction à l\'IA',
                    participants: 25,
                    duration: 120,
                    completed: true
                },
                {
                    id: 'session_002',
                    date: '2025-01-15',
                    topic: 'Applications de l\'IA',
                    participants: 18,
                    duration: 120,
                    completed: true
                },
                {
                    id: 'session_003',
                    date: '2025-01-20',
                    topic: 'Éthique de l\'IA',
                    participants: 22,
                    duration: 90,
                    completed: true
                }
            ],
            statistics: {
                averageAttendance: 15,
                completionRate: 92,
                totalSessions: 24
            },
            lastUpdated: new Date().toISOString(),
            milestones: [
                { count: 100, reached: true, date: '2024-11-15' },
                { count: 250, reached: true, date: '2024-12-20' },
                { count: 500, reached: false, date: null },
                { count: 750, reached: false, date: null },
                { count: 1000, reached: false, date: null }
            ]
        };
    }
    
    // Validate loaded data structure
    validateData(data) {
        const defaultData = this.getDefaultData();
        
        // Ensure required properties exist
        if (!data.totalTrained) data.totalTrained = defaultData.totalTrained;
        if (!data.goal) data.goal = defaultData.goal;
        if (!data.sessions) data.sessions = defaultData.sessions;
        if (!data.statistics) data.statistics = defaultData.statistics;
        if (!data.milestones) data.milestones = defaultData.milestones;
        
        // Validate numbers
        data.totalTrained = Math.max(0, Math.min(data.totalTrained, data.goal));
        data.goal = Math.max(data.totalTrained, data.goal);
        
        return data;
    }
    
    // Save data to localStorage
    saveToStorage() {
        try {
            this.data.lastUpdated = new Date().toISOString();
            localStorage.setItem(this.storageKey, JSON.stringify(this.data));
            
            // Dispatch custom event for other components
            window.dispatchEvent(new CustomEvent('progressUpdated', {
                detail: { data: this.data }
            }));
            
            return true;
        } catch (error) {
            console.error('Error saving progress data:', error);
            return false;
        }
    }
    
    // Update progress data
    updateProgress(newData) {
        const oldTotal = this.data.totalTrained;
        
        // Update main data
        if (newData.totalTrained !== undefined) {
            this.data.totalTrained = Math.max(0, Math.min(newData.totalTrained, this.data.goal));
        }
        
        if (newData.goal !== undefined) {
            this.data.goal = Math.max(this.data.totalTrained, newData.goal);
        }
        
        // Update statistics if provided
        if (newData.statistics) {
            this.data.statistics = { ...this.data.statistics, ...newData.statistics };
        }
        
        // Add new session if provided
        if (newData.newSession) {
            this.addSession(newData.newSession);
        }
        
        // Check for milestone achievements
        this.checkMilestones(oldTotal, this.data.totalTrained);
        
        // Recalculate statistics
        this.recalculateStatistics();
        
        // Save and render
        if (this.saveToStorage()) {
            this.render();
            this.showUpdateNotification();
            return true;
        }
        
        return false;
    }
    
    // Add a new training session
    addSession(sessionData) {
        const session = {
            id: sessionData.id || 'session_' + Date.now(),
            date: sessionData.date,
            topic: sessionData.topic,
            participants: sessionData.participants || 0,
            duration: sessionData.duration || 120,
            completed: sessionData.completed || false,
            ...sessionData
        };
        
        this.data.sessions.push(session);
        
        // Update total trained if session is completed
        if (session.completed) {
            this.data.totalTrained += session.participants;
        }
    }
    
    // Check and update milestone achievements
    checkMilestones(oldTotal, newTotal) {
        this.data.milestones.forEach(milestone => {
            if (!milestone.reached && newTotal >= milestone.count && oldTotal < milestone.count) {
                milestone.reached = true;
                milestone.date = new Date().toISOString();
                
                // Show milestone celebration
                this.celebrateMilestone(milestone);
            }
        });
    }
    
    // Celebrate milestone achievement
    celebrateMilestone(milestone) {
        const message = `🎉 Félicitations! Nous avons atteint ${milestone.count} personnes formées!`;
        
        if (window.IAPour1000Utils) {
            window.IAPour1000Utils.showToast(message, 'success', 8000);
        }
        
        // Add confetti effect (simple version)
        this.showConfetti();
        
        // Log milestone for analytics
        if (typeof gtag !== 'undefined') {
            gtag('event', 'milestone_reached', {
                milestone_count: milestone.count,
                total_trained: this.data.totalTrained
            });
        }
    }
    
    // Simple confetti effect
    showConfetti() {
        const colors = ['#D2691E', '#CD853F', '#DAA520', '#228B22'];
        const confettiCount = 50;
        
        for (let i = 0; i < confettiCount; i++) {
            setTimeout(() => {
                const confetti = document.createElement('div');
                confetti.style.position = 'fixed';
                confetti.style.left = Math.random() * 100 + 'vw';
                confetti.style.top = '-10px';
                confetti.style.width = '10px';
                confetti.style.height = '10px';
                confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
                confetti.style.borderRadius = '50%';
                confetti.style.zIndex = '10000';
                confetti.style.pointerEvents = 'none';
                confetti.style.animation = 'confettiFall 3s linear forwards';
                
                document.body.appendChild(confetti);
                
                setTimeout(() => {
                    if (confetti.parentNode) {
                        document.body.removeChild(confetti);
                    }
                }, 3000);
            }, i * 100);
        }
        
        // Add confetti animation if not exists
        if (!document.getElementById('confetti-styles')) {
            const style = document.createElement('style');
            style.id = 'confetti-styles';
            style.textContent = `
                @keyframes confettiFall {
                    to {
                        transform: translateY(100vh) rotate(360deg);
                        opacity: 0;
                    }
                }
            `;
            document.head.appendChild(style);
        }
    }
    
    // Recalculate statistics based on sessions
    recalculateStatistics() {
        const completedSessions = this.data.sessions.filter(s => s.completed);
        
        if (completedSessions.length > 0) {
            const totalParticipants = completedSessions.reduce((sum, s) => sum + s.participants, 0);
            const averageAttendance = Math.round(totalParticipants / completedSessions.length);
            
            this.data.statistics = {
                averageAttendance: averageAttendance,
                completionRate: Math.round((this.data.totalTrained / this.data.goal) * 100),
                totalSessions: completedSessions.length
            };
        }
    }
    
    // Render progress data to DOM
    render() {
        const percentage = Math.round((this.data.totalTrained / this.data.goal) * 100);
        
        // Update hero section
        if (this.elements.heroProgressNumber) {
            this.animateNumber(this.elements.heroProgressNumber, this.data.totalTrained);
        }
        
        // Update main counter
        if (this.elements.currentCount) {
            this.animateNumber(this.elements.currentCount, this.data.totalTrained);
        }
        
        // Update progress bar
        if (this.elements.progressFill) {
            this.elements.progressFill.style.width = percentage + '%';
            this.elements.progressFill.setAttribute('data-progress', percentage);
        }
        
        // Update percentage
        if (this.elements.progressPercentage) {
            this.elements.progressPercentage.textContent = percentage + '%';
        }
        
        // Update statistics
        if (this.elements.sessionsCompleted) {
            this.animateNumber(this.elements.sessionsCompleted, this.data.statistics.totalSessions);
        }
        
        if (this.elements.averageAttendance) {
            this.animateNumber(this.elements.averageAttendance, this.data.statistics.averageAttendance);
        }
        
        if (this.elements.completionRate) {
            this.elements.completionRate.textContent = this.data.statistics.completionRate + '%';
        }
        
        // Update page title with current progress
        document.title = `#IAPour1000Burkinabe - ${this.data.totalTrained}/1000 Formés`;
    }
    
    // Animate number changes
    animateNumber(element, targetValue, duration = 1000) {
        if (!element) return;
        
        const startValue = parseInt(element.textContent.replace(/[^\d]/g, '')) || 0;
        const difference = targetValue - startValue;
        const increment = difference / (duration / 16);
        let currentValue = startValue;
        
        const timer = setInterval(() => {
            currentValue += increment;
            
            if ((increment > 0 && currentValue >= targetValue) || 
                (increment < 0 && currentValue <= targetValue)) {
                currentValue = targetValue;
                clearInterval(timer);
            }
            
            element.textContent = Math.floor(currentValue).toLocaleString('fr-FR');
        }, 16);
    }
    
    // Setup event listeners
    setupEventListeners() {
        // Listen for storage changes from other tabs
        window.addEventListener('storage', (e) => {
            if (e.key === this.storageKey) {
                this.data = this.loadFromStorage();
                this.render();
            }
        });
        
        // Listen for custom progress update events
        window.addEventListener('progressUpdated', (e) => {
            if (e.detail && e.detail.source !== 'self') {
                this.data = e.detail.data;
                this.render();
            }
        });
    }
    
    // Start periodic updates (check for changes every 5 minutes)
    startPeriodicUpdate() {
        setInterval(() => {
            // Reload data in case it was updated elsewhere
            const freshData = this.loadFromStorage();
            if (freshData.lastUpdated !== this.data.lastUpdated) {
                this.data = freshData;
                this.render();
            }
        }, 5 * 60 * 1000); // 5 minutes
    }
    
    // Show update notification
    showUpdateNotification() {
        if (window.IAPour1000Utils) {
            window.IAPour1000Utils.showToast(
                'Progression mise à jour avec succès!', 
                'success', 
                3000
            );
        }
    }
    
    // Get current progress data
    getData() {
        return { ...this.data };
    }
    
    // Get progress percentage
    getProgressPercentage() {
        return Math.round((this.data.totalTrained / this.data.goal) * 100);
    }
    
    // Get next milestone
    getNextMilestone() {
        return this.data.milestones.find(m => !m.reached);
    }
    
    // Export data for backup
    exportData() {
        const dataStr = JSON.stringify(this.data, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);
        
        const link = document.createElement('a');
        link.href = url;
        link.download = `iapour1000_progress_${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        URL.revokeObjectURL(url);
    }
    
    // Import data from backup
    importData(jsonData) {
        try {
            const importedData = JSON.parse(jsonData);
            const validatedData = this.validateData(importedData);
            
            this.data = validatedData;
            if (this.saveToStorage()) {
                this.render();
                return true;
            }
        } catch (error) {
            console.error('Error importing data:', error);
        }
        return false;
    }
    
    // Reset to default data
    reset() {
        if (confirm('Êtes-vous sûr de vouloir réinitialiser toutes les données de progression?')) {
            this.data = this.getDefaultData();
            this.saveToStorage();
            this.render();
            
            if (window.IAPour1000Utils) {
                window.IAPour1000Utils.showToast(
                    'Données de progression réinitialisées', 
                    'info'
                );
            }
        }
    }
}

// Initialize progress tracker when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    window.progressTracker = new ProgressTracker();
});

// Export for use in admin panel
window.ProgressTracker = ProgressTracker;