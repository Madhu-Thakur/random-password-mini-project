 
 
 const passwordBox = document.getElementById("passsword");
const length = 12;
const upperCase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowerCase = "abcdefghijklmnopqrstuvwxyz";
const numbers = "0123456789";
const symbols = "!@#$%^&*()_+=";

const allChars = upperCase + lowerCase + numbers + symbols;

function createPassword(){
    let passsword = "";
    passsword += upperCase[Math.floor(Math.random() * upperCase.length)];
    passsword += lowerCase[Math.floor(Math.random() * lowerCase.length)];
    passsword += numbers[Math.floor(Math.random() * numbers.length)];   
    passsword += symbols[Math.floor(Math.random() * symbols.length)];
     
    while(passsword.length < length){
        passsword += allChars[Math.floor(Math.random() * allChars.length)];
    }
    passwordBox.value = passsword;
}

// Modern way to copy to clipboard

function copyPassword() {
    navigator.clipboard.writeText(passwordBox.value) // Modern Clipboard API
        .then(() => {
            alert("Password copied to clipboard!");
        })
        .catch(err => {
            console.error("Failed to copy password: ", err);
        });
}

// old way to copy to clipboard 

// function copyPassword(){
// passwordBox.select();
// document.execCommand("copy");
// }
