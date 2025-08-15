// #IAPour1000Burkinabe - Training Calendar Component

class TrainingCalendar {
    constructor() {
        this.currentDate = new Date();
        this.selectedDate = null;
        this.sessions = [];
        this.elements = this.getElements();
        this.monthNames = [
            'Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin',
            'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'
        ];
        this.dayNames = ['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam'];
    }
    
    // Initialize calendar
    async init() {
        await this.loadSessions();
        this.setupEventListeners();
        this.render();
        console.log('📅 Training Calendar initialized');
    }
    
    // Get DOM elements
    getElements() {
        return {
            calendarGrid: document.getElementById('calendarGrid'),
            currentMonth: document.getElementById('currentMonth'),
            prevMonth: document.getElementById('prevMonth'),
            nextMonth: document.getElementById('nextMonth'),
            sessionDate: document.getElementById('sessionDate'),
            sessionTime: document.getElementById('sessionTime'),
            sessionTopic: document.getElementById('sessionTopic'),
            sessionDuration: document.getElementById('sessionDuration')
        };
    }
    
    // Load training sessions data
    async loadSessions() {
        try {
            const response = await fetch('data/sessions.json');
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            this.sessions = await response.json();
        } catch (error) {
            console.error('Error loading sessions data:', error);
            this.sessions = [];
        }
    }
    
    // Setup event listeners
    setupEventListeners() {
        // Month navigation
        if (this.elements.prevMonth) {
            this.elements.prevMonth.addEventListener('click', () => {
                this.currentDate.setMonth(this.currentDate.getMonth() - 1);
                this.render();
            });
        }
        
        if (this.elements.nextMonth) {
            this.elements.nextMonth.addEventListener('click', () => {
                this.currentDate.setMonth(this.currentDate.getMonth() + 1);
                this.render();
            });
        }
        
        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (e.target.closest('.calendar-container')) {
                switch(e.key) {
                    case 'ArrowLeft':
                        e.preventDefault();
                        this.currentDate.setMonth(this.currentDate.getMonth() - 1);
                        this.render();
                        break;
                    case 'ArrowRight':
                        e.preventDefault();
                        this.currentDate.setMonth(this.currentDate.getMonth() + 1);
                        this.render();
                        break;
                }
            }
        });
    }
    
    // Render calendar
    render() {
        this.renderHeader();
        this.renderGrid();
        this.updateSessionDetails();
    }
    
    // Render calendar header
    renderHeader() {
        if (this.elements.currentMonth) {
            const monthYear = `${this.monthNames[this.currentDate.getMonth()]} ${this.currentDate.getFullYear()}`;
            this.elements.currentMonth.textContent = monthYear;
        }
    }
    
    // Render calendar grid
    renderGrid() {
        if (!this.elements.calendarGrid) return;
        
        this.elements.calendarGrid.innerHTML = '';
        
        // Add day headers
        this.dayNames.forEach(dayName => {
            const dayHeader = document.createElement('div');
            dayHeader.className = 'calendar-day-header';
            dayHeader.textContent = dayName;
            dayHeader.style.fontWeight = '600';
            dayHeader.style.textAlign = 'center';
            dayHeader.style.padding = 'var(--spacing-xs)';
            dayHeader.style.background = 'var(--light-gray)';
            dayHeader.style.color = 'var(--primary-color)';
            this.elements.calendarGrid.appendChild(dayHeader);
        });
        
        // Get first day of month and number of days
        const firstDay = new Date(this.currentDate.getFullYear(), this.currentDate.getMonth(), 1);
        const lastDay = new Date(this.currentDate.getFullYear(), this.currentDate.getMonth() + 1, 0);
        const daysInMonth = lastDay.getDate();
        const startingDayOfWeek = firstDay.getDay();
        
        // Add empty cells for days before month starts
        for (let i = 0; i < startingDayOfWeek; i++) {
            const emptyDay = document.createElement('div');
            emptyDay.className = 'calendar-day other-month';
            this.elements.calendarGrid.appendChild(emptyDay);
        }
        
        // Add days of the month
        for (let day = 1; day <= daysInMonth; day++) {
            const dayElement = this.createDayElement(day);
            this.elements.calendarGrid.appendChild(dayElement);
        }
        
        // Fill remaining cells
        const totalCells = this.elements.calendarGrid.children.length;
        const remainingCells = 42 - totalCells; // 6 rows × 7 days
        for (let i = 0; i < remainingCells; i++) {
            const emptyDay = document.createElement('div');
            emptyDay.className = 'calendar-day other-month';
            this.elements.calendarGrid.appendChild(emptyDay);
        }
    }
    
    // Create day element
    createDayElement(day) {
        const dayElement = document.createElement('div');
        dayElement.className = 'calendar-day';
        dayElement.textContent = day;
        
        const currentDateStr = `${this.currentDate.getFullYear()}-${String(this.currentDate.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
        const today = new Date().toISOString().split('T')[0];
        
        // Check if this day has a session
        const hasSession = this.sessions.some(session => session.date === currentDateStr);
        
        // Add appropriate classes
        if (currentDateStr === today) {
            dayElement.classList.add('today');
        }
        
        if (hasSession) {
            dayElement.classList.add('has-session');
            dayElement.setAttribute('data-tooltip', 'Session de formation prévue');
        }
        
        if (this.selectedDate === currentDateStr) {
            dayElement.classList.add('selected');
        }
        
        // Add click handler
        dayElement.addEventListener('click', () => {
            this.selectDate(currentDateStr);
        });
        
        // Add keyboard support
        dayElement.setAttribute('tabindex', '0');
        dayElement.setAttribute('role', 'button');
        dayElement.setAttribute('aria-label', `${day} ${this.monthNames[this.currentDate.getMonth()]} ${this.currentDate.getFullYear()}`);
        
        dayElement.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.selectDate(currentDateStr);
            }
        });
        
        return dayElement;
    }
    
    // Select a date
    selectDate(dateStr) {
        // Remove previous selection
        const previousSelected = this.elements.calendarGrid.querySelector('.selected');
        if (previousSelected) {
            previousSelected.classList.remove('selected');
        }
        
        // Add selection to new date
        const dayElements = this.elements.calendarGrid.querySelectorAll('.calendar-day');
        dayElements.forEach(el => {
            const day = parseInt(el.textContent);
            if (day && !el.classList.contains('other-month')) {
                const elementDateStr = `${this.currentDate.getFullYear()}-${String(this.currentDate.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
                if (elementDateStr === dateStr) {
                    el.classList.add('selected');
                }
            }
        });
        
        this.selectedDate = dateStr;
        this.updateSessionDetails();
        
        // Announce selection to screen readers
        const announcer = document.getElementById('announcer');
        if (announcer) {
            const session = this.getSessionByDate(dateStr);
            const message = session 
                ? `Date sélectionnée: ${this.formatDate(dateStr)}. Session: ${session.topic}`
                : `Date sélectionnée: ${this.formatDate(dateStr)}. Aucune session prévue.`;
            announcer.textContent = message;
        }
    }
    
    // Update session details panel
    updateSessionDetails() {
        const session = this.selectedDate ? this.getSessionByDate(this.selectedDate) : null;
        
        if (session) {
            if (this.elements.sessionDate) {
                this.elements.sessionDate.textContent = this.formatDate(session.date);
            }
            if (this.elements.sessionTime) {
                this.elements.sessionTime.textContent = session.time;
            }
            if (this.elements.sessionTopic) {
                this.elements.sessionTopic.textContent = session.topic;
            }
            if (this.elements.sessionDuration) {
                this.elements.sessionDuration.textContent = session.duration;
            }
        } else {
            if (this.elements.sessionDate) {
                this.elements.sessionDate.textContent = this.selectedDate ? this.formatDate(this.selectedDate) : 'Sélectionnez une date';
            }
            if (this.elements.sessionTime) {
                this.elements.sessionTime.textContent = '-';
            }
            if (this.elements.sessionTopic) {
                this.elements.sessionTopic.textContent = '-';
            }
            if (this.elements.sessionDuration) {
                this.elements.sessionDuration.textContent = '-';
            }
        }
    }
    
    // Get session by date
    getSessionByDate(dateStr) {
        return this.sessions.find(session => session.date === dateStr);
    }
    
    // Format date for display
    formatDate(dateStr) {
        const date = new Date(dateStr + 'T00:00:00');
        const day = date.getDate();
        const month = this.monthNames[date.getMonth()];
        const year = date.getFullYear();
        return `${day} ${month} ${year}`;
    }
}

// Initialize calendar when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    const trainingCalendar = new TrainingCalendar();
    trainingCalendar.init();
});