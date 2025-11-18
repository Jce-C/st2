// ========================================
// CHART.JS - GRÁFICOS CON NUEVA PALETA
// ========================================

let chartHistograma = null;
let chartPastel = null;
let chartBoxPlot = null;

const CHART_COLORS = {
    primary: '#E8B4BC',
    secondary: '#E8A9A3',
    tertiary: '#D4C89F',
    green: '#B6D7A8',
    pink: '#D9A7B0',
    text: '#5A4A4A',
    grid: 'rgba(90, 74, 74, 0.1)',
    palette: ['#E8B4BC', '#E8A9A3', '#D4C89F', '#A8B89F', '#D8A5AA', '#E8B9A9', '#B6D7A8', '#D9A7B0']
};

function resetCanvas(id) {
    const canvas = document.getElementById(id);
    if (!canvas) return null;

    const parent = canvas.parentNode;
    parent.removeChild(canvas);

    const newCanvas = document.createElement('canvas');
    newCanvas.setAttribute('id', id);
    newCanvas.className = 'chart-canvas';
    parent.appendChild(newCanvas);
    return newCanvas;
}

function generarGraficos(tabla, datosRaw = [], tipoDato = 'cuantitativo') {
    const labels = tabla.map(t => String(t.x));
    const dataFi = tabla.map(t => Number(t.fi));
    const dataPi = tabla.map(t => Number(t.pi));

    try {
        const canvas1 = resetCanvas('mainChart');
        if (canvas1) {
            chartHistograma = new Chart(canvas1.getContext('2d'), {
                type: 'bar',
                data: {
                    labels: labels,
                    datasets: [{
                        label: 'Frecuencia Absoluta',
                        data: dataFi,
                        backgroundColor: CHART_COLORS.primary,
                        borderColor: CHART_COLORS.pink,
                        borderWidth: 2,
                        borderRadius: 6
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: { display: false },
                        tooltip: {
                            backgroundColor: 'rgba(255, 255, 255, 0.9)',
                            titleColor: CHART_COLORS.text,
                            bodyColor: CHART_COLORS.text,
                            borderColor: CHART_COLORS.grid,
                            borderWidth: 1
                        },
                        zoom: {
                            limits: { y: { min: 0 } },
                            pan: { enabled: true, mode: 'xy' },
                            zoom: {
                                wheel: { enabled: true },
                                pinch: { enabled: true },
                                mode: 'xy'
                            }
                        }
                    },
                    scales: {
                        y: {
                            beginAtZero: true,
                            ticks: { color: CHART_COLORS.text },
                            grid: { color: CHART_COLORS.grid }
                        },
                        x: {
                            ticks: { color: CHART_COLORS.text },
                            grid: { color: CHART_COLORS.grid }
                        }
                    }
                }
            });
        }
    } catch (e) { console.warn("Error Histograma:", e); }

    try {
        const canvas2 = resetCanvas('pieChart');
        if (canvas2) {
            const backgroundColors = dataPi.map((_, i) => CHART_COLORS.palette[i % CHART_COLORS.palette.length]);

            chartPastel = new Chart(canvas2.getContext('2d'), {
                type: 'doughnut',
                data: {
                    labels: labels,
                    datasets: [{
                        data: dataPi,
                        backgroundColor: backgroundColors,
                        borderWidth: 2,
                        borderColor: '#ffffff'
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            position: 'bottom',
                            labels: {
                                color: CHART_COLORS.text,
                                padding: 15,
                                font: { size: 11 }
                            }
                        },
                        tooltip: {
                            backgroundColor: 'rgba(255, 255, 255, 0.9)',
                            titleColor: CHART_COLORS.text,
                            bodyColor: CHART_COLORS.text,
                            borderColor: CHART_COLORS.grid,
                            borderWidth: 1
                        }
                    }
                }
            });
        }
    } catch (e) { console.warn("Error Pie Chart:", e); }

    if (tipoDato === 'cuantitativo' && datosRaw.length > 0) {
        try {
            const canvas3 = resetCanvas('boxplot');
            if (canvas3 && typeof Chart.controllers.boxplot !== 'undefined') {
                chartBoxPlot = new Chart(canvas3.getContext('2d'), {
                    type: 'boxplot',
                    data: {
                        labels: ['Distribución'],
                        datasets: [{
                            label: 'Datos',
                            data: [datosRaw],
                            backgroundColor: 'rgba(182, 215, 168, 0.5)',
                            borderColor: CHART_COLORS.green,
                            borderWidth: 2,
                            outlierBackgroundColor: CHART_COLORS.pink,
                            outlierBorderColor: CHART_COLORS.pink
                        }]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        plugins: {
                            legend: { display: false },
                            tooltip: {
                                backgroundColor: 'rgba(255, 255, 255, 0.9)',
                                titleColor: CHART_COLORS.text,
                                bodyColor: CHART_COLORS.text,
                                borderColor: CHART_COLORS.grid,
                                borderWidth: 1
                            }
                        },
                        scales: {
                            y: {
                                ticks: { color: CHART_COLORS.text },
                                grid: { color: CHART_COLORS.grid }
                            },
                            x: {
                                ticks: { color: CHART_COLORS.text },
                                grid: { color: CHART_COLORS.grid }
                            }
                        }
                    }
                });
            }
        } catch (e) { console.warn("Error BoxPlot:", e); }
    } else {
        const canvas3 = document.getElementById('boxplot');
        if (canvas3) {
            const ctx = canvas3.getContext('2d');
            ctx.clearRect(0, 0, canvas3.width, canvas3.height);
            ctx.font = '14px Poppins';
            ctx.fillStyle = CHART_COLORS.text;
            ctx.textAlign = 'center';
            ctx.fillText('No disponible para datos cualitativos', canvas3.width / 2, canvas3.height / 2);
        }
    }
}
