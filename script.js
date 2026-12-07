
function validateLogin() {
    var username = document.getElementById("username").value;
    var password = document.getElementById("password").value;
    var message = document.getElementById("message");

    if (username == "" || password == "") {
        message.innerHTML = "Please fill all fields";
        message.style.color = "red";
    }
    else {
        message.innerHTML = "Login Successful!";
        message.style.color = "green";
    }

    return false;
}
