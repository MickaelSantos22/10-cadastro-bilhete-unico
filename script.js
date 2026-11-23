const brazilianButton = document.getElementById("brazilian");
const foreignerButton = document.getElementById("foreigner");

const documentType = document.getElementById("document-type");

foreignerButton.addEventListener("click", function () {
    brazilianButton.classList.remove("active");
    foreignerButton.classList.add("active");

    documentType.innerHTML = `
        <option value="rne">RNE/RNM</option>
        <option value="passport">Passaporte</option>
    `;
});

brazilianButton.addEventListener("click", function () {
    foreignerButton.classList.remove("active");
    brazilianButton.classList.add("active");

    documentType.innerHTML = `
        <option value="rg">RG</option>
        <option value="cin">CIN</option>
        <option value="certidao">Certidão</option>
    `;
});