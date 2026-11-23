const brazilianButton = document.getElementById("brazilian");
const foreignerButton = document.getElementById("foreigner");

const cpfInput = document.getElementById("cpf");

brazilianButton.addEventListener("click", () => {

    brazilianButton.classList.add("active");
    foreignerButton.classList.remove("active");

});

foreignerButton.addEventListener("click", () => {

    foreignerButton.classList.add("active");
    brazilianButton.classList.remove("active");

});