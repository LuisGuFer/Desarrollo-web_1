const formulario = document.getElementById("formulario");
const toggle = document.getElementById("menu-toggle");
const nav = document.getElementById("nav");

const inputTelefono = document.querySelector('input[name="telefono"]');

inputTelefono.addEventListener("input", () => {
    inputTelefono.value = inputTelefono.value.replace(/[^0-9]/g, "");
});

inputTelefono.addEventListener("keypress", (e) => {
    if (!/[0-9]/.test(e.key)) {
        e.preventDefault();
    }
});

formulario.addEventListener("submit", function (e) {

    let nombre = document.getElementById("nombre").value.trim();
    let errorNombre = document.getElementById("errorNombre");
    let telefono = inputTelefono.value.trim();

    errorNombre.textContent = "";

    let regexNombre = /^[A-Za-zÁÉÍÓÚáéíóúñÑ\s]{3,}$/;
    let regexTelefono = /^[0-9]{7,15}$/;

    if (!regexNombre.test(nombre)) {
        e.preventDefault();
        errorNombre.textContent = "Nombre inválido (mínimo 3 letras)";
    } else if (!regexTelefono.test(telefono)) {
        e.preventDefault();
        alert("Teléfono inválido (solo números, mínimo 7 dígitos)");
    } else {
        alert("Formulario enviado correctamente");
    }

});




toggle.addEventListener("click", () => {
    nav.classList.toggle("active");
});


const themeBtn = document.getElementById("themeToggle");

themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        themeBtn.textContent = "☀️";
    } else {
        themeBtn.textContent = "🌙";
    }
});