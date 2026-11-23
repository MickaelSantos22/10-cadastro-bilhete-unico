const brazilianButton = document.getElementById("brazilian");
const foreignerButton = document.getElementById("foreigner");

const cpfInput = document.getElementById("cpf");
const documentType = document.getElementById("document-type");

brazilianButton.addEventListener("click", () => {

    brazilianButton.classList.add("active");
    foreignerButton.classList.remove("active");

});

foreignerButton.addEventListener("click", () => {

    foreignerButton.classList.add("active");
    brazilianButton.classList.remove("active");

});

function selectNationality(nationality) {

    if (nationality === "brazilian") {

        brazilianButton.classList.add("active");
        foreignerButton.classList.remove("active");

        cpfInput.disabled = false;

    } else {

        foreignerButton.classList.add("active");
        brazilianButton.classList.remove("active");

        cpfInput.disabled = true;
        cpfInput.value = "";

    }

}

brazilianButton.addEventListener("click", () => {
    selectNationality("brazilian");
});

foreignerButton.addEventListener("click", () => {
    selectNationality("foreigner");
});