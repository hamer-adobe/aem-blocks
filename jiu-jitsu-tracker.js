// Default positions
const DEFAULT_POSITIONS = [
    'Open Guard',
    'Spider Guard',
    'Closed Guard',
    'Guard Passing',
    'Half Guard Bottom',
    'Half Guard Top',
    'Mount',
    'Mount Escapes',
    'Back Control',
    'Back Escapes',
    'Side Control Top',
    'Side Control Escapes'
];

// Application state
let positions = [];
let techniques = [];

// Initialize the application
function init() {
    loadData();
    renderPositions();
    renderTechniques();
    attachEventListeners();
}

// Load data from localStorage
function loadData() {
    const savedPositions = localStorage.getItem('jiujitsu-positions');
    const savedTechniques = localStorage.getItem('jiujitsu-techniques');

    if (savedPositions) {
        positions = JSON.parse(savedPositions);
    } else {
        positions = [...DEFAULT_POSITIONS];
        savePositions();
    }

    if (savedTechniques) {
        techniques = JSON.parse(savedTechniques);
    }
}

// Save positions to localStorage
function savePositions() {
    localStorage.setItem('jiujitsu-positions', JSON.stringify(positions));
}

// Save techniques to localStorage
function saveTechniques() {
    localStorage.setItem('jiujitsu-techniques', JSON.stringify(techniques));
}

// Render positions in dropdowns and position list
function renderPositions() {
    const positionSelect = document.getElementById('position');
    const filterPositionSelect = document.getElementById('filter-position');
    const positionsList = document.getElementById('positions-list');

    // Clear existing options (except first option)
    positionSelect.innerHTML = '<option value="">Select Position</option>';
    filterPositionSelect.innerHTML = '<option value="">All Positions</option>';

    // Add positions to dropdowns
    positions.forEach(position => {
        const option1 = document.createElement('option');
        option1.value = position;
        option1.textContent = position;
        positionSelect.appendChild(option1);

        const option2 = document.createElement('option');
        option2.value = position;
        option2.textContent = position;
        filterPositionSelect.appendChild(option2);
    });

    // Render positions list with delete buttons
    positionsList.innerHTML = '';
    positions.forEach((position, index) => {
        const tag = document.createElement('div');
        tag.className = 'position-tag';
        tag.innerHTML = `
            <span>${position}</span>
            <button onclick="deletePosition(${index})" title="Delete position">×</button>
        `;
        positionsList.appendChild(tag);
    });
}

// Add new position
function addPosition() {
    const input = document.getElementById('new-position');
    const newPosition = input.value.trim();

    if (!newPosition) {
        alert('Please enter a position name');
        return;
    }

    if (positions.includes(newPosition)) {
        alert('This position already exists');
        return;
    }

    positions.push(newPosition);
    positions.sort();
    savePositions();
    renderPositions();
    input.value = '';
}

// Delete position
function deletePosition(index) {
    const position = positions[index];
    const usedInTechniques = techniques.some(t => t.position === position);

    if (usedInTechniques) {
        if (!confirm(`This position is used in some techniques. Are you sure you want to delete it?`)) {
            return;
        }
    }

    positions.splice(index, 1);
    savePositions();
    renderPositions();
}

// Add new technique
function addTechnique(event) {
    event.preventDefault();

    const name = document.getElementById('technique-name').value.trim();
    const position = document.getElementById('position').value;
    const submission = document.getElementById('submission').value;
    const youtubeLink = document.getElementById('youtube-link').value.trim();
    const jiuJitsuSource = document.getElementById('jiu-jitsu-source').value.trim();
    const notes = document.getElementById('notes').value.trim();

    if (!name || !position || !submission) {
        alert('Please fill in all required fields');
        return;
    }

    const technique = {
        id: Date.now(),
        name,
        position,
        submission,
        youtubeLink,
        jiuJitsuSource,
        notes,
        createdAt: new Date().toISOString()
    };

    techniques.unshift(technique);
    saveTechniques();
    renderTechniques();

    // Reset form
    document.getElementById('technique-form').reset();
}

// Delete technique
function deleteTechnique(id) {
    if (!confirm('Are you sure you want to delete this technique?')) {
        return;
    }

    techniques = techniques.filter(t => t.id !== id);
    saveTechniques();
    renderTechniques();
}

// Get filtered techniques
function getFilteredTechniques() {
    const positionFilter = document.getElementById('filter-position').value;
    const submissionFilter = document.getElementById('filter-submission').value;

    return techniques.filter(technique => {
        const matchesPosition = !positionFilter || technique.position === positionFilter;
        const matchesSubmission = !submissionFilter || technique.submission === submissionFilter;
        return matchesPosition && matchesSubmission;
    });
}

// Render techniques
function renderTechniques() {
    const techniquesList = document.getElementById('techniques-list');
    const filteredTechniques = getFilteredTechniques();

    if (filteredTechniques.length === 0) {
        techniquesList.innerHTML = '<p class="empty-state">No techniques found. Try adjusting your filters or add a new technique!</p>';
        return;
    }

    techniquesList.innerHTML = filteredTechniques.map(technique => `
        <div class="technique-card">
            <div class="technique-header">
                <div>
                    <h3 class="technique-title">${escapeHtml(technique.name)}</h3>
                    <div class="technique-meta">
                        <span class="badge badge-position">${escapeHtml(technique.position)}</span>
                        <span class="badge ${technique.submission === 'yes' ? 'badge-submission' : 'badge-no-submission'}">
                            ${technique.submission === 'yes' ? 'Submission' : 'Not a Submission'}
                        </span>
                    </div>
                </div>
            </div>
            
            ${technique.jiuJitsuSource ? `
                <div class="technique-source">
                    <strong>Source:</strong> ${escapeHtml(technique.jiuJitsuSource)}
                </div>
            ` : ''}
            
            ${technique.notes ? `
                <div class="technique-notes">
                    ${escapeHtml(technique.notes)}
                </div>
            ` : ''}
            
            ${technique.youtubeLink ? `
                <div class="technique-youtube">
                    <a href="${escapeHtml(technique.youtubeLink)}" target="_blank" rel="noopener noreferrer" class="youtube-link">
                        🎥 Watch on YouTube
                    </a>
                </div>
            ` : ''}
            
            <div class="technique-actions">
                <button onclick="openEditModal(${technique.id})" class="btn btn-secondary">Edit</button>
                <button onclick="deleteTechnique(${technique.id})" class="btn btn-danger">Delete</button>
            </div>
        </div>
    `).join('');
}

// Clear filters
function clearFilters() {
    document.getElementById('filter-position').value = '';
    document.getElementById('filter-submission').value = '';
    renderTechniques();
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Attach event listeners
function attachEventListeners() {
    document.getElementById('technique-form').addEventListener('submit', addTechnique);
    document.getElementById('add-position-btn').addEventListener('click', addPosition);
    document.getElementById('filter-position').addEventListener('change', renderTechniques);
    document.getElementById('filter-submission').addEventListener('change', renderTechniques);
    document.getElementById('clear-filters-btn').addEventListener('click', clearFilters);

    // Export/Import functionality
    document.getElementById('export-btn').addEventListener('click', exportToJSON);
    document.getElementById('import-btn').addEventListener('click', () => {
        document.getElementById('import-file').click();
    });
    document.getElementById('import-file').addEventListener('change', importFromJSON);

    // Allow adding position with Enter key
    document.getElementById('new-position').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addPosition();
        }
    });
}

// Export to JSON file
function exportToJSON() {
    const data = {
        positions: positions,
        techniques: techniques,
        exportDate: new Date().toISOString(),
        version: '1.0'
    };

    const jsonString = JSON.stringify(data, null, 2);
    const blob = new Blob([jsonString], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = `jiujitsu-techniques-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    showNotification('✅ Data exported successfully!', 'success');
}

// Import from JSON file
function importFromJSON(event) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
        try {
            const data = JSON.parse(e.target.result);
            
            // Validate data structure
            if (!data.positions || !data.techniques) {
                throw new Error('Invalid file format');
            }

            // Confirm before importing
            const confirmMsg = `This will replace your current data:\n\n` +
                `Current: ${techniques.length} techniques, ${positions.length} positions\n` +
                `Import: ${data.techniques.length} techniques, ${data.positions.length} positions\n\n` +
                `Continue?`;
            
            if (!confirm(confirmMsg)) {
                event.target.value = ''; // Reset file input
                return;
            }

            // Import data
            positions = data.positions;
            techniques = data.techniques;
            
            // Save to localStorage as backup
            savePositions();
            saveTechniques();
            
            // Re-render everything
            renderPositions();
            renderTechniques();
            
            showNotification('✅ Data imported successfully!', 'success');
            event.target.value = ''; // Reset file input
        } catch (error) {
            alert('Error importing file: ' + error.message);
            event.target.value = ''; // Reset file input
        }
    };
    
    reader.readAsText(file);
}

// Show notification
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#10b981' : '#667eea'};
        color: white;
        padding: 16px 24px;
        border-radius: 12px;
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.3);
        z-index: 10000;
        font-weight: 600;
        animation: slideInRight 0.3s ease-out;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-in';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Auto-save to JSON file (optional - can be triggered manually)
function autoSaveToJSON() {
    const data = {
        positions: positions,
        techniques: techniques,
        lastSaved: new Date().toISOString(),
        version: '1.0'
    };

    const jsonString = JSON.stringify(data, null, 2);
    const blob = new Blob([jsonString], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = 'jiujitsu-techniques-autosave.json';
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
}

// Edit technique functionality
let currentEditingId = null;

// Open edit modal
function openEditModal(id) {
    const technique = techniques.find(t => t.id === id);
    if (!technique) return;

    currentEditingId = id;

    // Populate form fields
    document.getElementById('edit-technique-name').value = technique.name;
    document.getElementById('edit-position').value = technique.position;
    document.getElementById('edit-submission').value = technique.submission;
    document.getElementById('edit-youtube-link').value = technique.youtubeLink || '';
    document.getElementById('edit-jiu-jitsu-source').value = technique.jiuJitsuSource || '';
    document.getElementById('edit-notes').value = technique.notes || '';

    // Populate position dropdown in edit modal
    const editPositionSelect = document.getElementById('edit-position');
    editPositionSelect.innerHTML = '<option value="">Select Position</option>';
    positions.forEach(position => {
        const option = document.createElement('option');
        option.value = position;
        option.textContent = position;
        if (position === technique.position) {
            option.selected = true;
        }
        editPositionSelect.appendChild(option);
    });

    // Show modal
    document.getElementById('edit-modal').style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

// Close edit modal
function closeEditModal() {
    document.getElementById('edit-modal').style.display = 'none';
    document.body.style.overflow = 'auto';
    currentEditingId = null;
    document.getElementById('edit-technique-form').reset();
}

// Save edited technique
function saveEditedTechnique(event) {
    event.preventDefault();

    if (currentEditingId === null) return;

    const name = document.getElementById('edit-technique-name').value.trim();
    const position = document.getElementById('edit-position').value;
    const submission = document.getElementById('edit-submission').value;
    const youtubeLink = document.getElementById('edit-youtube-link').value.trim();
    const jiuJitsuSource = document.getElementById('edit-jiu-jitsu-source').value.trim();
    const notes = document.getElementById('edit-notes').value.trim();

    if (!name || !position || !submission) {
        alert('Please fill in all required fields');
        return;
    }

    // Find and update the technique
    const techniqueIndex = techniques.findIndex(t => t.id === currentEditingId);
    if (techniqueIndex !== -1) {
        techniques[techniqueIndex] = {
            ...techniques[techniqueIndex],
            name,
            position,
            submission,
            youtubeLink,
            jiuJitsuSource,
            notes,
            updatedAt: new Date().toISOString()
        };

        saveTechniques();
        renderTechniques();
        closeEditModal();
    }
}

// Attach edit form event listener
function attachEditFormListener() {
    document.getElementById('edit-technique-form').addEventListener('submit', saveEditedTechnique);
    
    // Close modal when clicking outside
    document.getElementById('edit-modal').addEventListener('click', (e) => {
        if (e.target.id === 'edit-modal') {
            closeEditModal();
        }
    });

    // Close modal with Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && document.getElementById('edit-modal').style.display === 'flex') {
            closeEditModal();
        }
    });
}

// Make functions globally accessible
window.deletePosition = deletePosition;
window.deleteTechnique = deleteTechnique;
window.openEditModal = openEditModal;
window.closeEditModal = closeEditModal;

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        init();
        attachEditFormListener();
    });
} else {
    init();
    attachEditFormListener();
}

