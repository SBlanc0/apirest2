const apiURL = 'https://api-colombia.com/api/v1/TouristicAttraction';

async function cargarDatos() {
    try {
        const res = await fetch(apiURL);
        const atracciones = await res.json();
        
        const loader = document.getElementById('loader');
        if (loader) loader.style.display = 'none';
        
        generarGrafica(atracciones);
    } catch (error) {
        const loader = document.getElementById('loader');
        if (loader) loader.innerText = 'Error al conectar con el servidor de turismo';
        console.error(error);
    }
}

function generarGrafica(datos) {
    // Agrupamos la cantidad de atracciones por ciudad (city.name)
    const ciudades = {};
    datos.forEach(item => {
        const nombreCiudad = item.city ? item.city.name : 'Otra';
        ciudades[nombreCiudad] = (ciudades[nombreCiudad] || 0) + 1;
    });

    // Convertimos a array para ordenar por los que tienen mas atracciones
    const sorted = Object.entries(ciudades)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 15); // Tomamos las top 15 ciudades

    const xData = sorted.map(e => e[0]);
    const yData = sorted.map(e => e[1]);

    const trace = {
        x: xData,
        y: yData,
        type: 'bar',
        marker: {
            color: '#10b981',
            line: { width: 0 }
        },
        hoverinfo: 'y'
    };

    const layout = {
        margin: { t: 20, b: 100, l: 50, r: 20 },
        font: { family: 'Segoe UI, sans-serif', color: '#64748b' },
        paper_bgcolor: 'rgba(0,0,0,0)',
        plot_bgcolor: 'rgba(0,0,0,0)',
        xaxis: {
            tickangle: -45,
            showgrid: false
        },
        yaxis: {
            gridcolor: '#f1f5f9'
        }
    };

    const opciones = {
        responsive: true, 
        displayModeBar: false
    };

    Plotly.newPlot('plot-area', [trace], layout, opciones);
}

// Iniciar proceso
cargarDatos();