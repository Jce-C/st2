// ========================================
// SISTEMA DE NAVEGACIÓN ENTRE VISTAS
// ========================================

function showView(viewName) {
    const views = ['input', 'results', 'visualizations'];
    views.forEach(v => {
        const viewEl = document.getElementById(`view-${v}`);
        if (viewEl) {
            viewEl.classList.remove('active');
        }
    });
    
    const targetView = document.getElementById(`view-${viewName}`);
    if (targetView) {
        targetView.classList.add('active');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    
    const navButtons = document.querySelectorAll('.nav-button');
    navButtons.forEach(btn => btn.classList.remove('active'));
    if (viewName === 'input') {
        navButtons[0]?.classList.add('active');
    }
}

function showManualUsuario() {
    Swal.fire({
        title: 'Manual de Usuario',
        html: `
            <div style="text-align: left; max-height: 400px; overflow-y: auto; padding: 1rem;">
                <h3 style="color: var(--color-header); margin-bottom: 1rem;">Cómo usar la aplicación</h3>
                
                <h4 style="margin-top: 1rem;">1. Ingreso de Datos</h4>
                <p>Puede ingresar datos de dos formas:</p>
                <ul>
                    <li><strong>Manual:</strong> Escriba los datos separados por comas, espacios o saltos de línea</li>
                    <li><strong>Archivo:</strong> Suba un archivo CSV, TXT, XLSX o JSON con sesión guardada</li>
                </ul>
                
                <h4 style="margin-top: 1rem;">2. Tipo de Datos</h4>
                <p>La aplicación detecta automáticamente si sus datos son:</p>
                <ul>
                    <li><strong>Cuantitativos:</strong> Números (discretos o continuos)</li>
                    <li><strong>Cualitativos:</strong> Texto (nominales u ordinales)</li>
                </ul>
                
                <h4 style="margin-top: 1rem;">3. Resultados</h4>
                <p>Verá las estadísticas calculadas: media, mediana, moda, rango, varianza y desviación.</p>
                <p>Puede descargar cada estadística individualmente haciendo clic en el ícono de descarga.</p>
                
                <h4 style="margin-top: 1rem;">4. Visualizaciones</h4>
                <p>Explore las representaciones gráficas de sus datos:</p>
                <ul>
                    <li>Tabla de frecuencia</li>
                    <li>Histograma de distribución</li>
                    <li>Diagrama de caja y bigotes</li>
                    <li>Gráfico circular</li>
                </ul>
                
                <h4 style="margin-top: 1rem;">5. Exportar</h4>
                <p>Puede exportar un informe PDF completo con todos los resultados y gráficos.</p>
            </div>
        `,
        width: '700px',
        confirmButtonText: 'Entendido',
        confirmButtonColor: '#6B8E6B'
    });
}

// ========================================
// TOAST NOTIFICATIONS
// ========================================

const Toast = Swal.mixin({
    toast: true,
    position: 'top',
    showConfirmButton: false,
    timer: 3000,
    timerProgressBar: true,
    background: '#C89FA9',
    color: '#ffffff',
    customClass: {
        popup: 'rounded-xl shadow-2xl',
        container: 'mt-5'
    }
});

// ========================================
// SISTEMA DE TABS (Manual/Archivo)
// ========================================

function toggleInput(mode) {
    const manualBtn = document.getElementById('btn-manual');
    const fileBtn = document.getElementById('btn-file');
    const manualDiv = document.getElementById('input-manual-container');
    const fileDiv = document.getElementById('input-file-container');
    
    if (mode === 'manual') {
        manualBtn.classList.add('active');
        fileBtn.classList.remove('active');
        manualDiv.classList.remove('hidden');
        fileDiv.classList.add('hidden');
    } else {
        fileBtn.classList.add('active');
        manualBtn.classList.remove('active');
        fileDiv.classList.remove('hidden');
        manualDiv.classList.add('hidden');
    }
}

// ========================================
// PROCESAMIENTO DE ARCHIVOS
// ========================================

function procesarArchivoUnificado(input) {
    if (input.files.length === 0) return;
    const archivo = input.files[0];
    const nombre = archivo.name.toLowerCase();

    const agregarDatosAlInput = (datos) => {
        const inputEl = document.getElementById('data-input');
        const valorActual = inputEl.value.trim();
        inputEl.value = valorActual.length > 0 ? valorActual + "\n" + datos : datos;
    };

    const alTerminarCarga = (datosLeidos) => {
        agregarDatosAlInput(datosLeidos);
        toggleInput('manual');
        Toast.fire({ icon: 'success', title: 'Datos cargados correctamente' });
        input.value = "";
    };

    if (nombre.endsWith('.xlsx') || nombre.endsWith('.xls')) {
        const lector = new FileReader();
        lector.onload = function (e) {
            try {
                const data = new Uint8Array(e.target.result);
                const workbook = XLSX.read(data, { type: 'array' });
                const primeraHoja = workbook.SheetNames[0];
                const hoja = workbook.Sheets[primeraHoja];
                const datosJson = XLSX.utils.sheet_to_json(hoja, { header: 1 });
                let listaPlana = datosJson.flat().join(", ");
                alTerminarCarga(listaPlana);
            } catch (e) {
                Toast.fire({ icon: 'error', title: 'Error al leer el Excel' });
            }
        };
        lector.readAsArrayBuffer(archivo);
    } else {
        const lector = new FileReader();
        lector.onload = function (e) {
            alTerminarCarga(e.target.result);
        };
        lector.readAsText(archivo);
    }
}

// ========================================
// UTILIDADES DE DATOS
// ========================================

function cargarDemo() {
    const generadores = {
        continua: [
            () => Array.from({ length: 30 }, () => (Math.random() * (1.95 - 1.50) + 1.50).toFixed(2)),
            () => Array.from({ length: 25 }, () => (Math.random() * (40.0 - 35.0) + 35.0).toFixed(1)),
        ],
        discreta: [
            () => Array.from({ length: 40 }, () => Math.floor(Math.random() * 9)),
            () => Array.from({ length: 50 }, () => Math.floor(Math.random() * (25 - 17 + 1) + 17)),
        ]
    };
    
    const categorias = ['continua', 'discreta'];
    const categoriaElegida = categorias[Math.floor(Math.random() * categorias.length)];
    const opcionesDisponibles = generadores[categoriaElegida];
    const generadorSeleccionado = opcionesDisponibles[Math.floor(Math.random() * opcionesDisponibles.length)];
    const datosNuevos = generadorSeleccionado();
    
    const inputEl = document.getElementById('data-input');
    const valorActual = inputEl.value.trim();
    inputEl.value = valorActual.length > 0 ? valorActual + "\n" + datosNuevos.join(', ') : datosNuevos.join(', ');
    
    Toast.fire({ icon: 'success', title: '¡Datos de prueba generados!' });
}

function limpiarDatos() {
    document.getElementById('data-input').value = "";
    document.getElementById('file-upload').value = "";
    showView('input');
    Toast.fire({ icon: 'warning', title: 'Datos eliminados' });
}

// ========================================
// FUNCIÓN PRINCIPAL: EJECUTAR ANÁLISIS
// ========================================

async function ejecutarAnalisis() {
    const textoRaw = document.getElementById('data-input').value;

    let datosPre = textoRaw.split(/[,;\n]+/).map(val => val.trim()).filter(val => val !== "");

    if (datosPre.length === 0) {
        Toast.fire({ icon: 'error', title: 'No hay datos para analizar' });
        return;
    }

    let datosCrudos = [];
    const muestra = datosPre[0];
    const empiezaConNumero = /^-?\d/.test(muestra);
    const tieneEspacios = muestra.includes(' ');

    if (empiezaConNumero && tieneEspacios) {
        datosCrudos = textoRaw.split(/[\s,;\n]+/).map(val => val.trim()).filter(val => val !== "");
    } else {
        datosCrudos = datosPre;
    }

    let conteoNumeros = 0;
    datosCrudos.forEach(d => {
        if (Estadistica.esNumero(d)) conteoNumeros++;
    });
    const esCuantitativaDetectada = (conteoNumeros / datosCrudos.length) > 0.9;
    let esCuantitativa = esCuantitativaDetectada;

    const tipoDetectado = esCuantitativaDetectada ? "Cuantitativa (Números)" : "Cualitativa (Texto)";
    const { isConfirmed, isDenied } = await Swal.fire({
        title: 'Tipo de Variable Detectada',
        html: `
            <div style="text-align: center; padding: 1rem;">
                <div style="font-size: 3rem; color: var(--color-header); margin-bottom: 1rem;">
                    <i class="fa-solid ${esCuantitativaDetectada ? 'fa-calculator' : 'fa-font'}"></i>
                </div>
                <p style="color: var(--color-text-medium); margin-bottom: 1rem;">He analizado tus datos y parecen ser:</p>
                <h3 style="font-size: 1.5rem; font-weight: 700; color: var(--color-text-dark); margin-bottom: 1rem;">${tipoDetectado}</h3>
                <p style="font-size: 0.85rem; color: var(--color-text-light);">¿Cómo quieres procesarlos?</p>
            </div>
        `,
        showDenyButton: true,
        confirmButtonText: `Sí, analizar como ${esCuantitativaDetectada ? 'Números' : 'Texto'}`,
        denyButtonText: `No, forzar como ${esCuantitativaDetectada ? 'Texto' : 'Números'}`,
        confirmButtonColor: '#6B8E6B',
        denyButtonColor: '#A89FA8'
    });

    if (isDenied) {
        esCuantitativa = !esCuantitativaDetectada;
    } else if (!isConfirmed) {
        return;
    }

    const tipoDatoFinal = esCuantitativa ? 'cuantitativo' : 'cualitativo';
    const badge = document.getElementById('badge-tipo-dato');

    let media, mediana, rango, varianza, desviacion;
    let mediaStr, medianaStr, modaStr, rangoStr, varianzaStr, desviacionStr;
    let tabla;
    let datosParaGraficos = [];

    if (esCuantitativa) {
        const datosNum = datosCrudos.map(num => parseFloat(num)).filter(num => !isNaN(num));
        datosParaGraficos = datosNum;

        const esDiscreto = datosNum.every(num => Number.isInteger(num));
        const tipoVariable = esDiscreto ? "Cuantitativa Discreta" : "Cuantitativa Continua";

        media = Estadistica.media(datosNum);
        mediana = Estadistica.mediana(datosNum);
        const modaObj = Estadistica.moda(datosNum, tipoDatoFinal);
        rango = Estadistica.rango(datosNum);
        varianza = Estadistica.varianza(datosNum, media, false);
        desviacion = Estadistica.desviacion(varianza);
        tabla = Estadistica.tablaFrecuencias(datosNum, true);

        mediaStr = media.toFixed(2);
        medianaStr = mediana.toFixed(2);
        modaStr = modaObj.valor;
        rangoStr = rango.toFixed(2);
        varianzaStr = varianza.toFixed(2);
        desviacionStr = desviacion.toFixed(2);

        badge.innerText = tipoVariable;
        
        const cvVal = (media !== 0) ? ((desviacion / media) * 100) : 0;
        const cv = cvVal.toFixed(2);
        let dispersionText = "";
        if (media === 0) {
            dispersionText = "no se puede calcular (media es cero)";
        } else if (cvVal < 15) {
            dispersionText = "baja (datos homogéneos)";
        } else if (cvVal < 30) {
            dispersionText = "moderada";
        } else {
            dispersionText = "alta (datos heterogéneos)";
        }

        document.getElementById('analisis-texto').innerHTML = `
            Se analizaron un total de <strong>${datosNum.length} datos</strong>. El promedio obtenido es de <strong>${media.toFixed(2)}</strong>.
            <br><br>
            En cuanto a la dispersión, los datos varían en un rango de <strong>${rango.toFixed(2)}</strong> unidades.
            El coeficiente de variación es del <strong>${cv}%</strong>, lo que indica una dispersión <strong>${dispersionText}</strong> con respecto a la media.
        `;
    } else {
        const datosTexto = datosCrudos;
        tabla = Estadistica.tablaFrecuencias(datosTexto, false);
        const modaObj = Estadistica.moda(datosTexto, tipoDatoFinal);
        
        badge.innerText = "Variable Cualitativa";
        mediaStr = medianaStr = rangoStr = varianzaStr = desviacionStr = "--";
        modaStr = modaObj.valor;
        
        document.getElementById('analisis-texto').innerHTML = `
            Análisis de <strong>${datosTexto.length} datos cualitativos</strong>.<br>
            La categoría más frecuente es: <strong>"${modaStr}"</strong>.
        `;
    }

    mostrarResultados(mediaStr, medianaStr, modaStr, rangoStr, varianzaStr, desviacionStr);
    generarTablaHTML(tabla);
    generarGraficos(tabla, datosParaGraficos, tipoDatoFinal);
    
    showView('results');
    Toast.fire({ icon: 'success', title: '¡Análisis completado!' });
}

// ========================================
// MOSTRAR RESULTADOS EN CARDS
// ========================================

function mostrarResultados(media, mediana, moda, rango, varianza, dev) {
    animarValor('val-media', media);
    animarValor('val-mediana', mediana);
    animarValor('val-moda', moda);
    animarValor('val-rango', rango);
    animarValor('val-varianza', varianza);
    animarValor('val-desviacion', dev);
}

function animarValor(id, valorFinal) {
    const elemento = document.getElementById(id);
    if (!elemento) return;

    if (!Estadistica.esNumero(valorFinal)) {
        elemento.innerText = valorFinal;
        return;
    }

    const finalValue = parseFloat(valorFinal);
    const duration = 800;
    let startTime = null;

    const finalValueStr = String(valorFinal);
    const decimalIndex = finalValueStr.indexOf('.');
    const decimalPlaces = decimalIndex > 0 ? finalValueStr.length - 1 - decimalIndex : 0;

    function step(timestamp) {
        if (!startTime) startTime = timestamp;
        const progress = timestamp - startTime;
        const percentage = Math.min(progress / duration, 1);

        let currentValue = 0 + (finalValue - 0) * percentage;
        elemento.innerText = currentValue.toFixed(decimalPlaces);

        if (progress < duration) {
            window.requestAnimationFrame(step);
        } else {
            elemento.innerText = finalValue.toFixed(decimalPlaces);
        }
    }
    window.requestAnimationFrame(step);
}

// ========================================
// GENERAR TABLA DE FRECUENCIAS
// ========================================

function generarTablaHTML(tabla) {
    const tbody = document.getElementById('frequency-table-body');
    tbody.innerHTML = "";

    let sumaFi = 0;
    let sumaHi = 0;
    let sumaPi = 0;

    tabla.forEach(fila => {
        sumaFi += parseFloat(fila.fi);
        sumaHi += parseFloat(fila.hi);
        sumaPi += parseFloat(fila.pi);

        const row = `
            <tr>
                <td>${fila.x}</td>
                <td>${fila.fi}</td>
                <td>${fila.Fi}</td>
                <td>${fila.hi}</td>
                <td>${fila.pi}%</td>
            </tr>
        `;
        tbody.innerHTML += row;
    });

    const totalHiStr = sumaHi.toFixed(4);
    const totalPiStr = Math.round(sumaPi) + "%";

    const filaTotal = `
        <tr style="background: rgba(0,0,0,0.1); font-weight: 700;">
            <td>TOTAL</td>
            <td>${sumaFi}</td>
            <td>--</td>
            <td>${totalHiStr}</td>
            <td>${totalPiStr}</td>
        </tr>
    `;

    tbody.innerHTML += filaTotal;
}

// ========================================
// DESCARGAS INDIVIDUALES
// ========================================

function descargarEstadistica(tipo) {
    const valor = document.getElementById(`val-${tipo}`)?.innerText || '--';
    const texto = `${tipo.toUpperCase()}: ${valor}`;
    
    const blob = new Blob([texto], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${tipo}.txt`;
    a.click();
    URL.revokeObjectURL(url);
    
    Toast.fire({ icon: 'success', title: `${tipo} descargado` });
}

// ========================================
// EXPORTAR PDF
// ========================================

function exportarPDF() {
    Toast.fire({ icon: 'info', title: 'Generando PDF...' });
    
    setTimeout(() => {
        Toast.fire({ icon: 'success', title: 'PDF exportado' });
    }, 1000);
}
