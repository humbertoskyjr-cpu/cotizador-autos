// 1. VARIABLES
const btnCalcular = document.getElementById('btn-calcular');
const btnWhatsapp = document.getElementById('btn-whatsapp');
const selectModelo = document.getElementById('modelo-auto');
const inputPrecio = document.getElementById('precio-auto');
const inputEntrada = document.getElementById('entrada-auto');
const inputPlazo = document.getElementById('plazo-meses');
const textoResultado = document.getElementById('resultado-cotizacion');

// Variables globales para que el botón de WhatsApp pueda leer los resultados
let cuotaGlobal = 0;
let montoGlobal = 0;

// 2. EVENTO CALCULAR
btnCalcular.addEventListener('click', function() {
    const precio = Number(inputPrecio.value);
    const entrada = Number(inputEntrada.value);
    const plazo = Number(inputPlazo.value);
    const tasaAnual = 15;
    const tasaMensual = (tasaAnual / 100) / 12;

    montoGlobal = precio - entrada;
    cuotaGlobal = (montoGlobal * (tasaMensual * Math.pow(1 + tasaMensual, plazo))) / 
                  (Math.pow(1 + tasaMensual, plazo) - 1);

    if (entrada >= precio) {
        textoResultado.innerHTML = "La entrada debe ser menor al precio.";
        textoResultado.style.color = "red";
        btnWhatsapp.style.display = 'none';
    } else if (plazo <= 0) {
        textoResultado.innerHTML = "El plazo debe ser mínimo 1 mes.";
        textoResultado.style.color = "red";
        btnWhatsapp.style.display = 'none';
    } else {
        const cuotaFinal = cuotaGlobal.toFixed(2);
        textoResultado.innerHTML = `Saldo a financiar: $${montoGlobal.toLocaleString()} <br> 
                                    Cuota mensual: $${cuotaFinal}`;
        
        // Semáforo de riesgo
        textoResultado.style.color = cuotaGlobal <= 350 ? "#2ecc71" : (cuotaGlobal <= 600 ? "#f39c12" : "#e74c3c");
        
        // Mostramos el botón de WhatsApp
        btnWhatsapp.style.display = 'block';
    }
});

// 3. EVENTO WHATSAPP
btnWhatsapp.addEventListener('click', function() {
    const modelo = selectModelo.value;
    const precio = inputPrecio.value;
    const plazo = inputPlazo.value;
    
    // Pon tu número aquí (formato: 593 + número sin el 0 inicial)
    const miTelefono = "593963829134"; 
    
    const mensaje = `Hola Humberto! 👋%0A` + 
                    `Me interesa el *${modelo}*.%0A%0A` + 
                    `*Precio:* $${precio}%0A` + 
                    `*Entrada:* $${inputEntrada.value}%0A` + 
                    `*Plazo:* ${plazo} meses%0A` + 
                    `*Cuota mensual estimada:* $${cuotaGlobal.toFixed(2)}%0A%0A` + 
                    `¿Me podrías dar más información sobre la disponibilidad?`;

    window.open(`https://wa.me/${miTelefono}?text=${mensaje}`, '_blank');
});