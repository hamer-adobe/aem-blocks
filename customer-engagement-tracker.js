class CustomerEngagementTracker {
    constructor() {
        this.data = [];
        this.headers = [];
        this.fieldEIndex = 4; // Default to column E (index 4)
        this.highlightLatest = true;
        this.initializeEventListeners();
    }

    initializeEventListeners() {
        // File upload
        document.getElementById('fileInput').addEventListener('change', this.handleFileUpload.bind(this));
        
        // Process pasted data
        document.getElementById('processData').addEventListener('click', this.processTextData.bind(this));
        
        // Search functionality
        document.getElementById('searchInput').addEventListener('input', this.filterTable.bind(this));
        
        // Column filter
        document.getElementById('columnFilter').addEventListener('change', this.filterTable.bind(this));
        
        // Sort by latest
        document.getElementById('sortByLatest').addEventListener('click', this.sortByLatest.bind(this));
        
        // Highlight toggle
        document.getElementById('highlightLatest').addEventListener('click', this.toggleHighlight.bind(this));
        
        // Export functionality
        document.getElementById('exportData').addEventListener('click', this.exportToCSV.bind(this));
        
        // HTML Export functionality
        document.getElementById('exportHTML').addEventListener('click', this.showHTMLExportModal.bind(this));
        document.getElementById('closeModal').addEventListener('click', this.hideHTMLExportModal.bind(this));
        document.getElementById('copyHTML').addEventListener('click', this.copyHTMLToClipboard.bind(this));
        document.getElementById('downloadHTML').addEventListener('click', this.downloadHTML.bind(this));
        
        // Close modal when clicking overlay
        document.getElementById('htmlExportModal').addEventListener('click', (e) => {
            if (e.target.id === 'htmlExportModal') {
                this.hideHTMLExportModal();
            }
        });
    }

    async handleFileUpload(event) {
        const file = event.target.files[0];
        if (!file) return;

        const fileName = file.name.toLowerCase();
        
        if (fileName.endsWith('.csv')) {
            const text = await file.text();
            this.parseCSVData(text);
        } else if (fileName.endsWith('.xlsx') || fileName.endsWith('.xls')) {
            // For Excel files, we'll need the user to save as CSV first
            alert('Please save your Excel file as CSV format and upload again. This ensures proper data parsing.');
            return;
        }
        
        this.renderTable();
        this.updateStats();
    }

    processTextData() {
        const textData = document.getElementById('dataInput').value.trim();
        if (!textData) {
            alert('Please paste your data first.');
            return;
        }

        this.parseCSVData(textData);
        this.renderTable();
        this.updateStats();
    }

    parseCSVData(csvText) {
        const lines = csvText.split('\n').filter(line => line.trim());
        if (lines.length === 0) return;

        // Parse headers
        this.headers = this.parseLine(lines[0]);
        
        // Find column E index (or use field name if provided)
        this.fieldEIndex = Math.min(4, this.headers.length - 1); // Default to column E or last column
        
        // Parse data rows
        this.data = [];
        for (let i = 1; i < lines.length; i++) {
            const row = this.parseLine(lines[i]);
            if (row.length > 0) {
                // Add metadata for tracking
                const rowData = {
                    originalIndex: i - 1,
                    data: row,
                    fieldEValue: row[this.fieldEIndex] || '',
                    timestamp: this.extractTimestamp(row)
                };
                this.data.push(rowData);
            }
        }

        // Sort by timestamp to identify latest entries
        this.data.sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));
    }

    parseLine(line) {
        // Handle both comma and tab separated values
        if (line.includes('\t')) {
            return line.split('\t').map(cell => cell.trim());
        } else {
            // Simple CSV parsing (doesn't handle quoted commas)
            return line.split(',').map(cell => cell.trim());
        }
    }

    extractTimestamp(row) {
        // Try to find a date in the row to use for sorting
        for (let cell of row) {
            const date = new Date(cell);
            if (!isNaN(date.getTime()) && cell.length > 4) {
                return date.getTime();
            }
        }
        return 0;
    }

    renderTable() {
        // Render headers
        const headerRow = document.getElementById('tableHeaders');
        headerRow.innerHTML = '';
        
        this.headers.forEach((header, index) => {
            const th = document.createElement('th');
            th.textContent = header;
            if (index === this.fieldEIndex) {
                th.classList.add('field-e-header');
                th.innerHTML += ' <span class="field-indicator">(Focus Field)</span>';
            }
            headerRow.appendChild(th);
        });

        // Update column filter options
        this.updateColumnFilter();

        // Render data rows
        this.renderTableRows();
    }

    renderTableRows() {
        const tbody = document.getElementById('tableBody');
        tbody.innerHTML = '';

        // Get latest entries in field E
        const latestFieldEEntries = this.getLatestFieldEEntries();

        this.data.forEach((rowData, index) => {
            const tr = document.createElement('tr');
            
            // Check if this row has the latest addition to field E
            const isLatestFieldE = latestFieldEEntries.includes(rowData.fieldEValue) && 
                                   rowData.fieldEValue.trim() !== '';
            
            if (isLatestFieldE && this.highlightLatest) {
                tr.classList.add('latest-field-e');
            }

            rowData.data.forEach((cell, cellIndex) => {
                const td = document.createElement('td');
                td.textContent = cell;
                
                if (cellIndex === this.fieldEIndex) {
                    td.classList.add('field-e-cell');
                    if (isLatestFieldE && this.highlightLatest) {
                        td.classList.add('latest-highlight');
                    }
                }
                
                tr.appendChild(td);
            });

            tbody.appendChild(tr);
        });
    }

    getLatestFieldEEntries() {
        // Get unique field E values sorted by most recent
        const fieldEValues = new Map();
        
        this.data.forEach(rowData => {
            const value = rowData.fieldEValue.trim();
            if (value && (!fieldEValues.has(value) || rowData.timestamp > fieldEValues.get(value).timestamp)) {
                fieldEValues.set(value, rowData);
            }
        });

        // Return the most recent entries (top 5 or all if less)
        const sortedEntries = Array.from(fieldEValues.values())
            .sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0))
            .slice(0, 5);
            
        return sortedEntries.map(entry => entry.fieldEValue);
    }

    updateColumnFilter() {
        const select = document.getElementById('columnFilter');
        select.innerHTML = '<option value="">Filter by Column E</option>';
        
        // Get unique values from field E
        const uniqueValues = [...new Set(this.data.map(row => row.fieldEValue).filter(val => val.trim()))]
            .sort();
        
        uniqueValues.forEach(value => {
            const option = document.createElement('option');
            option.value = value;
            option.textContent = value;
            select.appendChild(option);
        });
    }

    filterTable() {
        const searchTerm = document.getElementById('searchInput').value.toLowerCase();
        const columnFilter = document.getElementById('columnFilter').value;
        
        const rows = document.querySelectorAll('#tableBody tr');
        
        rows.forEach(row => {
            const rowText = row.textContent.toLowerCase();
            const fieldECell = row.querySelector('.field-e-cell');
            const fieldEValue = fieldECell ? fieldECell.textContent : '';
            
            const matchesSearch = !searchTerm || rowText.includes(searchTerm);
            const matchesFilter = !columnFilter || fieldEValue === columnFilter;
            
            row.style.display = (matchesSearch && matchesFilter) ? '' : 'none';
        });
    }

    sortByLatest() {
        // Sort data by timestamp (most recent first)
        this.data.sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));
        this.renderTableRows();
    }

    toggleHighlight() {
        this.highlightLatest = !this.highlightLatest;
        const button = document.getElementById('highlightLatest');
        
        if (this.highlightLatest) {
            button.classList.add('active');
            button.textContent = 'Highlight Latest Field E';
        } else {
            button.classList.remove('active');
            button.textContent = 'Show All Equal';
        }
        
        this.renderTableRows();
    }

    exportToCSV() {
        if (this.data.length === 0) {
            alert('No data to export');
            return;
        }

        let csvContent = this.headers.join(',') + '\n';
        this.data.forEach(rowData => {
            csvContent += rowData.data.map(cell => `"${cell}"`).join(',') + '\n';
        });

        const blob = new Blob([csvContent], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'customer-engagement-data.csv';
        a.click();
        window.URL.revokeObjectURL(url);
    }

    updateStats() {
        document.getElementById('totalCustomers').textContent = this.data.length;
        
        const recentActivityCount = this.data.filter(row => 
            row.fieldEValue.trim() !== '' && 
            row.timestamp && 
            (Date.now() - row.timestamp) < (30 * 24 * 60 * 60 * 1000) // Last 30 days
        ).length;
        
        document.getElementById('recentActivity').textContent = recentActivityCount;
        
        const latestEntry = this.data.length > 0 ? 
            new Date(Math.max(...this.data.map(row => row.timestamp || 0))).toLocaleDateString() : 
            '-';
        document.getElementById('latestEntry').textContent = latestEntry;
    }

    // HTML Export Methods
    showHTMLExportModal() {
        if (this.data.length === 0) {
            alert('No data available to export. Please load some data first.');
            return;
        }

        const htmlContent = this.generateHTMLNotes();
        document.getElementById('htmlOutput').value = htmlContent;
        document.getElementById('htmlExportModal').style.display = 'flex';
    }

    hideHTMLExportModal() {
        document.getElementById('htmlExportModal').style.display = 'none';
    }

    generateHTMLNotes() {
        // Get the latest field E entries (most recent notes)
        const latestEntries = this.getLatestFieldEEntries();
        const latestData = this.data.filter(row => 
            latestEntries.includes(row.fieldEValue) && 
            row.fieldEValue.trim() !== ''
        );

        // Sort by timestamp (most recent first)
        latestData.sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));

        // Generate HTML
        let html = `<div class="customer-engagement-notes">
    <h3>Latest Customer Engagement Notes</h3>
    <p class="export-date">Exported on: ${new Date().toLocaleDateString()}</p>
    
    <div class="notes-container">`;

        if (latestData.length === 0) {
            html += `
        <div class="no-notes">
            <p>No recent notes found in the engagement data.</p>
        </div>`;
        } else {
            latestData.forEach((rowData, index) => {
                const customerName = rowData.data[0] || 'Unknown Customer';
                const contactDate = rowData.data[1] || 'No Date';
                const engagementType = rowData.data[2] || 'General';
                const score = rowData.data[3] || 'N/A';
                const note = rowData.fieldEValue;
                const formattedDate = rowData.timestamp ? 
                    new Date(rowData.timestamp).toLocaleDateString() : contactDate;

                html += `
        <div class="note-item" data-customer="${customerName}">
            <div class="note-header">
                <h4 class="customer-name">${this.escapeHtml(customerName)}</h4>
                <span class="note-date">${this.escapeHtml(formattedDate)}</span>
            </div>
            <div class="note-details">
                <div class="engagement-info">
                    <span class="engagement-type">${this.escapeHtml(engagementType)}</span>
                    ${score !== 'N/A' ? `<span class="engagement-score">Score: ${this.escapeHtml(score)}</span>` : ''}
                </div>
                <div class="note-content">
                    <strong>Latest Activity:</strong> ${this.escapeHtml(note)}
                </div>
            </div>
        </div>`;
            });
        }

        html += `
    </div>
    
    <div class="export-footer">
        <p class="note-count">Total notes: ${latestData.length}</p>
        <p class="source-info">Generated from Customer Engagement Tracker</p>
    </div>
</div>

<style>
.customer-engagement-notes {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
    max-width: 800px;
    margin: 0 auto;
    padding: 20px;
    background: #ffffff;
    border-radius: 8px;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

.customer-engagement-notes h3 {
    color: #1f2937;
    margin-bottom: 10px;
    font-size: 24px;
    font-weight: 600;
}

.export-date {
    color: #6b7280;
    font-size: 14px;
    margin-bottom: 20px;
    font-style: italic;
}

.notes-container {
    margin-bottom: 20px;
}

.note-item {
    background: #f9fafb;
    border: 1px solid #e5e7eb;
    border-radius: 6px;
    padding: 16px;
    margin-bottom: 16px;
    transition: box-shadow 0.2s ease;
}

.note-item:hover {
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.note-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 12px;
    padding-bottom: 8px;
    border-bottom: 1px solid #e5e7eb;
}

.customer-name {
    color: #1f2937;
    font-size: 18px;
    font-weight: 600;
    margin: 0;
}

.note-date {
    color: #6b7280;
    font-size: 14px;
    background: #ffffff;
    padding: 4px 8px;
    border-radius: 4px;
    border: 1px solid #d1d5db;
}

.engagement-info {
    display: flex;
    gap: 12px;
    margin-bottom: 10px;
}

.engagement-type {
    background: #dbeafe;
    color: #1e40af;
    padding: 4px 8px;
    border-radius: 4px;
    font-size: 12px;
    font-weight: 500;
}

.engagement-score {
    background: #dcfce7;
    color: #166534;
    padding: 4px 8px;
    border-radius: 4px;
    font-size: 12px;
    font-weight: 500;
}

.note-content {
    color: #374151;
    line-height: 1.5;
    font-size: 14px;
}

.note-content strong {
    color: #1f2937;
}

.no-notes {
    text-align: center;
    padding: 40px;
    color: #6b7280;
}

.export-footer {
    border-top: 1px solid #e5e7eb;
    padding-top: 16px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 12px;
    color: #6b7280;
}

.note-count {
    font-weight: 500;
    margin: 0;
}

.source-info {
    margin: 0;
    font-style: italic;
}

@media (max-width: 600px) {
    .note-header {
        flex-direction: column;
        align-items: flex-start;
        gap: 8px;
    }
    
    .engagement-info {
        flex-direction: column;
        gap: 6px;
    }
    
    .export-footer {
        flex-direction: column;
        gap: 8px;
        text-align: center;
    }
}
</style>`;

        return html;
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    async copyHTMLToClipboard() {
        const htmlContent = document.getElementById('htmlOutput').value;
        
        try {
            await navigator.clipboard.writeText(htmlContent);
            this.showCopySuccess();
        } catch (err) {
            // Fallback for older browsers
            const textArea = document.createElement('textarea');
            textArea.value = htmlContent;
            document.body.appendChild(textArea);
            textArea.select();
            document.execCommand('copy');
            document.body.removeChild(textArea);
            this.showCopySuccess();
        }
    }

    showCopySuccess() {
        const successMessage = document.createElement('div');
        successMessage.className = 'copy-success';
        successMessage.textContent = '✓ HTML copied to clipboard!';
        document.body.appendChild(successMessage);
        
        setTimeout(() => {
            if (document.body.contains(successMessage)) {
                document.body.removeChild(successMessage);
            }
        }, 3000);
    }

    downloadHTML() {
        const htmlContent = document.getElementById('htmlOutput').value;
        const blob = new Blob([htmlContent], { type: 'text/html' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `customer-engagement-notes-${new Date().toISOString().split('T')[0]}.html`;
        a.click();
        window.URL.revokeObjectURL(url);
    }
}

// Initialize the tracker when the page loads
document.addEventListener('DOMContentLoaded', () => {
    window.tracker = new CustomerEngagementTracker();
    
    // Add sample data for demonstration
    const sampleData = `Customer Name,Contact Date,Engagement Type,Score,Last Activity
John Doe,2024-01-15,Email,8,Called back
Jane Smith,2024-01-20,Meeting,9,Scheduled follow-up
Bob Johnson,2024-01-18,Phone,7,Interested in product
Alice Brown,2024-01-22,Email,10,Ready to purchase
Mike Wilson,2024-01-16,Meeting,6,Needs more info`;
    
    // Uncomment the line below to load sample data automatically
    // document.getElementById('dataInput').value = sampleData;
});

