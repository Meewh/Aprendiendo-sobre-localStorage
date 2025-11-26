document.addEventListener("DOMContentLoaded", () => {
    const spanData = document.getElementById("data");
    const storedData = localStorage.getItem("datoUsuario");
    spanData.textContent = storedData || "(no hay datos guardados)";
});
