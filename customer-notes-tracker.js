class CustomerNotesTracker {
    constructor() {
        this.notes = [];
        this.currentEditId = null;
        this.filteredNotes = [];
        
        this.init();
    }

    init() {
        this.loadNotes();
        this.bindEvents();
        this.renderNotes();
        this.setDefaultDate();
    }

    // Set today's date as default
    setDefaultDate() {
        const today = new Date().toISOString().split('T')[0];
        document.getElementById('note-date').value = today;
    }

    // Load notes from localStorage
    loadNotes() {
        const savedNotes = localStorage.getItem('customerNotes');
        if (savedNotes) {
            this.notes = JSON.parse(savedNotes);
        }
        this.filteredNotes = [...this.notes];
    }

    // Save notes to localStorage
    saveNotes() {
        localStorage.setItem('customerNotes', JSON.stringify(this.notes));
    }

    // Bind all event listeners
    bindEvents() {
        // Form toggle
        document.getElementById('toggle-form').addEventListener('click', () => {
            this.toggleForm();
        });

        // Form submission
        document.getElementById('customer-note-form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleFormSubmit();
        });

        // Cancel form
        document.getElementById('cancel-form').addEventListener('click', () => {
            this.hideForm();
        });

        // Search functionality
        document.getElementById('search-input').addEventListener('input', (e) => {
            this.handleSearch(e.target.value);
        });

        document.getElementById('search-btn').addEventListener('click', () => {
            const searchTerm = document.getElementById('search-input').value;
            this.handleSearch(searchTerm);
        });

        // Filter functionality
        document.getElementById('filter-engagement').addEventListener('change', () => {
            this.applyFilters();
        });

        document.getElementById('filter-health').addEventListener('change', () => {
            this.applyFilters();
        });

        document.getElementById('clear-filters').addEventListener('click', () => {
            this.clearFilters();
        });

        // Modal events
        document.getElementById('close-modal').addEventListener('click', () => {
            this.closeEditModal();
        });

        document.getElementById('cancel-edit').addEventListener('click', () => {
            this.closeEditModal();
        });

        document.getElementById('edit-note-form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleEditSubmit();
        });

        // Close modal when clicking outside
        document.getElementById('edit-modal').addEventListener('click', (e) => {
            if (e.target.id === 'edit-modal') {
                this.closeEditModal();
            }
        });

        // Enter key for search
        document.getElementById('search-input').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.handleSearch(e.target.value);
            }
        });

        // HTML Export functionality
        document.getElementById('export-html').addEventListener('click', () => {
            this.showHTMLExportModal();
        });

        document.getElementById('close-html-modal').addEventListener('click', () => {
            this.closeHTMLExportModal();
        });

        document.getElementById('copy-html').addEventListener('click', () => {
            this.copyHTMLToClipboard();
        });

        document.getElementById('download-html').addEventListener('click', () => {
            this.downloadHTML();
        });

        // Close HTML export modal when clicking outside
        document.getElementById('html-export-modal').addEventListener('click', (e) => {
            if (e.target.id === 'html-export-modal') {
                this.closeHTMLExportModal();
            }
        });
    }

    // Toggle form visibility
    toggleForm() {
        const form = document.getElementById('customer-note-form');
        const button = document.getElementById('toggle-form');
        
        if (form.classList.contains('hidden')) {
            this.showForm();
        } else {
            this.hideForm();
        }
    }

    // Show form
    showForm() {
        const form = document.getElementById('customer-note-form');
        const button = document.getElementById('toggle-form');
        
        form.classList.remove('hidden');
        form.classList.add('fade-in');
        button.textContent = '− Cancel';
        button.classList.remove('btn-primary');
        button.classList.add('btn-secondary');
    }

    // Hide form
    hideForm() {
        const form = document.getElementById('customer-note-form');
        const button = document.getElementById('toggle-form');
        
        form.classList.add('hidden');
        button.textContent = '+ Add Note';
        button.classList.remove('btn-secondary');
        button.classList.add('btn-primary');
        
        this.resetForm();
    }

    // Reset form fields
    resetForm() {
        document.getElementById('customer-note-form').reset();
        this.setDefaultDate();
    }

    // Handle form submission
    handleFormSubmit() {
        const formData = new FormData(document.getElementById('customer-note-form'));
        const noteData = {
            id: Date.now().toString(),
            customerName: formData.get('customerName'),
            date: formData.get('date'),
            comments: formData.get('comments'),
            engagementStatus: formData.get('engagementStatus'),
            blockersStatus: formData.get('blockersStatus'),
            blockerReason: formData.get('blockerReason'),
            healthStatus: formData.get('healthStatus'),
            productFeedback: formData.get('productFeedback'),
            createdAt: new Date().toISOString()
        };

        this.addNote(noteData);
        this.hideForm();
        this.showSuccessMessage('Note added successfully!');
    }

    // Add new note
    addNote(noteData) {
        this.notes.unshift(noteData); // Add to beginning of array
        this.saveNotes();
        this.applyFilters(); // Re-apply current filters
        this.renderNotes();
    }

    // Delete note
    deleteNote(id) {
        if (confirm('Are you sure you want to delete this note?')) {
            this.notes = this.notes.filter(note => note.id !== id);
            this.saveNotes();
            this.applyFilters();
            this.renderNotes();
            this.showSuccessMessage('Note deleted successfully!');
        }
    }

    // Edit note
    editNote(id) {
        const note = this.notes.find(note => note.id === id);
        if (!note) return;

        this.currentEditId = id;
        
        // Populate edit form
        document.getElementById('edit-customer-name').value = note.customerName;
        document.getElementById('edit-note-date').value = note.date;
        document.getElementById('edit-comments').value = note.comments || '';
        document.getElementById('edit-engagement-status').value = note.engagementStatus;
        document.getElementById('edit-blockers-status').value = note.blockersStatus;
        document.getElementById('edit-blocker-reason').value = note.blockerReason || '';
        document.getElementById('edit-health-status').value = note.healthStatus;
        document.getElementById('edit-product-feedback').value = note.productFeedback || '';

        // Show modal
        document.getElementById('edit-modal').classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    }

    // Handle edit form submission
    handleEditSubmit() {
        const formData = new FormData(document.getElementById('edit-note-form'));
        const noteIndex = this.notes.findIndex(note => note.id === this.currentEditId);
        
        if (noteIndex === -1) return;

        // Update note data
        this.notes[noteIndex] = {
            ...this.notes[noteIndex],
            customerName: formData.get('customerName'),
            date: formData.get('date'),
            comments: formData.get('comments'),
            engagementStatus: formData.get('engagementStatus'),
            blockersStatus: formData.get('blockersStatus'),
            blockerReason: formData.get('blockerReason'),
            healthStatus: formData.get('healthStatus'),
            productFeedback: formData.get('productFeedback'),
            updatedAt: new Date().toISOString()
        };

        this.saveNotes();
        this.applyFilters();
        this.renderNotes();
        this.closeEditModal();
        this.showSuccessMessage('Note updated successfully!');
    }

    // Close edit modal
    closeEditModal() {
        document.getElementById('edit-modal').classList.add('hidden');
        document.body.style.overflow = 'auto';
        this.currentEditId = null;
    }

    // Handle search
    handleSearch(searchTerm) {
        const term = searchTerm.toLowerCase().trim();
        
        if (!term) {
            this.filteredNotes = [...this.notes];
        } else {
            this.filteredNotes = this.notes.filter(note => 
                note.customerName.toLowerCase().includes(term) ||
                (note.comments && note.comments.toLowerCase().includes(term)) ||
                (note.blockerReason && note.blockerReason.toLowerCase().includes(term)) ||
                (note.productFeedback && note.productFeedback.toLowerCase().includes(term))
            );
        }
        
        this.applyFilters();
        this.renderNotes();
    }

    // Apply filters
    applyFilters() {
        const engagementFilter = document.getElementById('filter-engagement').value;
        const healthFilter = document.getElementById('filter-health').value;
        const searchTerm = document.getElementById('search-input').value.toLowerCase().trim();

        let filtered = [...this.notes];

        // Apply search filter
        if (searchTerm) {
            filtered = filtered.filter(note => 
                note.customerName.toLowerCase().includes(searchTerm) ||
                (note.comments && note.comments.toLowerCase().includes(searchTerm)) ||
                (note.blockerReason && note.blockerReason.toLowerCase().includes(searchTerm)) ||
                (note.productFeedback && note.productFeedback.toLowerCase().includes(searchTerm))
            );
        }

        // Apply engagement filter
        if (engagementFilter) {
            filtered = filtered.filter(note => note.engagementStatus === engagementFilter);
        }

        // Apply health filter
        if (healthFilter) {
            filtered = filtered.filter(note => note.healthStatus === healthFilter);
        }

        this.filteredNotes = filtered;
    }

    // Clear all filters
    clearFilters() {
        document.getElementById('search-input').value = '';
        document.getElementById('filter-engagement').value = '';
        document.getElementById('filter-health').value = '';
        
        this.filteredNotes = [...this.notes];
        this.renderNotes();
    }

    // Render notes
    renderNotes() {
        const container = document.getElementById('notes-container');
        const notesCount = document.getElementById('notes-count');
        
        notesCount.textContent = this.filteredNotes.length;

        if (this.filteredNotes.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <div class="empty-icon">📝</div>
                    <h3>No customer notes found</h3>
                    <p>${this.notes.length === 0 ? 'Add your first customer note to get started tracking interactions.' : 'Try adjusting your search or filters.'}</p>
                </div>
            `;
            return;
        }

        const notesHTML = this.filteredNotes.map(note => this.createNoteHTML(note)).join('');
        container.innerHTML = notesHTML;

        // Add event listeners to action buttons
        this.bindNoteActions();
    }

    // Create HTML for a single note
    createNoteHTML(note) {
        const formattedDate = new Date(note.date).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });

        return `
            <div class="note-card slide-up" data-id="${note.id}">
                <div class="note-header">
                    <div>
                        <div class="note-customer">${this.escapeHtml(note.customerName)}</div>
                        <div class="note-date">${formattedDate}</div>
                    </div>
                    <div class="note-actions">
                        <button class="btn btn-outline edit-btn" data-id="${note.id}">Edit</button>
                        <button class="btn btn-danger delete-btn" data-id="${note.id}">Delete</button>
                    </div>
                </div>

                <div class="status-indicators">
                    <span class="status-badge status-${note.engagementStatus}">
                        Engagement: ${note.engagementStatus}
                    </span>
                    <span class="status-badge status-${note.blockersStatus}">
                        Blockers: ${note.blockersStatus}
                    </span>
                    <span class="status-badge status-${note.healthStatus}">
                        Health: ${note.healthStatus}
                    </span>
                </div>

                <div class="note-content">
                    ${note.comments ? `
                        <div class="note-section">
                            <h4>Comments</h4>
                            <p>${this.escapeHtml(note.comments)}</p>
                        </div>
                    ` : ''}

                    ${note.blockerReason ? `
                        <div class="note-section">
                            <h4>Blocker Reason</h4>
                            <p>${this.escapeHtml(note.blockerReason)}</p>
                        </div>
                    ` : ''}

                    ${note.productFeedback ? `
                        <div class="note-section">
                            <h4>Product Feedback</h4>
                            <p>${this.escapeHtml(note.productFeedback)}</p>
                        </div>
                    ` : ''}
                </div>
            </div>
        `;
    }

    // Bind event listeners to note action buttons
    bindNoteActions() {
        // Edit buttons
        document.querySelectorAll('.edit-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = e.target.getAttribute('data-id');
                this.editNote(id);
            });
        });

        // Delete buttons
        document.querySelectorAll('.delete-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = e.target.getAttribute('data-id');
                this.deleteNote(id);
            });
        });
    }

    // Show success message
    showSuccessMessage(message) {
        // Create toast notification
        const toast = document.createElement('div');
        toast.className = 'toast-notification';
        toast.innerHTML = `
            <div class="toast-content">
                <span class="toast-icon">✓</span>
                <span class="toast-message">${message}</span>
            </div>
        `;
        
        // Add toast styles
        toast.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #10b981;
            color: white;
            padding: 16px 20px;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(16, 185, 129, 0.3);
            z-index: 1001;
            animation: slideInRight 0.3s ease-out;
        `;

        document.body.appendChild(toast);

        // Remove toast after 3 seconds
        setTimeout(() => {
            toast.style.animation = 'slideOutRight 0.3s ease-in';
            setTimeout(() => {
                document.body.removeChild(toast);
            }, 300);
        }, 3000);
    }

    // Escape HTML to prevent XSS
    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    // Export notes as JSON
    exportNotes() {
        const dataStr = JSON.stringify(this.notes, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);
        
        const link = document.createElement('a');
        link.href = url;
        link.download = `customer-notes-${new Date().toISOString().split('T')[0]}.json`;
        link.click();
        
        URL.revokeObjectURL(url);
    }

    // Import notes from JSON
    importNotes(file) {
        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const importedNotes = JSON.parse(e.target.result);
                if (Array.isArray(importedNotes)) {
                    this.notes = importedNotes;
                    this.saveNotes();
                    this.applyFilters();
                    this.renderNotes();
                    this.showSuccessMessage('Notes imported successfully!');
                } else {
                    throw new Error('Invalid file format');
                }
            } catch (error) {
                alert('Error importing notes: Invalid file format');
            }
        };
        reader.readAsText(file);
    }

    // HTML Export Methods
    showHTMLExportModal() {
        if (this.filteredNotes.length === 0) {
            alert('No notes to export. Please add some notes first or adjust your filters.');
            return;
        }

        const htmlContent = this.generateHTMLNotes();
        document.getElementById('html-output').value = htmlContent;
        document.getElementById('html-export-modal').classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    }

    closeHTMLExportModal() {
        document.getElementById('html-export-modal').classList.add('hidden');
        document.body.style.overflow = 'auto';
    }

    generateHTMLNotes() {
        // Use filtered notes (respects current search/filters)
        const notesToExport = this.filteredNotes;

        // Generate HTML with inline styles
        let html = `<div class="customer-notes-export">
    <div class="export-header">
        <h2>Customer Notes Report</h2>
        <p class="export-meta">Exported on: ${new Date().toLocaleDateString('en-US', { 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        })}</p>
        <p class="export-count">Total Notes: ${notesToExport.length}</p>
    </div>

    <div class="notes-list">`;

        notesToExport.forEach((note, index) => {
            const formattedDate = new Date(note.date).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            });

            html += `
        <div class="note-card-export">
            <div class="note-number">#${index + 1}</div>
            <div class="note-header-export">
                <h3 class="customer-name-export">${this.escapeHtml(note.customerName)}</h3>
                <span class="note-date-export">${formattedDate}</span>
            </div>

            <div class="status-row">
                <span class="status-badge-export status-${note.engagementStatus}">
                    <strong>Engagement:</strong> ${this.capitalizeStatus(note.engagementStatus)}
                </span>
                <span class="status-badge-export status-${note.blockersStatus}">
                    <strong>Blockers:</strong> ${this.capitalizeStatus(note.blockersStatus)}
                </span>
                <span class="status-badge-export status-${note.healthStatus}">
                    <strong>Health:</strong> ${this.capitalizeStatus(note.healthStatus)}
                </span>
            </div>

            <div class="note-body-export">`;

            if (note.comments) {
                html += `
                <div class="note-field">
                    <h4>Comments</h4>
                    <p>${this.escapeHtml(note.comments)}</p>
                </div>`;
            }

            if (note.blockerReason) {
                html += `
                <div class="note-field">
                    <h4>Blocker Reason</h4>
                    <p>${this.escapeHtml(note.blockerReason)}</p>
                </div>`;
            }

            if (note.productFeedback) {
                html += `
                <div class="note-field">
                    <h4>Product Feedback</h4>
                    <p>${this.escapeHtml(note.productFeedback)}</p>
                </div>`;
            }

            html += `
            </div>
        </div>`;
        });

        html += `
    </div>

    <div class="export-footer">
        <p>Generated by Customer Notes Tracker</p>
    </div>
</div>

<style>
/* Customer Notes Export Styles */
.customer-notes-export {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
    max-width: 900px;
    margin: 0 auto;
    padding: 40px 20px;
    background: #ffffff;
    color: #1f2937;
}

.export-header {
    text-align: center;
    padding-bottom: 30px;
    border-bottom: 3px solid #667eea;
    margin-bottom: 40px;
}

.export-header h2 {
    font-size: 2.5rem;
    font-weight: 700;
    color: #1f2937;
    margin-bottom: 12px;
}

.export-meta {
    font-size: 0.95rem;
    color: #6b7280;
    margin: 8px 0;
}

.export-count {
    font-size: 1rem;
    color: #667eea;
    font-weight: 600;
    margin: 8px 0 0 0;
}

.notes-list {
    display: flex;
    flex-direction: column;
    gap: 30px;
}

.note-card-export {
    background: #ffffff;
    border: 2px solid #e5e7eb;
    border-radius: 12px;
    padding: 24px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
    position: relative;
    page-break-inside: avoid;
}

.note-number {
    position: absolute;
    top: -12px;
    left: 20px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    padding: 4px 12px;
    border-radius: 20px;
    font-size: 0.85rem;
    font-weight: 600;
}

.note-header-export {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 16px;
    padding-bottom: 12px;
    border-bottom: 1px solid #e5e7eb;
}

.customer-name-export {
    font-size: 1.5rem;
    font-weight: 700;
    color: #1f2937;
    margin: 0;
}

.note-date-export {
    font-size: 0.9rem;
    color: #6b7280;
    background: #f3f4f6;
    padding: 6px 12px;
    border-radius: 6px;
    font-weight: 500;
}

.status-row {
    display: flex;
    gap: 12px;
    flex-wrap: wrap;
    margin-bottom: 20px;
}

.status-badge-export {
    padding: 8px 14px;
    border-radius: 8px;
    font-size: 0.85rem;
    font-weight: 500;
    border: 2px solid;
}

.status-badge-export.status-blue {
    background-color: #dbeafe;
    color: #1e40af;
    border-color: #93c5fd;
}

.status-badge-export.status-green {
    background-color: #dcfce7;
    color: #166534;
    border-color: #86efac;
}

.status-badge-export.status-yellow {
    background-color: #fef3c7;
    color: #92400e;
    border-color: #fcd34d;
}

.status-badge-export.status-red {
    background-color: #fee2e2;
    color: #991b1b;
    border-color: #fca5a5;
}

.note-body-export {
    display: flex;
    flex-direction: column;
    gap: 16px;
}

.note-field {
    background: #f9fafb;
    padding: 16px;
    border-radius: 8px;
    border-left: 4px solid #667eea;
}

.note-field h4 {
    font-size: 0.95rem;
    font-weight: 600;
    color: #374151;
    margin: 0 0 8px 0;
    text-transform: uppercase;
    letter-spacing: 0.5px;
}

.note-field p {
    font-size: 0.95rem;
    line-height: 1.6;
    color: #4b5563;
    margin: 0;
    white-space: pre-wrap;
}

.export-footer {
    text-align: center;
    margin-top: 40px;
    padding-top: 20px;
    border-top: 2px solid #e5e7eb;
    color: #9ca3af;
    font-size: 0.875rem;
    font-style: italic;
}

/* Print styles */
@media print {
    .customer-notes-export {
        padding: 20px;
    }
    
    .note-card-export {
        box-shadow: none;
        border: 1px solid #d1d5db;
    }
}

/* Mobile responsive */
@media (max-width: 600px) {
    .note-header-export {
        flex-direction: column;
        align-items: flex-start;
        gap: 8px;
    }
    
    .customer-name-export {
        font-size: 1.25rem;
    }
    
    .status-row {
        flex-direction: column;
        gap: 8px;
    }
}
</style>`;

        return html;
    }

    capitalizeStatus(status) {
        return status.charAt(0).toUpperCase() + status.slice(1);
    }

    async copyHTMLToClipboard() {
        const htmlContent = document.getElementById('html-output').value;
        
        try {
            await navigator.clipboard.writeText(htmlContent);
            this.showCopySuccessNotification();
        } catch (err) {
            // Fallback for older browsers
            const textArea = document.createElement('textarea');
            textArea.value = htmlContent;
            textArea.style.position = 'fixed';
            textArea.style.left = '-999999px';
            document.body.appendChild(textArea);
            textArea.select();
            document.execCommand('copy');
            document.body.removeChild(textArea);
            this.showCopySuccessNotification();
        }
    }

    showCopySuccessNotification() {
        const notification = document.createElement('div');
        notification.className = 'copy-success-notification';
        notification.innerHTML = '<span style="font-size: 1.2rem;">✓</span> HTML copied to clipboard!';
        document.body.appendChild(notification);
        
        setTimeout(() => {
            if (document.body.contains(notification)) {
                document.body.removeChild(notification);
            }
        }, 3000);
    }

    downloadHTML() {
        const htmlContent = document.getElementById('html-output').value;
        const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `customer-notes-${new Date().toISOString().split('T')[0]}.html`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.URL.revokeObjectURL(url);
        
        this.showSuccessMessage('HTML file downloaded successfully!');
    }
}

// Add toast animation styles
const toastStyles = document.createElement('style');
toastStyles.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }

    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }

    .toast-content {
        display: flex;
        align-items: center;
        gap: 8px;
    }

    .toast-icon {
        font-weight: bold;
        font-size: 1.1rem;
    }
`;
document.head.appendChild(toastStyles);

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.customerNotesTracker = new CustomerNotesTracker();
});

// Add keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + N to add new note
    if ((e.ctrlKey || e.metaKey) && e.key === 'n') {
        e.preventDefault();
        const form = document.getElementById('customer-note-form');
        if (form.classList.contains('hidden')) {
            window.customerNotesTracker.showForm();
        }
    }

    // Escape to close modal or form
    if (e.key === 'Escape') {
        const editModal = document.getElementById('edit-modal');
        const htmlModal = document.getElementById('html-export-modal');
        const form = document.getElementById('customer-note-form');
        
        if (!editModal.classList.contains('hidden')) {
            window.customerNotesTracker.closeEditModal();
        } else if (!htmlModal.classList.contains('hidden')) {
            window.customerNotesTracker.closeHTMLExportModal();
        } else if (!form.classList.contains('hidden')) {
            window.customerNotesTracker.hideForm();
        }
    }
});

