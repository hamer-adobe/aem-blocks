/**
 * LTS Upgrade Tracker
 * Tracks CSE -> Customer -> Environment upgrade status
 */

class LTSUpgradeTracker {
    constructor() {
        this.storageKey = 'lts-upgrade-tracker';
        this.data = this.loadData();
        this.currentFilter = 'all';
        this.currentView = 'expanded';
        this.init();
    }

    // Initial data structure based on the docx file
    getDefaultData() {
        return {
            cses: [
                {
                    id: 'adi-kumar',
                    name: 'Adi Kumar',
                    customers: [
                        {
                            id: 'aafes',
                            name: 'AAFES',
                            environments: [
                                { id: 'aafes-dev', name: 'Dev', status: 'not-started' },
                                { id: 'aafes-stage', name: 'Stage', status: 'not-started' },
                                { id: 'aafes-prod', name: 'Prod', status: 'not-started' }
                            ]
                        },
                        {
                            id: 'bbh',
                            name: 'BBH',
                            environments: [
                                { id: 'bbh-dev', name: 'Dev', status: 'not-started' },
                                { id: 'bbh-qa', name: 'QA', status: 'not-started' },
                                { id: 'bbh-stage', name: 'Stage', status: 'not-started' },
                                { id: 'bbh-prod', name: 'Prod', status: 'not-started' }
                            ]
                        },
                        {
                            id: 'uhg-forms',
                            name: 'UHG Forms',
                            environments: [
                                { id: 'uhg-dev', name: 'Dev', status: 'not-started' },
                                { id: 'uhg-qa', name: 'QA', status: 'not-started' },
                                { id: 'uhg-stage', name: 'Stage', status: 'not-started' },
                                { id: 'uhg-prod', name: 'Prod', status: 'not-started' }
                            ]
                        },
                        {
                            id: 'vail',
                            name: 'Vail',
                            environments: [
                                { id: 'vail-stage', name: 'Stage', status: 'not-started' },
                                { id: 'vail-prod', name: 'Prod', status: 'not-started' }
                            ]
                        },
                        {
                            id: 'fox-rent-a-car',
                            name: 'Fox Rent-a-Car',
                            environments: [
                                { id: 'fox-qa', name: 'QA', status: 'not-started' },
                                { id: 'fox-stage', name: 'Stage', status: 'not-started' },
                                { id: 'fox-prod', name: 'Prod', status: 'not-started' }
                            ]
                        }
                    ]
                },
                {
                    id: 'aidan-bauer',
                    name: 'Aidan Bauer',
                    customers: [
                        {
                            id: 'irvine',
                            name: 'Irvine',
                            environments: [
                                { id: 'irvine-dev', name: 'Dev', status: 'not-started' },
                                { id: 'irvine-stage', name: 'Stage', status: 'not-started' },
                                { id: 'irvine-prod', name: 'Prod', status: 'not-started' }
                            ]
                        },
                        {
                            id: 'pwc',
                            name: 'PWC',
                            environments: [
                                { id: 'pwc-stage', name: 'Stage', status: 'not-started' },
                                { id: 'pwc-prod', name: 'Prod', status: 'not-started' }
                            ]
                        },
                        {
                            id: 'rockwell',
                            name: 'Rockwell',
                            environments: [
                                { id: 'rockwell-dev1', name: 'Dev1', status: 'not-started' },
                                { id: 'rockwell-dev2', name: 'Dev2', status: 'not-started' },
                                { id: 'rockwell-dev3', name: 'Dev3', status: 'not-started' },
                                { id: 'rockwell-int', name: 'Int', status: 'not-started' },
                                { id: 'rockwell-stage', name: 'Stage', status: 'not-started' },
                                { id: 'rockwell-prod', name: 'Prod', status: 'not-started' }
                            ]
                        }
                    ]
                },
                {
                    id: 'bryan-peters',
                    name: 'Bryan Peters',
                    customers: [
                        {
                            id: 'constellation',
                            name: 'Constellation',
                            environments: [
                                { id: 'constellation-dev', name: 'Dev', status: 'not-started' },
                                { id: 'constellation-qa', name: 'QA', status: 'not-started' },
                                { id: 'constellation-stage', name: 'Stage', status: 'not-started' },
                                { id: 'constellation-prod', name: 'Prod', status: 'not-started' }
                            ]
                        },
                        {
                            id: 'emblem-health',
                            name: 'Emblem Health',
                            environments: [
                                { id: 'emblem-dev', name: 'Dev', status: 'not-started' },
                                { id: 'emblem-stage', name: 'Stage', status: 'not-started' },
                                { id: 'emblem-prod', name: 'Prod', status: 'not-started' }
                            ]
                        },
                        {
                            id: 'herbalife',
                            name: 'Herbalife',
                            environments: [
                                { id: 'herbalife-dev', name: 'Dev', status: 'not-started' },
                                { id: 'herbalife-stage', name: 'Stage', status: 'not-started' },
                                { id: 'herbalife-prod', name: 'Prod', status: 'not-started' }
                            ]
                        },
                        {
                            id: 'northern-trust',
                            name: 'Northern Trust',
                            environments: [
                                { id: 'northern-dev1', name: 'Dev1', status: 'not-started' },
                                { id: 'northern-dev2', name: 'Dev2', status: 'not-started' },
                                { id: 'northern-dev3', name: 'Dev3', status: 'not-started' },
                                { id: 'northern-stage', name: 'Stage', status: 'not-started' },
                                { id: 'northern-prod', name: 'Prod', status: 'not-started' }
                            ]
                        },
                        {
                            id: 'solidigm',
                            name: 'Solidigm',
                            environments: [
                                { id: 'solidigm-dev', name: 'Dev', status: 'not-started' },
                                { id: 'solidigm-stage', name: 'Stage', status: 'not-started' },
                                { id: 'solidigm-prod', name: 'Prod', status: 'not-started' }
                            ]
                        }
                    ]
                },
                {
                    id: 'jaideep-brar',
                    name: 'Jaideep Brar',
                    customers: [
                        {
                            id: 'chase',
                            name: 'Chase',
                            environments: [
                                { id: 'chase-dev1', name: 'Dev1', status: 'not-started' },
                                { id: 'chase-dev2', name: 'Dev2', status: 'not-started' },
                                { id: 'chase-qa1', name: 'QA1', status: 'not-started' },
                                { id: 'chase-qa2', name: 'QA2', status: 'not-started' },
                                { id: 'chase-qa3', name: 'QA3', status: 'not-started' },
                                { id: 'chase-qa4', name: 'QA4', status: 'not-started' },
                                { id: 'chase-ist1', name: 'IST1', status: 'not-started' },
                                { id: 'chase-ist2', name: 'IST2', status: 'not-started' },
                                { id: 'chase-prf1', name: 'PRF1', status: 'not-started' },
                                { id: 'chase-stage', name: 'Stage', status: 'not-started' },
                                { id: 'chase-prod', name: 'Prod', status: 'not-started' }
                            ]
                        },
                        {
                            id: 'govt-canada',
                            name: 'Govt Canada',
                            environments: [
                                { id: 'canada-dev', name: 'Dev', status: 'not-started' },
                                { id: 'canada-qa', name: 'QA', status: 'not-started' },
                                { id: 'canada-migrate', name: 'Migrate', status: 'not-started' },
                                { id: 'canada-stage', name: 'Stage', status: 'not-started' },
                                { id: 'canada-prod', name: 'Prod', status: 'not-started' }
                            ]
                        }
                    ]
                },
                {
                    id: 'troy-losee',
                    name: 'Troy Losee',
                    customers: [
                        {
                            id: 'lundbeck',
                            name: 'Lundbeck',
                            environments: [
                                { id: 'lundbeck-dev', name: 'Dev', status: 'not-started' },
                                { id: 'lundbeck-stage', name: 'Stage', status: 'not-started' },
                                { id: 'lundbeck-prod', name: 'Prod', status: 'not-started' }
                            ]
                        },
                        {
                            id: 'sony-emea',
                            name: 'Sony EMEA',
                            environments: [
                                { id: 'sony-emea-stage1', name: 'Stage1', status: 'not-started' },
                                { id: 'sony-emea-stage2', name: 'Stage2', status: 'not-started' },
                                { id: 'sony-emea-stage3', name: 'Stage3', status: 'not-started' },
                                { id: 'sony-emea-prod', name: 'Prod', status: 'not-started' }
                            ]
                        },
                        {
                            id: 'sony-us',
                            name: 'Sony US',
                            environments: [
                                { id: 'sony-us-dev', name: 'Dev', status: 'not-started' },
                                { id: 'sony-us-stageb', name: 'Stageb', status: 'not-started' },
                                { id: 'sony-us-stagec', name: 'Stagec', status: 'not-started' },
                                { id: 'sony-us-prod', name: 'Prod', status: 'not-started' }
                            ]
                        },
                        {
                            id: 'rli',
                            name: 'RLI',
                            environments: [
                                { id: 'rli-stage', name: 'Stage', status: 'not-started' },
                                { id: 'rli-prod', name: 'Prod', status: 'not-started' }
                            ]
                        },
                        {
                            id: 'port-authority',
                            name: 'Port Authority',
                            environments: [
                                { id: 'port-dev', name: 'Dev', status: 'not-started' },
                                { id: 'port-stage', name: 'Stage', status: 'not-started' },
                                { id: 'port-prod', name: 'Prod', status: 'not-started' }
                            ]
                        }
                    ]
                }
            ]
        };
    }

    loadData() {
        const stored = localStorage.getItem(this.storageKey);
        if (stored) {
            try {
                return JSON.parse(stored);
            } catch (e) {
                console.error('Failed to parse stored data:', e);
            }
        }
        return this.getDefaultData();
    }

    saveData() {
        localStorage.setItem(this.storageKey, JSON.stringify(this.data));
    }

    init() {
        this.bindEvents();
        this.render();
        this.updateOverallProgress();
    }

    bindEvents() {
        // Search
        document.getElementById('searchInput').addEventListener('input', (e) => {
            this.handleSearch(e.target.value);
        });

        // Filter pills
        document.querySelectorAll('.filter-pill').forEach(pill => {
            pill.addEventListener('click', () => {
                document.querySelectorAll('.filter-pill').forEach(p => p.classList.remove('active'));
                pill.classList.add('active');
                this.currentFilter = pill.dataset.filter;
                this.render();
            });
        });

        // View toggle
        document.querySelectorAll('.view-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.view-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                this.currentView = btn.dataset.view;
                this.applyViewMode();
            });
        });

        // Export button
        document.getElementById('exportBtn').addEventListener('click', () => {
            this.exportData();
        });

        // Reset button
        document.getElementById('resetBtn').addEventListener('click', () => {
            if (confirm('Are you sure you want to reset all progress? This cannot be undone.')) {
                this.data = this.getDefaultData();
                this.saveData();
                this.render();
                this.updateOverallProgress();
            }
        });
    }

    handleSearch(term) {
        const searchTerm = term.toLowerCase().trim();
        const mainContent = document.getElementById('mainContent');
        
        if (!searchTerm) {
            mainContent.querySelectorAll('.cse-card, .customer-card, .environment-chip').forEach(el => {
                el.style.display = '';
            });
            return;
        }

        this.data.cses.forEach(cse => {
            const cseCard = mainContent.querySelector(`[data-cse-id="${cse.id}"]`);
            if (!cseCard) return;

            let cseMatch = cse.name.toLowerCase().includes(searchTerm);
            let hasVisibleCustomer = false;

            cse.customers.forEach(customer => {
                const customerCard = cseCard.querySelector(`[data-customer-id="${customer.id}"]`);
                if (!customerCard) return;

                let customerMatch = customer.name.toLowerCase().includes(searchTerm);
                let hasVisibleEnv = false;

                customer.environments.forEach(env => {
                    const envChip = customerCard.querySelector(`[data-env-id="${env.id}"]`);
                    if (!envChip) return;

                    const envMatch = env.name.toLowerCase().includes(searchTerm);
                    if (envMatch || customerMatch || cseMatch) {
                        envChip.style.display = '';
                        hasVisibleEnv = true;
                    } else {
                        envChip.style.display = 'none';
                    }
                });

                if (customerMatch || cseMatch || hasVisibleEnv) {
                    customerCard.style.display = '';
                    hasVisibleCustomer = true;
                    if (!customerCard.classList.contains('expanded')) {
                        customerCard.classList.add('expanded');
                    }
                } else {
                    customerCard.style.display = 'none';
                }
            });

            if (cseMatch || hasVisibleCustomer) {
                cseCard.style.display = '';
                if (!cseCard.classList.contains('expanded')) {
                    cseCard.classList.add('expanded');
                }
            } else {
                cseCard.style.display = 'none';
            }
        });
    }

    cycleStatus(envId) {
        const statusOrder = ['not-started', 'in-progress', 'complete'];
        
        for (const cse of this.data.cses) {
            for (const customer of cse.customers) {
                for (const env of customer.environments) {
                    if (env.id === envId) {
                        const currentIndex = statusOrder.indexOf(env.status);
                        const nextIndex = (currentIndex + 1) % statusOrder.length;
                        env.status = statusOrder[nextIndex];
                        this.saveData();
                        this.render();
                        this.updateOverallProgress();
                        return;
                    }
                }
            }
        }
    }

    getCustomerStatus(customer) {
        const envStatuses = customer.environments.map(e => e.status);
        
        if (envStatuses.every(s => s === 'complete')) {
            return 'complete';
        }
        if (envStatuses.some(s => s === 'in-progress' || s === 'complete')) {
            return 'in-progress';
        }
        return 'not-started';
    }

    getCseProgress(cse) {
        let totalEnvs = 0;
        let completeEnvs = 0;
        
        cse.customers.forEach(customer => {
            customer.environments.forEach(env => {
                totalEnvs++;
                if (env.status === 'complete') {
                    completeEnvs++;
                }
            });
        });

        return {
            total: totalEnvs,
            complete: completeEnvs,
            percent: totalEnvs > 0 ? Math.round((completeEnvs / totalEnvs) * 100) : 0
        };
    }

    getOverallProgress() {
        let totalEnvs = 0;
        let completeEnvs = 0;
        
        this.data.cses.forEach(cse => {
            cse.customers.forEach(customer => {
                customer.environments.forEach(env => {
                    totalEnvs++;
                    if (env.status === 'complete') {
                        completeEnvs++;
                    }
                });
            });
        });

        return {
            total: totalEnvs,
            complete: completeEnvs,
            percent: totalEnvs > 0 ? Math.round((completeEnvs / totalEnvs) * 100) : 0
        };
    }

    updateOverallProgress() {
        const progress = this.getOverallProgress();
        
        document.getElementById('progressPercent').textContent = `${progress.percent}%`;
        document.getElementById('envStats').textContent = `${progress.complete}/${progress.total} environments`;
        document.getElementById('progressRingFill').setAttribute('stroke-dasharray', `${progress.percent}, 100`);
    }

    shouldShowCse(cse) {
        if (this.currentFilter === 'all') return true;
        
        return cse.customers.some(customer => 
            customer.environments.some(env => env.status === this.currentFilter)
        );
    }

    shouldShowCustomer(customer) {
        if (this.currentFilter === 'all') return true;
        
        return customer.environments.some(env => env.status === this.currentFilter);
    }

    shouldShowEnv(env) {
        if (this.currentFilter === 'all') return true;
        return env.status === this.currentFilter;
    }

    applyViewMode() {
        const mainContent = document.getElementById('mainContent');
        
        if (this.currentView === 'collapsed') {
            mainContent.classList.add('collapsed-view');
            mainContent.querySelectorAll('.cse-card').forEach(card => {
                card.classList.remove('expanded');
            });
        } else {
            mainContent.classList.remove('collapsed-view');
            mainContent.querySelectorAll('.cse-card').forEach(card => {
                card.classList.add('expanded');
            });
        }
    }

    getInitials(name) {
        return name.split(' ').map(n => n[0]).join('').toUpperCase();
    }

    render() {
        const mainContent = document.getElementById('mainContent');
        
        const filteredCses = this.data.cses.filter(cse => this.shouldShowCse(cse));
        
        if (filteredCses.length === 0) {
            mainContent.innerHTML = `
                <div class="empty-state">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                        <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
                    </svg>
                    <h3>No results found</h3>
                    <p>Try adjusting your filters or search term</p>
                </div>
            `;
            return;
        }

        mainContent.innerHTML = filteredCses.map(cse => this.renderCseCard(cse)).join('');
        
        // Bind event listeners for the rendered elements
        this.bindCardEvents();
        this.applyViewMode();
    }

    renderCseCard(cse) {
        const progress = this.getCseProgress(cse);
        const allComplete = progress.percent === 100;
        const filteredCustomers = cse.customers.filter(c => this.shouldShowCustomer(c));

        return `
            <div class="cse-card ${this.currentView === 'expanded' ? 'expanded' : ''} ${allComplete ? 'all-complete' : ''}" data-cse-id="${cse.id}">
                <div class="cse-header">
                    <div class="cse-info">
                        <div class="cse-avatar">${this.getInitials(cse.name)}</div>
                        <div class="cse-details">
                            <h2>${cse.name}</h2>
                            <div class="cse-meta">
                                <span>👥 ${cse.customers.length} customers</span>
                                <span>🔧 ${progress.total} environments</span>
                            </div>
                        </div>
                    </div>
                    <div class="cse-progress">
                        <div class="cse-progress-bar">
                            <div class="cse-progress-fill" style="width: ${progress.percent}%"></div>
                        </div>
                        <span class="cse-progress-text">${progress.percent}%</span>
                        <div class="cse-toggle">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <polyline points="6,9 12,15 18,9"/>
                            </svg>
                        </div>
                    </div>
                </div>
                <div class="cse-content">
                    <div class="customers-container">
                        ${filteredCustomers.map(customer => this.renderCustomerCard(customer)).join('')}
                    </div>
                </div>
            </div>
        `;
    }

    renderCustomerCard(customer) {
        const customerStatus = this.getCustomerStatus(customer);
        const allComplete = customerStatus === 'complete';
        const filteredEnvs = customer.environments.filter(e => this.shouldShowEnv(e));
        const completeCount = customer.environments.filter(e => e.status === 'complete').length;

        return `
            <div class="customer-card expanded ${allComplete ? 'all-complete' : ''}" data-customer-id="${customer.id}">
                <div class="customer-header">
                    <div class="customer-info">
                        <div class="customer-icon">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0H5m14 0h2m-16 0H3"/>
                                <path d="M9 7h1m4 0h1m-6 4h1m4 0h1m-6 4h1m4 0h1"/>
                            </svg>
                        </div>
                        <span class="customer-name">${customer.name}</span>
                    </div>
                    <div class="customer-status">
                        <span class="customer-badge ${customerStatus}">
                            <span class="status-dot ${customerStatus}"></span>
                            ${completeCount}/${customer.environments.length} complete
                        </span>
                        <div class="customer-toggle">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <polyline points="6,9 12,15 18,9"/>
                            </svg>
                        </div>
                    </div>
                </div>
                <div class="environments-container">
                    <div class="environments-list">
                        ${filteredEnvs.map(env => this.renderEnvironmentChip(env)).join('')}
                    </div>
                </div>
            </div>
        `;
    }

    renderEnvironmentChip(env) {
        const statusLabels = {
            'not-started': 'Not Started',
            'in-progress': 'In Progress',
            'complete': 'Complete'
        };

        return `
            <div class="environment-chip" data-env-id="${env.id}" data-status="${env.status}">
                <div class="env-status-indicator"></div>
                <div class="env-info">
                    <span class="env-name">${env.name}</span>
                    <span class="env-status-text">${statusLabels[env.status]}</span>
                </div>
                <span class="cycle-hint">Click to update</span>
            </div>
        `;
    }

    bindCardEvents() {
        // CSE toggle
        document.querySelectorAll('.cse-header').forEach(header => {
            header.addEventListener('click', (e) => {
                const card = header.closest('.cse-card');
                card.classList.toggle('expanded');
            });
        });

        // Customer toggle
        document.querySelectorAll('.customer-header').forEach(header => {
            header.addEventListener('click', (e) => {
                const card = header.closest('.customer-card');
                card.classList.toggle('expanded');
            });
        });

        // Environment status cycle
        document.querySelectorAll('.environment-chip').forEach(chip => {
            chip.addEventListener('click', (e) => {
                e.stopPropagation();
                const envId = chip.dataset.envId;
                this.cycleStatus(envId);
            });
        });
    }

    exportData() {
        const exportObj = {
            exportDate: new Date().toISOString(),
            progress: this.getOverallProgress(),
            data: this.data
        };

        const dataStr = JSON.stringify(exportObj, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);
        
        const a = document.createElement('a');
        a.href = url;
        a.download = `lts-upgrade-tracker-${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }
}

// Initialize the tracker
document.addEventListener('DOMContentLoaded', () => {
    window.tracker = new LTSUpgradeTracker();
});

