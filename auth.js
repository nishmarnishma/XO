function registerUser(){

    let name = document.getElementById("regName").value;
    let email = document.getElementById("regEmail").value;
    let password = document.getElementById("regPassword").value;

    if(name === "" || email === "" || password === ""){
        alert("Please fill all fields");
        return;
    }

    localStorage.setItem("name",name);
    localStorage.setItem("email",email);
    localStorage.setItem("password",password);

    alert("Registration Successful");

    window.location.href="login.html";
}

function loginUser(){

    let email=document.getElementById("loginEmail").value;
    let password=document.getElementById("loginPassword").value;

    let savedEmail=localStorage.getItem("email");
    let savedPassword=localStorage.getItem("password");

    if(email===savedEmail && password===savedPassword){

        alert("Login Successful");

        window.location.href="game.html";
    }
    else{
        alert("Invalid Email or Password");
    }
}