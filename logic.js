function password() {
    
    var passwordField = document.getElementById("input");
    var checkbox = document.getElementById("Check");

    if (checkbox.checked) {
    
        passwordField.type = "text";
    } else {
    
        passwordField.type = "password";
    }
}