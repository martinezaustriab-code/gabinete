// Abrir y cerrar menú hamburguesa en celular
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("activo");
});

function cerrarMenu() {
    navMenu.classList.remove("activo");
}

// Abrir foto en pantalla completa al tocar la tarjeta
function abrirModal(tarjeta) {
    const img = tarjeta.querySelector("img");
    const modal = document.getElementById("miModal");
    const modalImg = document.getElementById("imgAmpliada");
    const captionText = document.getElementById("caption");

    modal.style.display = "flex";
    modalImg.src = img.src;
    captionText.innerHTML = img.alt;
}

function cerrarModal() {
    document.getElementById("miModal").style.display = "none";
}