let logLink = document.querySelector("#login-a");
let signLink = document.querySelector("#singup-a");

let login = document.querySelector(".login");
let signUp = document.querySelector(".signup");

logLink.addEventListener("click", function(){
    signUp.style.display = "none";
    login.style.display = "flex";
})
signLink.addEventListener("click", function(){
    signUp.style.display = "flex";
    login.style.display = "none";
})


let button = document.querySelector("button");
button.addEventListener("click", function(){
    window.location.assign("index.html");
})
