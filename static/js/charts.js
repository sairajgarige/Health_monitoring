// charts.js
// JavaScript for real-time chart updates using Chart.js

// Global variables for charts
let heartRateChart, temperatureChart, spo2Chart;
let updateInterval;

// Initialize charts when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeCharts();
    startDataUpdates();
});

// Initialize Chart.js charts
function initializeCharts() {
    const commonOptions = {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
            x: {
                type: 'time',
                time: {
                    unit: 'minute',
                    displayFormats: {
                        minute: 'HH:mm'
                    }
                },
                title: {
                    display: true,
                    text: 'Time'
                }
            },
            y: {
                beginAtZero: false,
                title: {
                    display: true,
                    text: 'Value'
                }
            }
        },
        plugins: {
            legend: {
                display: false
            }
        },
        elements: {
            point: {
                radius: 3,
                hoverRadius: 6
            },
            line: {
                borderWidth: 2
            }
        }
    };

    // Heart Rate Chart
    const heartRateCtx = document.getElementById('heartRateChart').getContext('2d');
    heartRateChart = new Chart(heartRateCtx, {
        type: 'line',
        data: {
            datasets: [{
                label: 'Heart Rate (BPM)',
                data: [],
                borderColor: '#ff6384',
                backgroundColor: 'rgba(255, 99, 132, 0.1)',
                fill: true
            }]
        },
        options: {
            ...commonOptions,
            scales: {
                ...commonOptions.scales,
                y: {
                    ...commonOptions.scales.y,
                    title: {
                        text: 'BPM'
                    },
                    suggestedMin: 50,
                    suggestedMax: 120
                }
            }
        }
    });

    // Temperature Chart
    const temperatureCtx = document.getElementById('temperatureChart').getContext('2d');
    temperatureChart = new Chart(temperatureCtx, {
        type: 'line',
        data: {
            datasets: [{
                label: 'Temperature (°C)',
                data: [],
                borderColor: '#36a2eb',
                backgroundColor: 'rgba(54, 162, 235, 0.1)',
                fill: true
            }]
        },
        options: {
            ...commonOptions,
            scales: {
                ...commonOptions.scales,
                y: {
                    ...commonOptions.scales.y,
                    title: {
                        text: '°C'
                    },
                    suggestedMin: 35,
                    suggestedMax: 42
                }
            }
        }
    });

    // SpO2 Chart
    const spo2Ctx = document.getElementById('spo2Chart').getContext('2d');
    spo2Chart = new Chart(spo2Ctx, {
        type: 'line',
        data: {
            datasets: [{
                label: 'SpO2 (%)',
                data: [],
                borderColor: '#4bc0c0',
                backgroundColor: 'rgba(75, 192, 192, 0.1)',
                fill: true
            }]
        },
        options: {
            ...commonOptions,
            scales: {
                ...commonOptions.scales,
                y: {
                    ...commonOptions.scales.y,
                    title: {
                        text: '%'
                    },
                    suggestedMin: 90,
                    suggestedMax: 100
                }
            }
        }
    });
}

// Start periodic data updates
function startDataUpdates() {
    updateData(); // Initial update
    updateInterval = setInterval(updateData, 5000); // Update every 5 seconds
}

// Fetch data from API and update charts
async function updateData() {
    const statusElement = document.getElementById('status');

    try {
        const response = await fetch('/api/data');
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();

        // Update status
        statusElement.textContent = `Last updated: ${new Date().toLocaleTimeString()}`;
        statusElement.className = 'success';

        // Process and update charts
        updateCharts(data);

    } catch (error) {
        console.error('Error fetching data:', error);
        statusElement.textContent = 'Error connecting to server. Retrying...';
        statusElement.className = 'error';
    }
}

// Update chart data
function updateCharts(data) {
    // Reverse data to show oldest to newest (Chart.js expects chronological order)
    const reversedData = data.slice().reverse();

    // Prepare data for each chart
    const heartRateData = reversedData.map(item => ({
        x: new Date(item.timestamp),
        y: item.heart_rate
    }));

    const temperatureData = reversedData.map(item => ({
        x: new Date(item.timestamp),
        y: item.temperature
    }));

    const spo2Data = reversedData.map(item => ({
        x: new Date(item.timestamp),
        y: item.spo2
    }));

    // Update charts
    heartRateChart.data.datasets[0].data = heartRateData;
    heartRateChart.update('none'); // 'none' prevents animation for performance

    temperatureChart.data.datasets[0].data = temperatureData;
    temperatureChart.update('none');

    spo2Chart.data.datasets[0].data = spo2Data;
    spo2Chart.update('none');
}

// Stop updates when page is unloaded
window.addEventListener('beforeunload', function() {
    if (updateInterval) {
        clearInterval(updateInterval);
    }
});