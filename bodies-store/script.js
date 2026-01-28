// 📲 FUNCIÓN PARA ENVIAR A WHATSAPP
// 👉 Esta función se ejecuta cuando la usuaria presiona "Comprar"
function comprarWhatsApp(nombreProducto, idTalla) {

    // Capturamos la talla seleccionada
    const talla = document.getElementById(idTalla).value;

    // Validamos que haya seleccionado una talla
    if (talla === "") {
        alert("Por favor selecciona una talla 💖");
        return;
    }

    // 👉 CAMBIA ESTE NÚMERO POR TU WHATSAPP
    const numeroWhatsApp = "573118037346";

    // Mensaje que llegará al asesor
    const mensaje = `Hola 💕 Estoy interesada en el ${nombreProducto} en talla ${talla}`;

    // Codificamos el mensaje para URL
    const url = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensaje)}`;

    // Abrimos WhatsApp
    window.open(url, "_blank");
}
