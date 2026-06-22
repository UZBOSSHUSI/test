document.addEventListener('DOMContentLoaded', () => {
    // --- State ---
    let isTracking = false;
    let steps = 4281;
    let pulse = 72;
    let calories = 342;
    let distance = 3.2;
    let water = 1.2;
    let startTime = Date.now();
    
    // --- DOM Elements ---
    const pulseValue = document.getElementById('pulse-value');
    const stepsValue = document.getElementById('steps-value');
    const caloriesValue = document.getElementById('calories-value');
    const distanceValue = document.getElementById('distance-value');
    const timeValue = document.getElementById('time-value');
    const startBtn = document.getElementById('start-btn');
    const pulseCanvas = document.getElementById('pulseGraph');
    const ctxPulse = pulseCanvas.getContext('2d');
    const progressFill = document.querySelector('.progress-fill');

    // --- Pulse Graph Logic ---
    let pulseData = Array(50).fill(20);
    function drawPulseGraph() {
        ctxPulse.clearRect(0, 0, pulseCanvas.width, pulseCanvas.height);
        ctxPulse.beginPath();
        ctxPulse.strokeStyle = '#ff2d55';
        ctxPulse.lineWidth = 2;
        ctxPulse.lineJoin = 'round';

        const step = pulseCanvas.width / (pulseData.length - 1);
        for(let i=0; i<pulseData.length; i++) {
            const x = i * step;
            const y = (pulseCanvas.height / 2) + Math.sin(i * 0.5) * pulseData[i] * 0.2;
            if(i === 0) ctxPulse.moveTo(x, y);
            else ctxPulse.lineTo(x, y);
        }
        ctxPulse.stroke();
    }

    // --- Main Update Loop ---
    function updateStats() {
        if (!isTracking) return;

        // Simulate Pulse
        const pulseVariation = (Math.random() - 0.5) * 4;
        pulse = Math.round(70 + pulseVariation + (Math.sin(Date.now() / 1000) * 5));
        pulseValue.innerText = pulse;
        
        // Update Pulse Graph Data
        pulseData.shift();
        pulseData.push(Math.random() * 50 + 10);
        drawPulseGraph();

        // Simulate Steps (slower)
        if (Math.random() > 0.96) {
            steps += 1;
            stepsValue.innerText = steps.toLocaleString();
            
            // Update derived stats
            distance = (steps * 0.00075).toFixed(2);
            calories = Math.round(steps * 0.04);
            
            distanceValue.innerText = distance;
            caloriesValue.innerText = calories;
            
            // Update UI progress
            const progress = (steps / 10000) * 100;
            progressFill.style.width = `${Math.min(progress, 100)}%`;
        }

        // Update Time
        const elapsedMinutes = Math.floor((Date.now() - startTime) / 60000) + 45;
        timeValue.innerText = elapsedMinutes;
    }

    // --- Chart.js ---
    const ctxMain = document.getElementById('mainChart').getContext('2d');
    const mainChart = new Chart(ctxMain, {
        type: 'line',
        data: {
            labels: ['08:00', '10:00', '12:00', '14:00', '16:00', '18:00'],
            datasets: [{
                label: 'Puls',
                data: [65, 72, 85, 70, 78, 82],
                borderColor: '#ff2d55',
                tension: 0.4,
                borderWidth: 3,
                pointRadius: 0,
                fill: true,
                backgroundColor: 'rgba(255, 45, 85, 0.1)'
            }, {
                label: 'Qadamlar',
                data: [200, 1200, 2400, 2800, 3500, 4281],
                borderColor: '#34c759',
                tension: 0.4,
                borderWidth: 3,
                pointRadius: 0,
                yAxisID: 'y1'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
                x: { grid: { display: false }, ticks: { color: '#a1a1aa' } },
                y: { display: false },
                y1: { display: false, position: 'right' }
            }
        }
    });

    // --- Event Listeners ---
    startBtn.addEventListener('click', () => {
        isTracking = !isTracking;
        if (isTracking) {
            startBtn.innerText = "To'xtatish";
            startBtn.style.background = "rgba(255, 255, 255, 0.1)";
            document.getElementById('status-text').innerText = "Simulyatsiya qilinmoqda...";
            startTime = Date.now();
        } else {
            startBtn.innerText = "Boshlash";
            startBtn.style.background = "linear-gradient(135deg, var(--accent-color), #ff5e3a)";
            document.getElementById('status-text').innerText = "Paused";
        }
    });

    // Resize canvas for pulse graph
    function resizeCanvas() {
        pulseCanvas.width = pulseCanvas.offsetWidth;
        pulseCanvas.height = pulseCanvas.offsetHeight;
    }
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    // --- Water Logic ---
    const waterValue = document.getElementById('water-value');
    const waterBtn = document.getElementById('add-water-btn');
    if (waterBtn) {
        waterBtn.addEventListener('click', () => {
            water = parseFloat((water + 0.2).toFixed(1));
            waterValue.innerText = water;
        });
    }

    // Start the interval
    setInterval(updateStats, 100);

    // Initial draw
    drawPulseGraph();
});
