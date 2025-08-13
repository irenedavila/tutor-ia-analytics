// Dashboard functionality
document.addEventListener('DOMContentLoaded', function() {
    initializeCharts();
    initializeInteractions();
    updateDashboardData();
    updateAIAnalysis();
});

// Chart data
const chartData = {
    weeklyUsage: {
        general: {
            labels: ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'],
            datasets: [{
                label: 'Estudiantes activos',
                data: [15, 18, 22, 20, 25, 12, 8],
                borderColor: '#667eea',
                backgroundColor: 'rgba(102, 126, 234, 0.1)',
                tension: 0.4,
                fill: true
            }]
        },
        estudio: {
            labels: ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'],
            datasets: [{
                label: 'Modo Estudio',
                data: [12, 15, 18, 16, 20, 10, 6],
                borderColor: '#10b981',
                backgroundColor: 'rgba(16, 185, 129, 0.1)',
                tension: 0.4,
                fill: true
            }]
        },
        practica: {
            labels: ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'],
            datasets: [{
                label: 'Modo Práctica',
                data: [8, 12, 15, 14, 18, 8, 4],
                borderColor: '#f59e0b',
                backgroundColor: 'rgba(245, 158, 11, 0.1)',
                tension: 0.4,
                fill: true
            }]
        }
    }
};

// Student data
const studentsData = {
    ana: {
        name: 'Ana García',
        avatar: '👩‍🎓',
        lastAccess: 'Hoy, 14:30',
        totalInteractions: 156,
        totalTime: '12.5 horas',
        analyticsSummary: 'Ana es una usuaria muy activa del modo estudio, especialmente en Ciencias. Utiliza la IA principalmente para resolver dudas conceptuales y profundizar en temas complejos. En Matemáticas, aunque es competente, tiende a pedir ayuda en álgebra y geometría.',
        topics: [
            { name: 'Fotosíntesis', frequency: 15, difficulty: 'Bajo' },
            { name: 'Ecuaciones cuadráticas', frequency: 12, difficulty: 'Alto' },
            { name: 'Teorema de Pitágoras', frequency: 8, difficulty: 'Medio' },
            { name: 'Células eucariotas', frequency: 6, difficulty: 'Bajo' }
        ],
        alerts: [
            { type: 'info', message: 'Excelente progreso en Ciencias', time: 'Hace 2 días' },
            { type: 'warning', message: 'Podría necesitar refuerzo en álgebra', time: 'Hace 1 semana' }
        ]
    },
    carlos: {
        name: 'Carlos López',
        avatar: '👨‍🎓',
        lastAccess: 'Hoy, 16:15',
        totalInteractions: 98,
        totalTime: '8.2 horas',
        analyticsSummary: 'Carlos ha mostrado un progreso excepcional en el modo práctica. Su confianza en álgebra ha aumentado significativamente y ahora utiliza la IA principalmente para verificar sus soluciones y explorar métodos alternativos.',
        topics: [
            { name: 'Álgebra lineal', frequency: 18, difficulty: 'Medio' },
            { name: 'Geometría analítica', frequency: 12, difficulty: 'Bajo' },
            { name: 'Trigonometría', frequency: 8, difficulty: 'Medio' }
        ],
        alerts: [
            { type: 'success', message: 'Progreso destacado en Matemáticas', time: 'Hace 3 días' },
            { type: 'info', message: 'Excelente uso del modo práctica', time: 'Hace 1 semana' }
        ]
    },
    maria: {
        name: 'María Fernández',
        avatar: '👩‍🎓',
        lastAccess: 'Ayer, 10:45',
        totalInteractions: 45,
        totalTime: '3.8 horas',
        analyticsSummary: 'María tiene un patrón de uso irregular. Aunque es competente cuando usa la IA, su actividad ha disminuido esta semana. Podría beneficiarse de más motivación y recordatorios sobre las funcionalidades disponibles.',
        topics: [
            { name: 'Literatura española', frequency: 8, difficulty: 'Bajo' },
            { name: 'Gramática', frequency: 6, difficulty: 'Medio' },
            { name: 'Historia del arte', frequency: 4, difficulty: 'Bajo' }
        ],
        alerts: [
            { type: 'warning', message: 'Actividad baja esta semana', time: 'Hace 2 días' },
            { type: 'info', message: 'Podría necesitar motivación', time: 'Hace 1 semana' }
        ]
    }
};

// AI Analysis data for concepts
const aiAnalysisData = {
    concepts: [
        { name: 'Ecuaciones', count: 45, trend: 'up', difficulty: 'high' },
        { name: 'Fotosíntesis', count: 38, trend: 'up', difficulty: 'medium' },
        { name: 'Álgebra', count: 32, trend: 'stable', difficulty: 'high' },
        { name: 'Geometría', count: 28, trend: 'down', difficulty: 'medium' },
        { name: 'Literatura', count: 25, trend: 'stable', difficulty: 'low' },
        { name: 'Historia', count: 22, trend: 'up', difficulty: 'low' }
    ]
};

// Initialize charts
function initializeCharts() {
    try {
        // Weekly usage chart
        const weeklyCtx = document.getElementById('weeklyUsageChart');
        if (weeklyCtx) {
            window.weeklyUsageChart = new Chart(weeklyCtx, {
                type: 'line',
                data: chartData.weeklyUsage.general,
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    interaction: {
                        intersect: false,
                        mode: 'index'
                    },
                    plugins: {
                        legend: {
                            display: true,
                            position: 'top',
                            labels: {
                                padding: 20,
                                usePointStyle: true,
                                font: {
                                    size: 12
                                }
                            }
                        },
                        tooltip: {
                            enabled: true,
                            mode: 'index',
                            intersect: false
                        }
                    },
                    scales: {
                        y: {
                            beginAtZero: true,
                            max: 30,
                            ticks: {
                                stepSize: 5,
                                font: {
                                    size: 11
                                }
                            },
                            grid: {
                                display: true,
                                color: 'rgba(0,0,0,0.1)'
                            }
                        },
                        x: {
                            ticks: {
                                font: {
                                    size: 11
                                }
                            },
                            grid: {
                                display: false
                            }
                        }
                    },
                    elements: {
                        point: {
                            radius: 4,
                            hoverRadius: 6
                        },
                        line: {
                            tension: 0.4
                        }
                    }
                }
            });
        }

        // Word cloud chart (simplified as a bar chart for now)
        const wordCloudCtx = document.getElementById('wordCloudChart');
        if (wordCloudCtx) {
            window.wordCloudChart = new Chart(wordCloudCtx, {
                type: 'bar',
                data: {
                    labels: ['Ecuaciones', 'Fotosíntesis', 'Álgebra', 'Geometría', 'Literatura', 'Historia'],
                    datasets: [{
                        label: 'Consultas',
                        data: [45, 38, 32, 28, 25, 22],
                        backgroundColor: [
                            '#667eea',
                            '#10b981',
                            '#f59e0b',
                            '#ef4444',
                            '#8b5cf6',
                            '#06b6d4'
                        ],
                        borderRadius: 8
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    interaction: {
                        intersect: false,
                        mode: 'index'
                    },
                    plugins: {
                        legend: {
                            display: false
                        },
                        tooltip: {
                            enabled: true,
                            mode: 'index',
                            intersect: false
                        }
                    },
                    scales: {
                        y: {
                            beginAtZero: true,
                            ticks: {
                                font: {
                                    size: 11
                                }
                            },
                            grid: {
                                display: true,
                                color: 'rgba(0,0,0,0.1)'
                            }
                        },
                        x: {
                            ticks: {
                                font: {
                                    size: 11
                                }
                            },
                            grid: {
                                display: false
                            }
                        }
                    }
                }
            });
        }
    } catch (error) {
        console.error('Error initializing charts:', error);
    }
}

// Initialize interactions
function initializeInteractions() {
    // Class selector
    const classSelector = document.getElementById('classSelector');
    if (classSelector) {
        classSelector.addEventListener('change', updateDashboardData);
    }

    // Period filter
    const periodFilter = document.getElementById('periodFilter');
    if (periodFilter) {
        periodFilter.addEventListener('change', updateDashboardData);
    }

    // Chart tabs
    const chartTabs = document.querySelectorAll('.chart-tab');
    chartTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            chartTabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            updateChartView(this.dataset.view);
        });
    });

    // Student cards
    const studentCards = document.querySelectorAll('.student-card');
    studentCards.forEach(card => {
        card.addEventListener('click', function() {
            const studentId = this.dataset.student;
            openStudentModal(studentId);
        });
    });

    // Insight card buttons
    const insightButtons = document.querySelectorAll('.insight-card .btn-primary');
    insightButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.stopPropagation();
            handleInsightAction(this);
        });
    });

    // Modal close
    const modalClose = document.querySelector('.modal-close');
    if (modalClose) {
        modalClose.addEventListener('click', closeStudentModal);
    }

    // Close modal when clicking outside
    window.addEventListener('click', function(e) {
        const modal = document.getElementById('studentModal');
        if (e.target === modal) {
            closeStudentModal();
        }
    });
}

// Update chart view
function updateChartView(view) {
    if (window.weeklyUsageChart && chartData.weeklyUsage[view]) {
        window.weeklyUsageChart.data = chartData.weeklyUsage[view];
        window.weeklyUsageChart.update();
    }
}

// Update dashboard data
function updateDashboardData() {
    const selectedClass = document.getElementById('classSelector')?.value;
    const selectedPeriod = document.getElementById('periodFilter')?.value;
    
    console.log('Dashboard updated:', { selectedClass, selectedPeriod });
    
    // Update AI analysis when dashboard data changes
    updateAIAnalysis();
    
    // Here you would typically fetch new data based on the selections
    // For now, we'll just log the selections
}

// Handle insight actions
function handleInsightAction(button) {
    const insightCard = button.closest('.insight-card');
    const priority = insightCard.querySelector('.priority-badge')?.textContent;
    const type = insightCard.querySelector('.type-badge')?.textContent;
    
    console.log('Insight action:', { priority, type });
    
    // Show different actions based on insight type
    if (type === 'Intervención') {
        alert('Redirigiendo a detalles del tema...');
    } else if (type === 'Bienestar digital') {
        alert('Abriendo panel de revisión...');
    } else if (type === 'Tendencia') {
        alert('Mostrando lista de estudiantes...');
    }
}

// Open student modal
function openStudentModal(studentId) {
    const student = studentsData[studentId];
    if (!student) return;

    // Update modal content
    document.getElementById('modalStudentName').textContent = student.name;
    document.getElementById('modalStudentName2').textContent = student.name;
    document.getElementById('modalStudentAvatar').textContent = student.avatar;
    document.getElementById('modalLastAccess').textContent = student.lastAccess;
    document.getElementById('modalTotalInteractions').textContent = student.totalInteractions;
    document.getElementById('modalTotalTime').textContent = student.totalTime;
    document.getElementById('modalAnalyticsSummary').textContent = student.analyticsSummary;

    // Update topics list
    const topicsList = document.getElementById('modalTopicsList');
    if (topicsList) {
        topicsList.innerHTML = student.topics.map(topic => `
            <div class="topic-item" style="display: flex; justify-content: space-between; align-items: center; padding: 0.75rem; background: #f8fafc; border-radius: 8px; margin-bottom: 0.5rem;">
                <div>
                    <strong>${topic.name}</strong>
                    <span style="color: #64748b; font-size: 0.875rem; margin-left: 0.5rem;">${topic.frequency} consultas</span>
                </div>
                <span class="difficulty-badge ${topic.difficulty.toLowerCase()}" style="padding: 0.25rem 0.5rem; border-radius: 4px; font-size: 0.75rem; font-weight: 500; background: ${getDifficultyColor(topic.difficulty).bg}; color: ${getDifficultyColor(topic.difficulty).text};">
                    ${topic.difficulty}
                </span>
            </div>
        `).join('');
    }

    // Update alerts list
    const alertsList = document.getElementById('modalAlertsList');
    if (alertsList) {
        alertsList.innerHTML = student.alerts.map(alert => `
            <div class="alert-item ${alert.type}" style="display: flex; align-items: center; gap: 0.75rem; padding: 0.75rem; background: ${getAlertColor(alert.type).bg}; border-radius: 8px; margin-bottom: 0.5rem; border-left: 4px solid ${getAlertColor(alert.type).border};">
                <i class="fas ${getAlertIcon(alert.type)}" style="color: ${getAlertColor(alert.type).icon};"></i>
                <div style="flex: 1;">
                    <p style="margin: 0; color: ${getAlertColor(alert.type).text}; font-size: 0.875rem;">${alert.message}</p>
                    <span style="font-size: 0.75rem; color: ${getAlertColor(alert.type).text}; opacity: 0.8;">${alert.time}</span>
                </div>
            </div>
        `).join('');
    }

    // Show modal
    document.getElementById('studentModal').style.display = 'block';
}

// Close student modal
function closeStudentModal() {
    document.getElementById('studentModal').style.display = 'none';
}

// Helper functions
function getDifficultyColor(difficulty) {
    switch (difficulty) {
        case 'Alto':
            return { bg: '#fef2f2', text: '#dc2626' };
        case 'Medio':
            return { bg: '#fffbeb', text: '#d97706' };
        case 'Bajo':
            return { bg: '#f0fdf4', text: '#16a34a' };
        default:
            return { bg: '#f1f5f9', text: '#64748b' };
    }
}

function getAlertColor(type) {
    switch (type) {
        case 'success':
            return { bg: '#f0fdf4', text: '#16a34a', border: '#16a34a', icon: '#16a34a' };
        case 'warning':
            return { bg: '#fffbeb', text: '#d97706', border: '#d97706', icon: '#d97706' };
        case 'info':
            return { bg: '#eff6ff', text: '#2563eb', border: '#2563eb', icon: '#2563eb' };
        default:
            return { bg: '#f1f5f9', text: '#64748b', border: '#64748b', icon: '#64748b' };
    }
}

function getAlertIcon(type) {
    switch (type) {
        case 'success':
            return 'fa-check-circle';
        case 'warning':
            return 'fa-exclamation-triangle';
        case 'info':
            return 'fa-info-circle';
        default:
            return 'fa-info-circle';
    }
}

// Keyboard navigation
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeStudentModal();
    }
});

// Touch support for mobile
let touchStartY = 0;
let touchEndY = 0;

document.addEventListener('touchstart', function(e) {
    touchStartY = e.changedTouches[0].screenY;
});

document.addEventListener('touchend', function(e) {
    touchEndY = e.changedTouches[0].screenY;
    handleSwipe();
});

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartY - touchEndY;
    
    if (Math.abs(diff) > swipeThreshold) {
        // Handle swipe gestures if needed
    }
}

// Debounce function for resize events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Handle window resize
window.addEventListener('resize', debounce(function() {
    if (window.weeklyUsageChart) {
        window.weeklyUsageChart.resize();
        window.weeklyUsageChart.render();
    }
    if (window.wordCloudChart) {
        window.wordCloudChart.resize();
        window.wordCloudChart.render();
    }
}, 250));

// Force chart resize after a short delay to ensure proper rendering
setTimeout(() => {
    if (window.weeklyUsageChart) {
        window.weeklyUsageChart.resize();
    }
    if (window.wordCloudChart) {
        window.wordCloudChart.resize();
    }
}, 500); 

// Generate AI analysis for concepts
function generateAIAnalysis() {
    const concepts = aiAnalysisData.concepts;
    const totalConsultations = concepts.reduce((sum, concept) => sum + concept.count, 0);
    const topConcepts = concepts.slice(0, 2);
    const topPercentage = ((topConcepts[0].count + topConcepts[1].count) / totalConsultations * 100).toFixed(0);
    
    // Find trends and difficulties
    const highDifficultyConcepts = concepts.filter(c => c.difficulty === 'high');
    const trendingUp = concepts.filter(c => c.trend === 'up');
    
    let analysis = `<strong>Análisis de IA:</strong> `;
    
    if (topConcepts.length >= 2) {
        analysis += `Los conceptos de "${topConcepts[0].name}" y "${topConcepts[1].name}" dominan las consultas esta semana, representando el ${topPercentage}% del total. `;
    }
    
    if (highDifficultyConcepts.length > 0) {
        const difficultyNames = highDifficultyConcepts.map(c => c.name).join(' y ');
        analysis += `Esto sugiere que los estudiantes están enfrentando dificultades específicas en ${difficultyNames}. `;
    }
    
    if (trendingUp.length > 0) {
        analysis += `Se observa un aumento en consultas sobre ${trendingUp.map(c => c.name).join(', ')}. `;
    }
    
    analysis += `Recomiendo revisar estos temas en clase y considerar sesiones de refuerzo.`;
    
    return analysis;
}

// Update AI analysis display
function updateAIAnalysis() {
    const analysisElement = document.querySelector('.analysis-content p');
    if (analysisElement) {
        analysisElement.innerHTML = generateAIAnalysis();
    }
} 