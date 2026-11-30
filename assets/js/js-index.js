function whatsapo() {
    var mql = window.matchMedia("screen and (max-width: 450px)");
    var msn2 = "necesito información";
    if (mql.matches) {
        window.open("https://api.whatsapp.com/send?phone=+593960489003&text=Hola quisiera más información sobre,%20", '_blank');
    } else {
        window.open("https://web.whatsapp.com/send?phone=+593960489003&text=Hola  quisiera más información sobre,%20", '_blank');
    }
}

function abrirModal() {
    document.getElementById("modalSimulador").style.display = "block";
    calcularcredito();
}

function cerrarModal() {
    document.getElementById("modalSimulador").style.display = "none";
}

// Cerrar si hace clic fuera del modal
window.onclick = function (event) {
    const modal = document.getElementById("modalSimulador");
    if (event.target === modal) {
        modal.style.display = "none";
    }
}

function calcularcredito() {
    // Mostrar carga
    document.getElementById('resultado').innerHTML = '<div class="text-center p-2"><i class="fa-solid fa-circle-notch fa-spin text-white/70 text-xl mb-2"></i><p class="text-[11px] text-white/70 font-medium">Calculando tu cuota...</p></div>';
    // Obtener los datos del formulario
    const formulario = document.getElementById('formularioCredito');
    const formData = new FormData(formulario);
    // Enviar datos por POST usando Fetch API
    fetch('cn/cn-credito.php', {
        method: 'POST',
        body: formData
    })
            .then(response => {
                if (!response.ok) {
                    throw new Error('Error en la respuesta del servidor');
                }
                return response.text();
            })
            .then(data => {
                // Mostrar resultados
                document.getElementById('resultado').innerHTML = data;
            })
            .catch(error => {
                document.getElementById('resultado').innerHTML =
                        `<div class="w-full bg-white rounded-2xl p-5 text-left"><p class="text-xs font-bold text-red-600">No se pudo calcular tu cuota. Intenta de nuevo en unos segundos.</p></div>`;
            });
}

function enviarContacto() {
    // Obtener los datos del formulario
    const formulario = document.getElementById('formularioContacto');
    const formData = new FormData(formulario);
    // Enviar datos por POST usando Fetch API
    fetch('cn/cn-formulario.php', {
        method: 'POST',
        body: formData
    })
            .then(response => {
                if (!response.ok) {
                    throw new Error('Error en la respuesta del servidor');
                }
                return response.text();
            })
            .then(data => {
                const resultado = document.getElementById('resultado');
                const fueExitoso = data.indexOf('edffed') !== -1;

                if (fueExitoso) {
                    resultado.innerHTML =
                            `<div style="margin-top:20px;background:#edffed;border:2px solid #4caf50;border-radius:10px;padding:16px 18px;display:flex;align-items:center;gap:12px;">
                                <i class="fa-solid fa-circle-check" style="color:#2e7d32;font-size:22px;"></i>
                                <div>
                                    <p style="margin:0;font-weight:800;color:#1b5e20;">¡Enviado correctamente!</p>
                                    <p style="margin:2px 0 0;color:#2e7d32;font-size:13px;">En la brevedad de lo posible uno de nuestros asesores responderá a tu mensaje.</p>
                                </div>
                            </div>`;
                    formulario.reset();
                } else {
                    resultado.innerHTML = data;
                }

                resultado.scrollIntoView({ behavior: 'smooth', block: 'center' });
            })
            .catch(error => {
                document.getElementById('resultado').innerHTML =
                        `<div class="error">Error al procesar la solicitud: ${error.message}</div>`;
            });
}