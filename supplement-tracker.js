// Supplement Tracker App
class SupplementTracker {
    constructor() {
        this.supplements = this.loadFromStorage('supplements') || [];
        this.intakeRecords = this.loadFromStorage('intakeRecords') || {};
        this.currentDate = new Date().toISOString().split('T')[0];
        
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.updateCurrentDate();
        this.renderDashboard();
        this.renderSupplementsList();
        this.renderIntakeSection();
        this.renderHistory();
    }

    // Storage functions
    saveToStorage(key, data) {
        localStorage.setItem(`supplement-tracker-${key}`, JSON.stringify(data));
    }

    loadFromStorage(key) {
        const data = localStorage.getItem(`supplement-tracker-${key}`);
        return data ? JSON.parse(data) : null;
    }

    // Event listeners
    setupEventListeners() {
        // Navigation
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.addEventListener('click', (e) => this.showSection(e.target.dataset.section));
        });

        // Supplement form
        document.getElementById('supplement-form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.addSupplement();
        });

        // Intake date change
        document.getElementById('intake-date').addEventListener('change', (e) => {
            this.currentDate = e.target.value;
            this.renderIntakeSection();
        });

        // History filter
        document.getElementById('history-period').addEventListener('change', () => {
            this.renderHistory();
        });
    }

    // Navigation
    showSection(sectionId) {
        // Remove active class from all nav buttons and sections
        document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
        document.querySelectorAll('.app-section').forEach(section => section.classList.remove('active'));

        // Add active class to clicked nav button and corresponding section
        document.querySelector(`[data-section="${sectionId}"]`).classList.add('active');
        document.getElementById(sectionId).classList.add('active');

        // Refresh content based on section
        switch(sectionId) {
            case 'dashboard':
                this.renderDashboard();
                break;
            case 'add-supplement':
                this.renderSupplementsList();
                break;
            case 'record-intake':
                this.renderIntakeSection();
                break;
            case 'history':
                this.renderHistory();
                break;
        }
    }

    // Date functions
    updateCurrentDate() {
        const today = new Date();
        const options = { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        };
        document.getElementById('current-date').textContent = today.toLocaleDateString('en-US', options);
        document.getElementById('intake-date').value = this.currentDate;
    }

    // Supplement management
    addSupplement() {
        const form = document.getElementById('supplement-form');
        const formData = new FormData(form);
        
        const supplement = {
            id: Date.now().toString(),
            name: formData.get('name'),
            dosage: formData.get('dosage'),
            frequency: parseInt(formData.get('frequency')),
            notes: formData.get('notes') || '',
            createdAt: new Date().toISOString()
        };

        this.supplements.push(supplement);
        this.saveToStorage('supplements', this.supplements);
        
        form.reset();
        this.renderSupplementsList();
        this.renderDashboard();
        this.renderIntakeSection();
        
        this.showMessage('Supplement added successfully!', 'success');
    }

    deleteSupplement(id) {
        if (confirm('Are you sure you want to delete this supplement?')) {
            this.supplements = this.supplements.filter(s => s.id !== id);
            this.saveToStorage('supplements', this.supplements);
            
            // Remove from all intake records
            Object.keys(this.intakeRecords).forEach(date => {
                if (this.intakeRecords[date][id]) {
                    delete this.intakeRecords[date][id];
                }
            });
            this.saveToStorage('intakeRecords', this.intakeRecords);
            
            this.renderSupplementsList();
            this.renderDashboard();
            this.renderIntakeSection();
            this.renderHistory();
            
            this.showMessage('Supplement deleted successfully!', 'success');
        }
    }

    // Intake tracking
    recordIntake(supplementId, doses = 1) {
        if (!this.intakeRecords[this.currentDate]) {
            this.intakeRecords[this.currentDate] = {};
        }
        
        if (!this.intakeRecords[this.currentDate][supplementId]) {
            this.intakeRecords[this.currentDate][supplementId] = 0;
        }
        
        this.intakeRecords[this.currentDate][supplementId] += doses;
        this.saveToStorage('intakeRecords', this.intakeRecords);
        
        this.renderIntakeSection();
        this.renderDashboard();
    }

    updateIntakeDoses(supplementId, doses) {
        if (!this.intakeRecords[this.currentDate]) {
            this.intakeRecords[this.currentDate] = {};
        }
        
        this.intakeRecords[this.currentDate][supplementId] = Math.max(0, doses);
        this.saveToStorage('intakeRecords', this.intakeRecords);
        
        this.renderIntakeSection();
        this.renderDashboard();
    }

    // Rendering functions
    renderDashboard() {
        const today = new Date().toISOString().split('T')[0];
        const todayIntake = this.intakeRecords[today] || {};
        
        // Count taken supplements
        const takenCount = Object.keys(todayIntake).filter(id => todayIntake[id] > 0).length;
        const totalSupplements = this.supplements.length;
        const completionRate = totalSupplements > 0 ? Math.round((takenCount / totalSupplements) * 100) : 0;
        
        document.getElementById('taken-count').textContent = takenCount;
        document.getElementById('total-supplements').textContent = totalSupplements;
        document.getElementById('completion-rate').textContent = `${completionRate}%`;
        
        // Render today's supplement list
        const todaysList = document.getElementById('todays-list');
        if (this.supplements.length === 0) {
            todaysList.innerHTML = '<div class="empty-state"><h3>No supplements added yet</h3><p>Go to "Add Supplement" to get started!</p></div>';
            return;
        }
        
        todaysList.innerHTML = this.supplements.map(supplement => {
            const taken = todayIntake[supplement.id] || 0;
            const isComplete = taken >= supplement.frequency;
            
            return `
                <div class="intake-item ${isComplete ? 'taken' : ''}">
                    <div class="intake-info">
                        <h4>${supplement.name}</h4>
                        <div class="dosage">${supplement.dosage} • ${supplement.frequency}x daily</div>
                    </div>
                    <div class="intake-status">
                        <span class="text-${isComplete ? 'success' : 'muted'}">
                            ${taken}/${supplement.frequency} taken
                        </span>
                    </div>
                </div>
            `;
        }).join('');
    }

    renderSupplementsList() {
        const container = document.getElementById('supplements-list');
        
        if (this.supplements.length === 0) {
            container.innerHTML = '<div class="empty-state"><h3>No supplements added yet</h3><p>Add your first supplement using the form above!</p></div>';
            return;
        }
        
        container.innerHTML = this.supplements.map(supplement => `
            <div class="supplement-card">
                <h4>${supplement.name}</h4>
                <div class="dosage">${supplement.dosage}</div>
                <div class="frequency">${supplement.frequency}x daily</div>
                ${supplement.notes ? `<div class="notes">${supplement.notes}</div>` : ''}
                <div class="actions">
                    <button class="btn btn-secondary btn-sm" onclick="tracker.deleteSupplement('${supplement.id}')">
                        Delete
                    </button>
                </div>
            </div>
        `).join('');
    }

    renderIntakeSection() {
        const container = document.getElementById('intake-supplements');
        const dateIntake = this.intakeRecords[this.currentDate] || {};
        
        if (this.supplements.length === 0) {
            container.innerHTML = '<div class="empty-state"><h3>No supplements to track</h3><p>Add supplements first to start tracking your intake!</p></div>';
            return;
        }
        
        container.innerHTML = this.supplements.map(supplement => {
            const taken = dateIntake[supplement.id] || 0;
            const isComplete = taken >= supplement.frequency;
            
            return `
                <div class="intake-item ${isComplete ? 'taken' : ''}">
                    <div class="intake-info">
                        <h4>${supplement.name}</h4>
                        <div class="dosage">${supplement.dosage} • ${supplement.frequency}x daily</div>
                    </div>
                    <div class="intake-controls">
                        <div class="dose-counter">
                            <button class="dose-btn" onclick="tracker.updateIntakeDoses('${supplement.id}', ${Math.max(0, taken - 1)})">-</button>
                            <span class="dose-count">${taken}</span>
                            <button class="dose-btn" onclick="tracker.updateIntakeDoses('${supplement.id}', ${taken + 1})">+</button>
                        </div>
                        <button class="btn btn-success btn-sm" onclick="tracker.recordIntake('${supplement.id}')">
                            Take Dose
                        </button>
                    </div>
                </div>
            `;
        }).join('');
    }

    renderHistory() {
        const container = document.getElementById('history-content');
        const period = document.getElementById('history-period').value;
        const dates = this.getHistoryDates(period);
        
        if (dates.length === 0 || this.supplements.length === 0) {
            container.innerHTML = '<div class="empty-state"><h3>No history to show</h3><p>Start tracking your supplements to see your history!</p></div>';
            return;
        }
        
        container.innerHTML = dates.map(date => {
            const dateIntake = this.intakeRecords[date] || {};
            const dateObj = new Date(date);
            const isToday = date === new Date().toISOString().split('T')[0];
            
            return `
                <div class="history-day">
                    <h4>${dateObj.toLocaleDateString('en-US', { 
                        weekday: 'long', 
                        month: 'short', 
                        day: 'numeric' 
                    })}${isToday ? ' (Today)' : ''}</h4>
                    <div class="history-supplements">
                        ${this.supplements.map(supplement => {
                            const taken = dateIntake[supplement.id] || 0;
                            const isComplete = taken >= supplement.frequency;
                            
                            return `
                                <div class="history-supplement ${isComplete ? 'taken' : ''}">
                                    <span>${supplement.name}</span>
                                    <span class="text-${isComplete ? 'success' : 'muted'}">
                                        ${taken}/${supplement.frequency}
                                    </span>
                                </div>
                            `;
                        }).join('')}
                    </div>
                </div>
            `;
        }).join('');
    }

    getHistoryDates(period) {
        const today = new Date();
        const dates = [];
        let days = period === 'all' ? 365 : parseInt(period);
        
        // If 'all', find the earliest date in intake records
        if (period === 'all') {
            const allDates = Object.keys(this.intakeRecords);
            if (allDates.length === 0) return [];
            
            const earliestDate = new Date(Math.min(...allDates.map(d => new Date(d))));
            days = Math.ceil((today - earliestDate) / (1000 * 60 * 60 * 24)) + 1;
        }
        
        for (let i = 0; i < days; i++) {
            const date = new Date(today);
            date.setDate(date.getDate() - i);
            const dateString = date.toISOString().split('T')[0];
            
            // Only include dates that have some data or are recent
            if (this.intakeRecords[dateString] || i < 7) {
                dates.push(dateString);
            }
        }
        
        return dates;
    }

    // Utility functions
    showMessage(message, type = 'info') {
        // Create a simple toast message
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        toast.textContent = message;
        toast.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'success' ? '#48bb78' : '#667eea'};
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            z-index: 1000;
            animation: slideIn 0.3s ease;
        `;
        
        document.body.appendChild(toast);
        
        setTimeout(() => {
            toast.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }
}

// Add CSS for toast animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(style);

// Initialize the app when the DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.tracker = new SupplementTracker();
});

// Export for potential use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = SupplementTracker;
}

