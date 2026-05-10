// Utility Functions
const documentSelector = (selector) => document.querySelector(selector);
const documentSelectorId = (id) => document.getElementById(id);

// DOM Elements
const generatedPassword = documentSelector(".generated-password");
const copyButton = documentSelector(".copy-button");
const generateButton = documentSelector(".generate-button");
const passwordLengthRange = documentSelectorId("password-length");
const copyStatus = documentSelectorId("copyStatus");
const errStatus = documentSelectorId("errStatus");
const passwordLengthValue = documentSelectorId("passwordLengthValue");
const includeLowercase = documentSelectorId("includeLowercase");
const includeUppercase = documentSelectorId("includeUppercase");
const includeNumbers = documentSelectorId("includeNumbers");
const includeSymbols = documentSelectorId("includeSymbols");

// Event Listeners
passwordLengthRange.addEventListener("input", function () {
  passwordLengthValue.textContent = this.value;
});

generateButton.addEventListener("click", (e) => {
  e.preventDefault();
  generatedPassword.textContent = "";
  const newPassword = generatePassword();
  generatedPassword.textContent = newPassword;
});

copyButton.addEventListener("click", (e) => {
  const charset = validate();
  if (charset.length === 0) {
    showError("Select at least one option!");
    return;
  }
  if (generatedPassword.textContent.length === 0) {
    showError("Generate password first");
    return;
  }
  navigator.clipboard
    .writeText(generatedPassword.innerText)
    .then(() => {
      copyStatus.innerText = "Copied!";
      copyStatus.classList.add("show");
      setTimeout(() => {
        copyStatus.classList.remove("show");
        copyStatus.innerText = "";
      }, 2000);
    })
    .catch((err) => {
      console.error("Error in copying text: ", err);
    });
});

window.addEventListener("load", () => {
  passwordLengthValue.textContent = passwordLengthRange.valueAsNumber;
});

// Helper Functions
const validate = () => {
  let charset = "";
  if (includeLowercase.checked) charset += "abcdefghijklmnopqrstuvwxyz";
  if (includeUppercase.checked) charset += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  if (includeNumbers.checked) charset += "0123456789";
  if (includeSymbols.checked) charset += "!@#$%^&*()_+-=[]{}|;:,.<>?";
  return charset;
};

const showError = (text) => {
  errStatus.innerText = text;
  errStatus.classList.add("show");
  setTimeout(() => {
    errStatus.classList.remove("show");
    errStatus.innerText = "";
  }, 2000);
};

const generatePassword = () => {
  let newPassword = "";
  const passwordLength = passwordLengthRange.valueAsNumber;
  const charset = validate();
  if (charset.length === 0) {
    showError("Select at least one option!");
    return;
  }
  for (let i = 0; i < passwordLength; i++) {
    const randomIndex = Math.floor(Math.random() * charset.length);
    newPassword += charset[randomIndex];
  }
  return newPassword;
};
