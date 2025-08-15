// #IAPour1000Burkinabe - Progress Tracker Component

class ProgressTracker {
    constructor() {
        this.data = null;
        this.elements = this.getElements();
    }
    
    // Initialize the progress tracker
    async init() {
        await this.loadProgressData();
        this.render();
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
    
    // Load data from JSON file
    async loadProgressData() {
        try {
            const response = await fetch('data/progress.json');
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            this.data = await response.json();
        } catch (error) {
            console.error('Error loading progress data:', error);
            // Fallback to some default data structure if fetch fails
            this.data = {
                totalTrained: 0,
                goal: 1000,
                statistics: {
                    averageAttendance: 0,
                    completionRate: 0,
                    totalSessions: 0
                }
            };
        }
    }
    
    // Render progress data to DOM
    render() {
        if (!this.data) return;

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
}

// Initialize progress tracker when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    const progressTracker = new ProgressTracker();
    progressTracker.init();
});