const brazilianButton = document.getElementById("brazilian");
const foreignerButton = document.getElementById("foreigner");

const documentType = document.getElementById("document-type");

const documentDigitField = document.getElementById("document-digit-field");
const issuingAgencyField = document.getElementById("issuing-agency-field");
const issuingStateField = document.getElementById("issuing-state-field");
const issueDateField = document.getElementById("issue-date-field");

function updateDocumentFields() {
    const selectedDocument = documentType.value;

    const showDocumentDetails =
        selectedDocument === "rg" || selectedDocument === "rne";

    documentDigitField.hidden = !showDocumentDetails;
    issuingAgencyField.hidden = !showDocumentDetails;
    issuingStateField.hidden = !showDocumentDetails;

    issueDateField.hidden = selectedDocument === "certidao";
}

foreignerButton.addEventListener("click", function () {
    brazilianButton.classList.remove("active");
    foreignerButton.classList.add("active");

    documentType.innerHTML = `
        <option value="rne">RNE/RNM</option>
        <option value="passport">Passaporte</option>
    `;

    updateDocumentFields();
});

brazilianButton.addEventListener("click", function () {
    foreignerButton.classList.remove("active");
    brazilianButton.classList.add("active");

    documentType.innerHTML = `
        <option value="rg">RG</option>
        <option value="cin">CIN</option>
        <option value="certidao">Certidão</option>
    `;

    updateDocumentFields();
});

documentType.addEventListener("change", updateDocumentFields);

updateDocumentFields();