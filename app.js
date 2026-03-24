// 1. VARIABLES
const btnCalcular = document.getElementById('btn-calcular');
const btnWhatsapp = document.getElementById('btn-whatsapp');
const selectModelo = document.getElementById('modelo-auto');
const inputPrecio = document.getElementById('precio-auto');
const inputEntrada = document.getElementById('entrada-auto');
const inputPlazo = document.getElementById('plazo-meses');
const inputTasa = document.getElementById('tasa-interes'); 
const textoResultado = document.getElementById('resultado-cotizacion');

// Lista de precios predeterminados
const listaPrecios = {
    "Arrizo 5 Pro Max": 16990,
    "Tiggo 2 Pro Max": 18490,
    "Tiggo 4 Pro Comfort": 19990,
    "Tiggo 7 Pro Max": 24990
};

// Variables globales
let cuotaGlobal = 0;
let montoGlobal = 0;

// --- NUEVA LÓGICA: ACTUALIZACIÓN AUTOMÁTICA DE PRECIO ---
selectModelo.addEventListener('change', function() {
    const modeloSeleccionado = selectModelo.value;
    
    // Si el modelo existe en nuestra lista, actualizamos el input de precio
    if (listaPrecios[modeloSeleccionado]) {
        inputPrecio.value = listaPrecios[modeloSeleccionado];
    }
});

// 2. EVENTO CALCULAR (Mantenemos tu lógica financiera exacta)
btnCalcular.addEventListener('click', function() {
    const precio = Number(inputPrecio.value);
    const entrada = Number(inputEntrada.value);
    const plazo = Number(inputPlazo.value);
    const tasaAnual = Number(inputTasa.value); 
    const tasaMensual = (tasaAnual / 100) / 12;

    // Cálculo de adicionales (seguro, rastreo, legales, solca)
    const valorSeguro = precio * 0.04;
    const valorRastreo = 788;
    const gastosLegales = 1681;
    const pagoSolca = precio * 0.0045;

    montoGlobal = (precio - entrada) + valorSeguro + valorRastreo + gastosLegales + pagoSolca;

    if (entrada >= precio) {
        textoResultado.innerHTML = "La entrada debe ser menor al precio.";
        textoResultado.style.color = "red";
        btnWhatsapp.style.display = 'none';
        return;
    } 
    
    if (plazo <= 0) {
        textoResultado.innerHTML = "El plazo debe ser mínimo 1 mes.";
        textoResultado.style.color = "red";
        btnWhatsapp.style.display = 'none';
        return;
    }

    if (tasaAnual > 0) {
        cuotaGlobal = (montoGlobal * (tasaMensual * Math.pow(1 + tasaMensual, plazo))) / 
                      (Math.pow(1 + tasaMensual, plazo) - 1);
    } else {
        cuotaGlobal = montoGlobal / plazo;
    }

    const cuotaFinal = cuotaGlobal.toFixed(2);
    
    textoResultado.innerHTML = `
        Saldo total a financiar: $${montoGlobal.toLocaleString('en-US', {minimumFractionDigits: 2})} <br> 
        Cuota mensual: $${cuotaFinal} <br>
        <small style="font-size: 13px; color: #888; display: block; margin-top: 10px;">
            * Incluye seguro, rastreo, gastos legales y Solca
        </small>
    `;
    
    if (cuotaGlobal <= 350) {
        textoResultado.style.color = "#2ecc71"; 
    } else if (cuotaGlobal <= 600) {
        textoResultado.style.color = "#f39c12"; 
    } else {
        textoResultado.style.color = "#e74c3c"; 
    }
    
    btnWhatsapp.style.display = 'block';
});

// 3. EVENTO WHATSAPP
btnWhatsapp.addEventListener('click', function() {
    const modelo = selectModelo.value;
    const precio = inputPrecio.value;
    const plazo = inputPlazo.value;
    const tasa = inputTasa.value;
    const miTelefono = "593963829134"; 
    
    const mensaje = `Hola Humberto! 👋%0A` + 
                    `Me interesa el *${modelo}*.%0A%0A` + 
                    `*Precio:* $${precio}%0A` + 
                    `*Entrada:* $${inputEntrada.value}%0A` + 
                    `*Plazo:* ${plazo} meses%0A` + 
                    `*Tasa:* ${tasa}%25%0A` +
                    `*Cuota mensual:* $${cuotaGlobal.toFixed(2)}%0A` +
                    `_(Incluye seguro, rastreo, gastos legales y Solca)_%0A%0A` + 
                    `¿Me podrías ayudar con los requisitos?`;

    window.open(`https://wa.me/${miTelefono}?text=${mensaje}`, '_blank');
});