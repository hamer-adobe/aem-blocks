// Mock customer data with three-gate structure
const customerData = [
    { name: 'Acme Corp', generated: 156, gate1: 148, gate2: 121, gate3: 78 },
    { name: 'TechStart Inc', generated: 89, gate1: 81, gate2: 69, gate3: 47 },
    { name: 'Global Solutions', generated: 203, gate1: 181, gate2: 134, gate3: 84 },
    { name: 'Innovation Labs', generated: 67, gate1: 64, gate2: 56, gate3: 42 },
    { name: 'Digital Dynamics', generated: 124, gate1: 116, gate2: 93, gate3: 61 },
    { name: 'CloudFirst Co', generated: 91, gate1: 80, gate2: 57, gate3: 33 },
    { name: 'DataStream LLC', generated: 145, gate1: 137, gate2: 114, gate3: 75 },
    { name: 'NextGen Systems', generated: 78, gate1: 71, gate2: 54, gate3: 34 },
    { name: 'SmartTech Partners', generated: 112, gate1: 104, gate2: 84, gate3: 56 },
    { name: 'WebScale Ventures', generated: 98, gate1: 86, gate2: 63, gate3: 38 },
    { name: 'AppDev Studios', generated: 54, gate1: 52, gate2: 47, gate3: 36 },
    { name: 'CodeMaster Pro', generated: 70, gate1: 63, gate2: 51, gate3: 33 }
];

// Suggestion types
const suggestionTypes = ['A11Y', 'SEO', 'Paid Media', 'Security', 'CWV'];

// Generate detailed breakdown data for each customer and type
function generateTypeBreakdown() {
    const breakdown = [];
    
    customerData.forEach(customer => {
        suggestionTypes.forEach(type => {
            // Distribute suggestions across types with some randomness
            const typeRatio = Math.random() * 0.3 + 0.15; // 15-45% per type
            const generated = Math.floor(customer.generated * typeRatio);
            const gate1 = Math.floor(generated * (customer.gate1 / customer.generated) * (Math.random() * 0.2 + 0.9));
            const gate2 = Math.floor(gate1 * (customer.gate2 / customer.gate1) * (Math.random() * 0.2 + 0.9));
            const gate3 = Math.floor(gate2 * (customer.gate3 / customer.gate2) * (Math.random() * 0.2 + 0.9));
            
            breakdown.push({
                customer: customer.name,
                type: type,
                generated: generated,
                gate1: gate1,
                gate2: gate2,
                gate3: gate3
            });
        });
    });
    
    return breakdown;
}

const typeBreakdownData = generateTypeBreakdown();

// Calculate totals
const totals = {
    generated: customerData.reduce((sum, c) => sum + c.generated, 0),
    gate1: customerData.reduce((sum, c) => sum + c.gate1, 0),
    gate2: customerData.reduce((sum, c) => sum + c.gate2, 0),
    gate3: customerData.reduce((sum, c) => sum + c.gate3, 0)
};

// Calculate percentages
const percentages = {
    gate1: ((totals.gate1 / totals.generated) * 100),
    gate2: ((totals.gate2 / totals.gate1) * 100),
    gate3: ((totals.gate3 / totals.gate2) * 100),
    endToEnd: ((totals.gate3 / totals.generated) * 100)
};

// Chart configurations
const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
        legend: {
            display: false
        }
    },
    scales: {
        y: {
            beginAtZero: true,
            max: 100,
            ticks: {
                callback: function(value) {
                    return value + '%';
                },
                color: '#6c757d',
                font: {
                    family: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
                    size: 12
                }
            },
            grid: {
                color: '#e9ecef'
            }
        },
        x: {
            ticks: {
                color: '#6c757d',
                font: {
                    family: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
                    size: 12
                }
            },
            grid: {
                color: '#e9ecef'
            }
        }
    }
};

// Initialize charts
function initCharts() {
    // Gate 1 Chart - ESE Review
    const gate1Ctx = document.getElementById('gate1Chart').getContext('2d');
    new Chart(gate1Ctx, {
        type: 'line',
        data: {
            labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
            datasets: [{
                label: 'ESE Approval Rate',
                data: [89.5, 91.2, 92.0, 92.5],
                borderColor: '#28a745',
                backgroundColor: 'rgba(40, 167, 69, 0.1)',
                tension: 0.4,
                fill: true,
                pointRadius: 5,
                pointHoverRadius: 7,
                pointBackgroundColor: '#28a745',
                borderWidth: 3
            }]
        },
        options: chartOptions
    });

    // Gate 2 Chart - Customer Engagement
    const gate2Ctx = document.getElementById('gate2Chart').getContext('2d');
    new Chart(gate2Ctx, {
        type: 'bar',
        data: {
            labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
            datasets: [{
                label: 'Engagement Rate',
                data: [74.5, 76.2, 77.8, 78.3],
                backgroundColor: 'rgba(0, 102, 204, 0.8)',
                borderColor: '#0066cc',
                borderWidth: 0,
                borderRadius: 6
            }]
        },
        options: chartOptions
    });

    // Gate 3 Chart - Production Deployment
    const gate3Ctx = document.getElementById('gate3Chart').getContext('2d');
    new Chart(gate3Ctx, {
        type: 'line',
        data: {
            labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
            datasets: [{
                label: 'Deployment Rate',
                data: [60.2, 62.5, 63.8, 64.7],
                borderColor: '#6f42c1',
                backgroundColor: 'rgba(111, 66, 193, 0.1)',
                tension: 0.4,
                fill: true,
                pointRadius: 5,
                pointHoverRadius: 7,
                pointBackgroundColor: '#6f42c1',
                borderWidth: 3
            }]
        },
        options: chartOptions
    });
}

// Update funnel values
function updateFunnelValues() {
    document.getElementById('totalSuggestions').textContent = totals.generated.toLocaleString();
    document.getElementById('funnel-start').textContent = totals.generated.toLocaleString();
    document.getElementById('funnel-gate1').textContent = totals.gate1.toLocaleString();
    document.getElementById('funnel-gate2').textContent = totals.gate2.toLocaleString();
    document.getElementById('funnel-gate3').textContent = totals.gate3.toLocaleString();
    
    document.getElementById('gate1-percent').textContent = percentages.gate1.toFixed(1) + '%';
    document.getElementById('gate2-percent').textContent = percentages.gate2.toFixed(1) + '%';
    document.getElementById('gate3-percent').textContent = percentages.gate3.toFixed(1) + '%';
}

// Populate customer table
function populateCustomerTable(data = customerData) {
    const tbody = document.querySelector('#customer-table tbody');
    tbody.innerHTML = '';

    data.forEach(customer => {
        const row = document.createElement('tr');
        
        // Calculate percentages for this customer
        const custGate1Pct = (customer.gate1 / customer.generated * 100);
        const custGate2Pct = (customer.gate2 / customer.gate1 * 100);
        const custGate3Pct = (customer.gate3 / customer.gate2 * 100);
        const custE2EPct = (customer.gate3 / customer.generated * 100);
        
        const gate1Class = getScoreClass(custGate1Pct);
        const gate2Class = getScoreClass(custGate2Pct);
        const gate3Class = getScoreClass(custGate3Pct);
        const e2eClass = getScoreClass(custE2EPct);

        row.innerHTML = `
            <td><span class="customer-name">${customer.name}</span></td>
            <td>${customer.generated}</td>
            <td>
                <span class="score-badge ${gate1Class}">${customer.gate1}</span>
                <span style="color: var(--text-muted); font-size: 11px; margin-left: 4px;">${custGate1Pct.toFixed(0)}%</span>
            </td>
            <td>
                <span class="score-badge ${gate2Class}">${customer.gate2}</span>
                <span style="color: var(--text-muted); font-size: 11px; margin-left: 4px;">${custGate2Pct.toFixed(0)}%</span>
            </td>
            <td>
                <span class="score-badge ${gate3Class}">${customer.gate3}</span>
                <span style="color: var(--text-muted); font-size: 11px; margin-left: 4px;">${custGate3Pct.toFixed(0)}%</span>
            </td>
            <td>
                <span class="score-badge ${e2eClass}">${custE2EPct.toFixed(1)}%</span>
            </td>
        `;
        
        tbody.appendChild(row);
    });
}

// Helper function to determine score class
function getScoreClass(score) {
    if (score >= 80) return 'score-excellent';
    if (score >= 65) return 'score-good';
    if (score >= 50) return 'score-fair';
    return 'score-poor';
}

// Helper function to get type badge class
function getTypeBadgeClass(type) {
    const typeMap = {
        'A11Y': 'a11y-badge',
        'SEO': 'seo-badge',
        'Paid Media': 'paid-badge',
        'Security': 'security-badge',
        'CWV': 'cwv-badge'
    };
    return typeMap[type] || '';
}

// Populate type breakdown table with collapsible customer cards
function populateTypeBreakdownTable(searchTerm = '') {
    const container = document.getElementById('type-breakdown-container');
    container.innerHTML = '';

    // Group data by customer
    const customerGroups = {};
    typeBreakdownData.forEach(item => {
        if (!customerGroups[item.customer]) {
            customerGroups[item.customer] = [];
        }
        customerGroups[item.customer].push(item);
    });

    // Filter by search term
    Object.keys(customerGroups).forEach(customerName => {
        const items = customerGroups[customerName];
        
        // Check if customer or any type matches search
        const matchesSearch = searchTerm === '' || 
            customerName.toLowerCase().includes(searchTerm) ||
            items.some(item => item.type.toLowerCase().includes(searchTerm));
        
        if (!matchesSearch) return;

        // Create customer card
        const card = document.createElement('div');
        card.className = 'type-customer-card';
        
        // Create header
        const header = document.createElement('div');
        header.className = 'type-customer-header';
        header.innerHTML = `
            <span class="type-customer-name">${customerName}</span>
            <div class="type-customer-toggle">
                <span>View Breakdown</span>
                <svg class="toggle-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="6 9 12 15 18 9"></polyline>
                </svg>
            </div>
        `;
        
        // Create content
        const content = document.createElement('div');
        content.className = 'type-breakdown-content';
        
        const table = document.createElement('table');
        table.className = 'type-breakdown-table';
        
        table.innerHTML = `
            <thead>
                <tr>
                    <th>Type</th>
                    <th>Generated</th>
                    <th>ESE Approved</th>
                    <th>Customer Engaged</th>
                    <th>Deployed</th>
                    <th>Generated to Implemented</th>
                </tr>
            </thead>
            <tbody>
                ${items.map(item => {
                    const gate1Pct = item.generated > 0 ? (item.gate1 / item.generated * 100) : 0;
                    const gate2Pct = item.gate1 > 0 ? (item.gate2 / item.gate1 * 100) : 0;
                    const gate3Pct = item.gate2 > 0 ? (item.gate3 / item.gate2 * 100) : 0;
                    const e2ePct = item.generated > 0 ? (item.gate3 / item.generated * 100) : 0;
                    
                    const gate1Class = getScoreClass(gate1Pct);
                    const gate2Class = getScoreClass(gate2Pct);
                    const gate3Class = getScoreClass(gate3Pct);
                    const e2eClass = getScoreClass(e2ePct);
                    const typeBadgeClass = getTypeBadgeClass(item.type);
                    
                    return `
                        <tr>
                            <td><span class="type-badge ${typeBadgeClass}">${item.type}</span></td>
                            <td>${item.generated}</td>
                            <td>
                                <span class="score-badge ${gate1Class}">${item.gate1}</span>
                                <span style="color: var(--text-muted); font-size: 11px; margin-left: 4px;">${gate1Pct.toFixed(0)}%</span>
                            </td>
                            <td>
                                <span class="score-badge ${gate2Class}">${item.gate2}</span>
                                <span style="color: var(--text-muted); font-size: 11px; margin-left: 4px;">${gate2Pct.toFixed(0)}%</span>
                            </td>
                            <td>
                                <span class="score-badge ${gate3Class}">${item.gate3}</span>
                                <span style="color: var(--text-muted); font-size: 11px; margin-left: 4px;">${gate3Pct.toFixed(0)}%</span>
                            </td>
                            <td>
                                <span class="score-badge ${e2eClass}">${e2ePct.toFixed(1)}%</span>
                            </td>
                        </tr>
                    `;
                }).join('')}
            </tbody>
        `;
        
        content.appendChild(table);
        card.appendChild(header);
        card.appendChild(content);
        container.appendChild(card);
        
        // Add click handler
        header.addEventListener('click', () => {
            card.classList.toggle('expanded');
        });
    });
}

// Search functionality
function setupSearch() {
    const searchInput = document.getElementById('customer-search');
    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        const filteredData = customerData.filter(customer => 
            customer.name.toLowerCase().includes(searchTerm)
        );
        populateCustomerTable(filteredData);
    });
    
    // Type breakdown search
    const typeSearchInput = document.getElementById('type-search');
    typeSearchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        populateTypeBreakdownTable(searchTerm);
    });
}

// Export functionality
function setupExport() {
    const exportBtn = document.getElementById('export-btn');
    exportBtn.addEventListener('click', () => {
        const csvContent = generateCSV();
        downloadCSV(csvContent, 'suggestions-quality-dashboard.csv');
    });
    
    // Type breakdown export
    const exportTypeBtn = document.getElementById('export-type-btn');
    exportTypeBtn.addEventListener('click', () => {
        const csvContent = generateTypeCSV();
        downloadCSV(csvContent, 'suggestions-type-breakdown.csv');
    });
}

// Generate CSV from data
function generateCSV() {
    const headers = ['Customer', 'Generated', 'Gate 1: ESE Approved', 'Gate 1 %', 'Gate 2: Customer Engaged', 'Gate 2 %', 'Gate 3: Deployed', 'Gate 3 %', 'Generated to Implemented %'];
    const rows = customerData.map(customer => {
        const gate1Pct = (customer.gate1 / customer.generated * 100).toFixed(1);
        const gate2Pct = (customer.gate2 / customer.gate1 * 100).toFixed(1);
        const gate3Pct = (customer.gate3 / customer.gate2 * 100).toFixed(1);
        const e2ePct = (customer.gate3 / customer.generated * 100).toFixed(1);
        
        return [
            customer.name,
            customer.generated,
            customer.gate1,
            gate1Pct + '%',
            customer.gate2,
            gate2Pct + '%',
            customer.gate3,
            gate3Pct + '%',
            e2ePct + '%'
        ];
    });

    let csv = headers.join(',') + '\n';
    rows.forEach(row => {
        csv += row.join(',') + '\n';
    });

    // Add totals row
    csv += '\nTotals,' + totals.generated + ',' + totals.gate1 + ',' + percentages.gate1.toFixed(1) + '%,' 
        + totals.gate2 + ',' + percentages.gate2.toFixed(1) + '%,' 
        + totals.gate3 + ',' + percentages.gate3.toFixed(1) + '%,' 
        + percentages.endToEnd.toFixed(1) + '%\n';

    return csv;
}

// Generate CSV for type breakdown
function generateTypeCSV() {
    const headers = ['Customer', 'Type', 'Generated', 'ESE Approved', 'ESE %', 'Customer Engaged', 'Engaged %', 'Deployed', 'Deployed %', 'Generated to Implemented %'];
    const rows = typeBreakdownData.map(item => {
        const gate1Pct = item.generated > 0 ? (item.gate1 / item.generated * 100).toFixed(1) : '0.0';
        const gate2Pct = item.gate1 > 0 ? (item.gate2 / item.gate1 * 100).toFixed(1) : '0.0';
        const gate3Pct = item.gate2 > 0 ? (item.gate3 / item.gate2 * 100).toFixed(1) : '0.0';
        const e2ePct = item.generated > 0 ? (item.gate3 / item.generated * 100).toFixed(1) : '0.0';
        
        return [
            item.customer,
            item.type,
            item.generated,
            item.gate1,
            gate1Pct + '%',
            item.gate2,
            gate2Pct + '%',
            item.gate3,
            gate3Pct + '%',
            e2ePct + '%'
        ];
    });

    let csv = headers.join(',') + '\n';
    rows.forEach(row => {
        csv += row.join(',') + '\n';
    });

    return csv;
}

// Download CSV file
function downloadCSV(content, filename) {
    const blob = new Blob([content], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    if (link.download !== undefined) {
        const url = URL.createObjectURL(blob);
        link.setAttribute('href', url);
        link.setAttribute('download', filename);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }
}

// Date range change handler
function setupDateRange() {
    const dateRangeSelect = document.getElementById('date-range-select');
    dateRangeSelect.addEventListener('change', (e) => {
        console.log('Date range changed to:', e.target.value, 'days');
        // In a real implementation, this would fetch new data
        // For now, we'll just log the change
    });
}

// Animate numbers on load
function animateNumbers() {
    const elements = [
        { el: document.getElementById('totalSuggestions'), value: totals.generated },
        { el: document.getElementById('funnel-start'), value: totals.generated },
        { el: document.getElementById('funnel-gate1'), value: totals.gate1 },
        { el: document.getElementById('funnel-gate2'), value: totals.gate2 },
        { el: document.getElementById('funnel-gate3'), value: totals.gate3 }
    ];

    elements.forEach(({ el, value }) => {
        let currentValue = 0;
        const increment = value / 50;
        const duration = 1000;
        const stepTime = duration / 50;

        const timer = setInterval(() => {
            currentValue += increment;
            if (currentValue >= value) {
                el.textContent = value.toLocaleString();
                clearInterval(timer);
            } else {
                el.textContent = Math.floor(currentValue).toLocaleString();
            }
        }, stepTime);
    });

    // Animate percentages
    const percentElements = [
        { el: document.getElementById('gate1-percent'), value: percentages.gate1 },
        { el: document.getElementById('gate2-percent'), value: percentages.gate2 },
        { el: document.getElementById('gate3-percent'), value: percentages.gate3 }
    ];

    percentElements.forEach(({ el, value }) => {
        let currentValue = 0;
        const increment = value / 50;
        const duration = 1000;
        const stepTime = duration / 50;

        const timer = setInterval(() => {
            currentValue += increment;
            if (currentValue >= value) {
                el.textContent = value.toFixed(1) + '%';
                clearInterval(timer);
            } else {
                el.textContent = currentValue.toFixed(1) + '%';
            }
        }, stepTime);
    });
}

// Initialize dashboard
document.addEventListener('DOMContentLoaded', () => {
    updateFunnelValues();
    initCharts();
    populateCustomerTable();
    populateTypeBreakdownTable();
    setupSearch();
    setupExport();
    setupDateRange();
    
    // Delay animation slightly for better visual effect
    setTimeout(animateNumbers, 200);
});
