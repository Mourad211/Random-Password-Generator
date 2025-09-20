const passwordBox = document.getElementById("password")
const passwordButton = document.querySelector("button");
const passwordCopy = document.getElementById("copy")
const length = 16
const upperCase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowerCase = "abcdefghijklmnopqrstuvwxyz";
const numbers = "0123456789";
const symbol = "!@#$%^&*()_+{}[]<>?,./";
const allChars = upperCase + lowerCase + numbers + symbol
function createPassword(){
    let password = ""
    password += upperCase[Math.floor(Math.random() * upperCase.length)];
    password += lowerCase[Math.floor(Math.random() * lowerCase.length)];
    password += numbers[Math.floor(Math.random() * numbers.length)];
    password += symbol[Math.floor(Math.random() * symbol.length)];
    while(length >password.length){
        password += allChars[Math.floor(Math.random() * symbol.length)];
    }
    passwordBox.value = password
}
function copyPassword() {
    navigator.clipboard.writeText(passwordBox.value);
    alert("Password copied to clipboard!");
}
passwordButton.addEventListener("click", createPassword);
passwordCopy.addEventListener("click",copyPassword)