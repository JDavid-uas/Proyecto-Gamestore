// script.js

// Obtener el carrito guardado en localStorage o inicializarlo como vacío
let carrito = JSON.parse(localStorage.getItem('carrito')) || [];


// --- LÓGICA DE CARRITO (Compartida con comprar.html) ---

function actualizarContadorCarrito() {
    const contadorElemento = document.getElementById('contadorCarrito');
    if (contadorElemento) {
        // Suma la cantidad de todos los productos en el carrito
        const totalItems = carrito.reduce((sum, item) => sum + item.cantidad, 0);
        contadorElemento.textContent = totalItems;
    }
}

// Nota: La función 'agregarAlCarrito' debe estar en script.js o cargada en comprar.html 
// para manejar los botones de producto. Aquí solo gestionamos el contador.


// --- LÓGICA DE MODALES ---

function abrirModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'block';
    }
}

function cerrarModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'none';
    }
}

// Funciones de ejemplo para Iniciar Sesión/Registro
function iniciarSesion() {
    console.log("Intento de Iniciar Sesión...");
    // Aquí iría la lógica real de autenticación
    cerrarModal('modalLogin');
    alert("Iniciando Sesión... (Lógica real no implementada)");
}

function registrarUsuario() {
    console.log("Intento de Registrar Usuario...");
    // Aquí iría la lógica real de registro
    cerrarModal('modalRegister');
    alert("Registro exitoso! (Lógica real no implementada)");
}


// --- INICIALIZACIÓN ---

document.addEventListener('DOMContentLoaded', () => {
    // Asignar listeners a los botones de Login/Register
    const btnLogin = document.getElementById('btnLogin');
    const btnRegister = document.getElementById('btnRegister');

    if (btnLogin) {
        btnLogin.addEventListener('click', () => abrirModal('modalLogin'));
    }
    if (btnRegister) {
        btnRegister.addEventListener('click', () => abrirModal('modalRegister'));
    }
    
    // Actualiza el contador del carrito al cargar la página
    actualizarContadorCarrito(); 

    // Hace las funciones disponibles globalmente para los "onclick" de HTML
    window.iniciarSesion = iniciarSesion;
    window.registrarUsuario = registrarUsuario;
    window.cerrarModal = cerrarModal;
});