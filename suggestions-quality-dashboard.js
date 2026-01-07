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
                color: '#8892a8',
                font: {
                    family: "'JetBrains Mono', monospace",
                    size: 11
                }
            },
            grid: {
                color: '#2a3a50'
            }
        },
        x: {
            ticks: {
                color: '#8892a8',
                font: {
                    family: "'JetBrains Mono', monospace",
                    size: 11
                }
            },
            grid: {
                color: '#2a3a50'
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
                borderColor: '#39ff14',
                backgroundColor: 'rgba(57, 255, 20, 0.1)',
                tension: 0.4,
                fill: true,
                pointRadius: 5,
                pointHoverRadius: 7,
                pointBackgroundColor: '#39ff14'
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
                backgroundColor: 'rgba(0, 255, 242, 0.6)',
                borderColor: '#00fff2',
                borderWidth: 2,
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
                borderColor: '#bd93f9',
                backgroundColor: 'rgba(189, 147, 249, 0.1)',
                tension: 0.4,
                fill: true,
                pointRadius: 5,
                pointHoverRadius: 7,
                pointBackgroundColor: '#bd93f9'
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
}

// Export functionality
function setupExport() {
    const exportBtn = document.getElementById('export-btn');
    exportBtn.addEventListener('click', () => {
        const csvContent = generateCSV();
        downloadCSV(csvContent, 'suggestions-quality-dashboard.csv');
    });
}

// Generate CSV from data
function generateCSV() {
    const headers = ['Customer', 'Generated', 'Gate 1: ESE Approved', 'Gate 1 %', 'Gate 2: Customer Engaged', 'Gate 2 %', 'Gate 3: Deployed', 'Gate 3 %', 'End-to-End %'];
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
    setupSearch();
    setupExport();
    setupDateRange();
    
    // Delay animation slightly for better visual effect
    setTimeout(animateNumbers, 200);
});
