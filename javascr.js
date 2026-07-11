let email=document.querySelector("#email")
let pass= document.querySelector("#password")
let form= document.querySelector("#form")
let alertBox = document.querySelector("#ErrorAlert");


form.addEventListener("submit",function(evt){
    evt.preventDefault();
    document.querySelector("#emailError").textContent = "";
    document.querySelector("#passwordError").textContent = "";
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const passwordRegex =
/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    let emailans= emailRegex.test(email.value)
    let passwordans= passwordRegex.test(pass.value)

    if(!emailans){
        document.querySelector("#emailError").textContent="Email is not valid";
    }
    if(!passwordans)
    {
       document.querySelector("#passwordError").textContent="Password  is not valid"; 
    }

    if (emailans && passwordans) {
        alertBox.style.display = "block";
        alertBox.style.color = "green";
        alertBox.textContent = "Login Successful ";
    } else {
        alertBox.style.display = "block";
        alertBox.style.color = "red";
        alertBox.textContent = "Something went Wrong ";
    }
})