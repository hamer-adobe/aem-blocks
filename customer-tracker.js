// Customer Tracking Application
class CustomerTracker {
    constructor() {
        this.customers = this.loadCustomers();
        this.currentView = 'card';
        this.editingId = null;
        this.initializeApp();
    }

    initializeApp() {
        this.setupEventListeners();
        this.renderCustomers();
    }

    setupEventListeners() {
        // Modal controls
        document.getElementById('addCustomerBtn').addEventListener('click', () => this.openModal());
        document.getElementById('closeModalBtn').addEventListener('click', () => this.closeModal());
        document.getElementById('cancelBtn').addEventListener('click', () => this.closeModal());
        
        // Form submission
        document.getElementById('customerForm').addEventListener('submit', (e) => this.handleSubmit(e));
        
        // Search
        document.getElementById('searchInput').addEventListener('input', (e) => this.handleSearch(e.target.value));
        
        // Filters
        document.getElementById('statusFilter').addEventListener('change', () => this.renderCustomers());
        document.getElementById('deploymentFilter').addEventListener('change', () => this.renderCustomers());
        document.getElementById('geoFilter').addEventListener('change', () => this.renderCustomers());
        document.getElementById('showExcludedFilter').addEventListener('change', () => this.renderCustomers());
        
        // View toggle
        document.getElementById('cardViewBtn').addEventListener('click', () => this.switchView('card'));
        document.getElementById('tableViewBtn').addEventListener('click', () => this.switchView('table'));
        
        // Dynamic lists
        document.getElementById('addContactBtn').addEventListener('click', () => this.addContact());
        document.getElementById('addDomainBtn').addEventListener('click', () => this.addDomain());
        
        // Exclusion toggle in form
        document.getElementById('excluded').addEventListener('change', (e) => this.toggleExclusionDetails(e.target.checked));
        
        // Close modal on outside click
        document.getElementById('customerFormModal').addEventListener('click', (e) => {
            if (e.target.id === 'customerFormModal') {
                this.closeModal();
            }
        });
    }

    toggleExclusionDetails(show) {
        const detailsSection = document.getElementById('exclusionDetails');
        detailsSection.style.display = show ? 'block' : 'none';
        if (!show) {
            document.getElementById('exclusionReason').value = '';
        }
    }

    loadCustomers() {
        const stored = localStorage.getItem('customerTracker');
        if (stored) {
            return JSON.parse(stored);
        }
        
        // Return sample data for demonstration
        return [
            {
                id: this.generateId(),
                companyName: 'Acme Corporation',
                industry: 'Technology',
                deploymentType: 'AMS',
                status: 'Production',
                geo: 'NA',
                ese: 'John Smith',
                contractStartDate: '2024-01-15',
                contractEndDate: '2025-01-15',
                contractAmount: '250000',
                accountManager: 'Sarah Johnson',
                asoTier: 'Ultimate',
                domains: [
                    { url: 'https://www.acme.com', spacecatSiteId: 'abc123' }
                ],
                contacts: [
                    { firstName: 'Jane', lastName: 'Doe', email: 'jane@acme.com', phone: '555-0100', role: 'CTO' }
                ]
            },
            {
                id: this.generateId(),
                companyName: 'TechStart Inc',
                industry: 'E-commerce',
                deploymentType: 'EDS',
                status: 'Pre-production',
                geo: 'EMEA',
                ese: 'Mike Wilson',
                contractStartDate: '2024-06-01',
                contractEndDate: '2025-06-01',
                contractAmount: '150000',
                accountManager: 'Robert Brown',
                asoTier: 'Premium',
                domains: [
                    { url: 'https://www.techstart.io', spacecatSiteId: 'def456' }
                ],
                contacts: [
                    { firstName: 'Alex', lastName: 'Turner', email: 'alex@techstart.io', phone: '555-0200', role: 'CEO' }
                ]
            },
            {
                id: this.generateId(),
                companyName: 'Global Retail Co',
                industry: 'Retail',
                deploymentType: 'CS',
                status: 'Free-Trial',
                geo: 'APAC',
                ese: 'Lisa Chen',
                contractStartDate: '2024-10-01',
                contractEndDate: '2024-11-01',
                contractAmount: '0',
                accountManager: 'David Lee',
                asoTier: 'Premium',
                domains: [
                    { url: 'https://www.globalretail.com', spacecatSiteId: 'ghi789' }
                ],
                contacts: [
                    { firstName: 'Emma', lastName: 'Wang', email: 'emma@globalretail.com', phone: '555-0300', role: 'VP Technology' }
                ]
            }
        ];
    }

    saveCustomers() {
        localStorage.setItem('customerTracker', JSON.stringify(this.customers));
    }

    generateId() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2);
    }

    openModal(customer = null) {
        const modal = document.getElementById('customerFormModal');
        const form = document.getElementById('customerForm');
        const title = document.getElementById('formTitle');
        
        form.reset();
        document.getElementById('domainsList').innerHTML = '';
        document.getElementById('customerContacts').innerHTML = '';
        document.getElementById('exclusionDetails').style.display = 'none';
        document.getElementById('exclusionHistorySection').style.display = 'none';
        document.getElementById('exclusionHistoryList').innerHTML = '';
        
        if (customer) {
            this.editingId = customer.id;
            title.textContent = 'Edit Customer';
            this.populateForm(customer);
        } else {
            this.editingId = null;
            title.textContent = 'Add New Customer';
        }
        
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    }

    closeModal() {
        document.getElementById('customerFormModal').style.display = 'none';
        document.body.style.overflow = 'auto';
        this.editingId = null;
    }

    populateForm(customer) {
        // Populate basic fields
        const fields = [
            'companyName', 'notes', 'industry', 'geo', 'deploymentType', 'status',
            'ese', 'coverEse', 'asoTier', 'contractStartDate', 'contractEndDate',
            'goLiveDate', 'contractAmount', 'drNumber', 'accountManager',
            'technicalAccountManager', 'asoLink', 'gitUrl', 'authorUrl',
            'optelDashboardLink', 'slackTeamsChannel', 'backofficeLinks',
            'imsorgId', 'spacecatOrgId', 'cloudManagerProgramId', 'cloudManagerEnvId',
            'headless', 'headlessDescription', 'preflight', 'preflightDetails',
            'optelEnabled', 'autoOptimizeEnabled', 'imsEnabled'
        ];
        
        fields.forEach(field => {
            const element = document.getElementById(field);
            if (element && customer[field]) {
                element.value = customer[field];
            }
        });
        
        // Populate exclusion settings
        const excludedCheckbox = document.getElementById('excluded');
        excludedCheckbox.checked = customer.excluded || false;
        this.toggleExclusionDetails(customer.excluded || false);
        
        if (customer.exclusionReason) {
            document.getElementById('exclusionReason').value = customer.exclusionReason;
        }
        
        // Populate exclusion history
        this.renderExclusionHistory(customer.exclusionHistory || []);
        
        // Populate domains
        if (customer.domains && customer.domains.length > 0) {
            customer.domains.forEach(domain => {
                this.addDomain(domain);
            });
        }
        
        // Populate contacts
        if (customer.contacts && customer.contacts.length > 0) {
            customer.contacts.forEach(contact => {
                this.addContact(contact);
            });
        }
    }

    renderExclusionHistory(history) {
        const historySection = document.getElementById('exclusionHistorySection');
        const historyList = document.getElementById('exclusionHistoryList');
        
        if (!history || history.length === 0) {
            historySection.style.display = 'none';
            historyList.innerHTML = '';
            return;
        }
        
        historySection.style.display = 'block';
        historyList.innerHTML = history.map((entry, index) => `
            <div class="exclusion-history-item ${entry.action}">
                <div class="exclusion-history-header">
                    <span class="exclusion-history-action ${entry.action}">
                        ${entry.action === 'excluded' ? '🚫 Excluded' : '✅ Restored'}
                    </span>
                    <span class="exclusion-history-date">${this.formatDate(entry.date)}</span>
                </div>
                ${entry.reason ? `<div class="exclusion-history-reason">${entry.reason}</div>` : ''}
            </div>
        `).join('');
    }

    formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', { 
            year: 'numeric', 
            month: 'short', 
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    }

    addDomain(data = null) {
        const domainsList = document.getElementById('domainsList');
        const index = domainsList.children.length;
        
        const domainItem = document.createElement('div');
        domainItem.className = 'domain-item';
        domainItem.innerHTML = `
            <div class="domain-item-header">
                <span class="item-number">Domain ${index + 1}</span>
                <button type="button" class="remove-item-btn" onclick="this.closest('.domain-item').remove()">Remove</button>
            </div>
            <div class="form-grid">
                <div class="form-group">
                    <label>URL</label>
                    <input type="url" name="domainUrl[]" value="${data?.url || ''}" placeholder="https://example.com">
                </div>
                <div class="form-group">
                    <label>Spacecat Site ID</label>
                    <input type="text" name="domainSpacecatId[]" value="${data?.spacecatSiteId || ''}" placeholder="Site ID">
                </div>
            </div>
        `;
        
        domainsList.appendChild(domainItem);
    }

    addContact(data = null) {
        const contactsList = document.getElementById('customerContacts');
        const index = contactsList.children.length;
        
        const contactItem = document.createElement('div');
        contactItem.className = 'contact-item';
        contactItem.innerHTML = `
            <div class="contact-item-header">
                <span class="item-number">Contact ${index + 1}</span>
                <button type="button" class="remove-item-btn" onclick="this.closest('.contact-item').remove()">Remove</button>
            </div>
            <div class="form-grid">
                <div class="form-group">
                    <label>First Name</label>
                    <input type="text" name="contactFirstName[]" value="${data?.firstName || ''}">
                </div>
                <div class="form-group">
                    <label>Last Name</label>
                    <input type="text" name="contactLastName[]" value="${data?.lastName || ''}">
                </div>
                <div class="form-group">
                    <label>Email</label>
                    <input type="email" name="contactEmail[]" value="${data?.email || ''}">
                </div>
                <div class="form-group">
                    <label>Phone</label>
                    <input type="tel" name="contactPhone[]" value="${data?.phone || ''}">
                </div>
                <div class="form-group full-width">
                    <label>Role</label>
                    <input type="text" name="contactRole[]" value="${data?.role || ''}" placeholder="e.g., CTO, Project Manager">
                </div>
            </div>
        `;
        
        contactsList.appendChild(contactItem);
    }

    handleSubmit(e) {
        e.preventDefault();
        
        const formData = new FormData(e.target);
        const isExcluded = document.getElementById('excluded').checked;
        const exclusionReason = formData.get('exclusionReason') || '';
        
        // Validate exclusion reason if excluding
        if (isExcluded && !exclusionReason.trim()) {
            alert('Please provide a reason for excluding this customer.');
            document.getElementById('exclusionReason').focus();
            return;
        }
        
        // Get existing customer data for history tracking
        let existingCustomer = null;
        if (this.editingId) {
            existingCustomer = this.customers.find(c => c.id === this.editingId);
        }
        
        const customer = {
            id: this.editingId || this.generateId()
        };
        
        // Get simple fields
        const simpleFields = [
            'companyName', 'notes', 'industry', 'geo', 'deploymentType', 'status',
            'ese', 'coverEse', 'asoTier', 'contractStartDate', 'contractEndDate',
            'goLiveDate', 'contractAmount', 'drNumber', 'accountManager',
            'technicalAccountManager', 'asoLink', 'gitUrl', 'authorUrl',
            'optelDashboardLink', 'slackTeamsChannel', 'backofficeLinks',
            'imsorgId', 'spacecatOrgId', 'cloudManagerProgramId', 'cloudManagerEnvId',
            'headless', 'headlessDescription', 'preflight', 'preflightDetails',
            'optelEnabled', 'autoOptimizeEnabled', 'imsEnabled'
        ];
        
        simpleFields.forEach(field => {
            customer[field] = formData.get(field) || '';
        });
        
        // Handle exclusion with history tracking
        customer.excluded = isExcluded;
        customer.exclusionReason = isExcluded ? exclusionReason : '';
        customer.exclusionHistory = existingCustomer?.exclusionHistory || [];
        
        // Track exclusion status changes
        const wasExcluded = existingCustomer?.excluded || false;
        if (isExcluded !== wasExcluded) {
            customer.exclusionHistory.push({
                action: isExcluded ? 'excluded' : 'restored',
                reason: isExcluded ? exclusionReason : (existingCustomer?.exclusionReason || ''),
                date: new Date().toISOString()
            });
        } else if (isExcluded && exclusionReason !== existingCustomer?.exclusionReason) {
            // Reason changed while still excluded - update last entry or add new
            customer.exclusionHistory.push({
                action: 'excluded',
                reason: exclusionReason,
                date: new Date().toISOString()
            });
        }
        
        // Get domains
        const domainUrls = formData.getAll('domainUrl[]');
        const domainIds = formData.getAll('domainSpacecatId[]');
        customer.domains = domainUrls.map((url, i) => ({
            url: url || '',
            spacecatSiteId: domainIds[i] || ''
        })).filter(d => d.url);
        
        // Get contacts
        const firstNames = formData.getAll('contactFirstName[]');
        const lastNames = formData.getAll('contactLastName[]');
        const emails = formData.getAll('contactEmail[]');
        const phones = formData.getAll('contactPhone[]');
        const roles = formData.getAll('contactRole[]');
        
        customer.contacts = firstNames.map((firstName, i) => ({
            firstName: firstName || '',
            lastName: lastNames[i] || '',
            email: emails[i] || '',
            phone: phones[i] || '',
            role: roles[i] || ''
        })).filter(c => c.firstName || c.lastName || c.email);
        
        // Save customer
        if (this.editingId) {
            const index = this.customers.findIndex(c => c.id === this.editingId);
            this.customers[index] = customer;
        } else {
            this.customers.push(customer);
        }
        
        this.saveCustomers();
        this.renderCustomers();
        this.closeModal();
    }

    deleteCustomer(id) {
        if (confirm('Are you sure you want to delete this customer?')) {
            this.customers = this.customers.filter(c => c.id !== id);
            this.saveCustomers();
            this.renderCustomers();
        }
    }

    getFilteredCustomers() {
        let filtered = [...this.customers];
        
        const searchTerm = document.getElementById('searchInput').value.toLowerCase();
        const statusFilter = document.getElementById('statusFilter').value;
        const deploymentFilter = document.getElementById('deploymentFilter').value;
        const geoFilter = document.getElementById('geoFilter').value;
        const showExcluded = document.getElementById('showExcludedFilter').checked;
        
        // Filter by exclusion status first
        if (!showExcluded) {
            filtered = filtered.filter(c => !c.excluded);
        }
        
        if (searchTerm) {
            filtered = filtered.filter(c => 
                c.companyName.toLowerCase().includes(searchTerm) ||
                (c.industry && c.industry.toLowerCase().includes(searchTerm)) ||
                (c.accountManager && c.accountManager.toLowerCase().includes(searchTerm)) ||
                (c.exclusionReason && c.exclusionReason.toLowerCase().includes(searchTerm))
            );
        }
        
        if (statusFilter) {
            filtered = filtered.filter(c => c.status === statusFilter);
        }
        
        if (deploymentFilter) {
            filtered = filtered.filter(c => c.deploymentType === deploymentFilter);
        }
        
        if (geoFilter) {
            filtered = filtered.filter(c => c.geo === geoFilter);
        }
        
        return filtered;
    }

    switchView(view) {
        this.currentView = view;
        
        document.querySelectorAll('.view-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.view === view);
        });
        
        document.getElementById('customerCardsView').style.display = view === 'card' ? 'grid' : 'none';
        document.getElementById('customerTableView').style.display = view === 'table' ? 'block' : 'none';
        
        this.renderCustomers();
    }

    handleSearch(term) {
        this.renderCustomers();
    }

    renderCustomers() {
        const customers = this.getFilteredCustomers();
        
        if (this.currentView === 'card') {
            this.renderCards(customers);
        } else {
            this.renderTable(customers);
        }
    }

    renderCards(customers) {
        const container = document.getElementById('customerCardsView');
        
        if (customers.length === 0) {
            container.innerHTML = `
                <div class="empty-state" style="grid-column: 1/-1;">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                    </svg>
                    <h3>No customers found</h3>
                    <p>Start by adding a new customer or adjust your filters</p>
                </div>
            `;
            return;
        }
        
        container.innerHTML = customers.map(customer => `
            <div class="customer-card ${customer.excluded ? 'excluded' : ''}">
                <div class="card-header">
                    <div>
                        <div class="card-title">
                            ${customer.companyName}
                            ${customer.excluded ? '<span class="excluded-badge">Excluded</span>' : ''}
                        </div>
                        <div class="card-subtitle">${customer.industry || 'No industry specified'}</div>
                    </div>
                    <div class="card-actions">
                        <button onclick="app.openModal(app.customers.find(c => c.id === '${customer.id}'))" title="Edit">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                            </svg>
                        </button>
                        <button onclick="app.deleteCustomer('${customer.id}')" title="Delete">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                        </button>
                    </div>
                </div>
                ${customer.excluded ? `
                <div class="exclusion-reason-preview">
                    <span class="exclusion-reason-label">Exclusion Reason:</span>
                    <span class="exclusion-reason-text">${customer.exclusionReason || 'No reason provided'}</span>
                </div>
                ` : ''}
                <div class="card-content">
                    <div class="card-row">
                        <span class="card-label">Status</span>
                        <span class="status-badge status-${customer.status.toLowerCase().replace(' ', '-')}">${customer.status}</span>
                    </div>
                    <div class="card-row">
                        <span class="card-label">Deployment</span>
                        <span class="card-value">${customer.deploymentType || 'N/A'}</span>
                    </div>
                    <div class="card-row">
                        <span class="card-label">GEO</span>
                        <span class="card-value">${customer.geo || 'N/A'}</span>
                    </div>
                    <div class="card-row">
                        <span class="card-label">Account Manager</span>
                        <span class="card-value">${customer.accountManager || 'N/A'}</span>
                    </div>
                    <div class="card-row">
                        <span class="card-label">Contract Amount</span>
                        <span class="card-value">${customer.contractAmount ? '$' + Number(customer.contractAmount).toLocaleString() : 'N/A'}</span>
                    </div>
                    <div class="card-row">
                        <span class="card-label">ASO Tier</span>
                        <span class="card-value">${customer.asoTier || 'N/A'}</span>
                    </div>
                </div>
            </div>
        `).join('');
    }

    renderTable(customers) {
        const container = document.getElementById('customerTableView');
        
        if (customers.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                    </svg>
                    <h3>No customers found</h3>
                    <p>Start by adding a new customer or adjust your filters</p>
                </div>
            `;
            return;
        }
        
        container.innerHTML = `
            <table class="customer-table">
                <thead>
                    <tr>
                        <th>Company</th>
                        <th>Industry</th>
                        <th>Status</th>
                        <th>Excluded</th>
                        <th>Deployment</th>
                        <th>GEO</th>
                        <th>Account Manager</th>
                        <th>Contract $</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    ${customers.map(customer => `
                        <tr class="${customer.excluded ? 'excluded-row' : ''}">
                            <td><strong>${customer.companyName}</strong></td>
                            <td>${customer.industry || 'N/A'}</td>
                            <td><span class="status-badge status-${customer.status.toLowerCase().replace(' ', '-')}">${customer.status}</span></td>
                            <td>
                                ${customer.excluded 
                                    ? `<span class="excluded-badge" title="${customer.exclusionReason || 'No reason'}">Excluded</span>` 
                                    : '<span class="included-badge">Active</span>'}
                            </td>
                            <td>${customer.deploymentType || 'N/A'}</td>
                            <td>${customer.geo || 'N/A'}</td>
                            <td>${customer.accountManager || 'N/A'}</td>
                            <td>${customer.contractAmount ? '$' + Number(customer.contractAmount).toLocaleString() : 'N/A'}</td>
                            <td>
                                <div style="display: flex; gap: 8px;">
                                    <button onclick="app.openModal(app.customers.find(c => c.id === '${customer.id}'))" class="btn btn-small btn-secondary" title="Edit">Edit</button>
                                    <button onclick="app.deleteCustomer('${customer.id}')" class="btn btn-small btn-danger" title="Delete">Delete</button>
                                </div>
                            </td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        `;
    }
}

// Initialize app
const app = new CustomerTracker();






