document.addEventListener("DOMContentLoaded", () => {
    const input = document.getElementById("inputText");
    const button = document.getElementById("buttonText");
    button.addEventListener("click", () => {
        const text = input.value;
        localStorage.setItem("datoUsuario", text);
        input.value = "";
    });
});
