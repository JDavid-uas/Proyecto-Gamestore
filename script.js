// ABRIR MODALES
document.getElementById("btnLogin").onclick = () => {
    document.getElementById("modalLogin").style.display = "flex";
};

document.getElementById("btnRegister").onclick = () => {
    document.getElementById("modalRegister").style.display = "flex";
};

// CERRAR MODALES
function cerrarModal(id) {
    document.getElementById(id).style.display = "none";
}

// BASE DE DATOS FAKE (JSON)
let usuarios = [];

// REGISTRO 
function registrarUsuario() {
    let user = document.getElementById("regUser").value;
    let email = document.getElementById("regEmail").value;
    let pass = document.getElementById("regPass").value;

    if (user === "" || email === "" || pass === "") {
        alert("Completa todos los campos");
        return;
    }

    let nuevo = { usuario: user, email: email, pass: pass };
    usuarios.push(nuevo);

    alert("Usuario registrado con éxito");

    cerrarModal("modalRegister");
}

// LOGIN 
function iniciarSesion() {
    let user = document.getElementById("loginUser").value;
    let pass = document.getElementById("loginPass").value;

    let encontrado = usuarios.find(u => u.usuario === user && u.pass === pass);

    if (encontrado) {
        alert("Bienvenido " + user);
        cerrarModal("modalLogin");
    } else {
        alert("Datos incorrectos");
    }
}

// CARRITO 
let contador = 0;

function agregarAlCarrito() {
    contador++;
    document.getElementById("contadorCarrito").innerText = contador;
}

// AJAX SIMULADO (JSON) 
function cargarProductos() {
    fetch("productos.json") // ejemplo
        .then(res => res.json())
        .then(data => console.log("Productos cargados:", data));
}

