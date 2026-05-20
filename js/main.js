setInterval(function () {
    document.getElementById("datetime").innerHTML = new Date().toLocaleString();
}, 1000);


function validateForm(){

    let name=document.getElementById("name").value;
    let email=document.getElementById("email").value;
    let phone=document.getElementById("phone").value;
    let address=document.getElementById("address").value;
    let message=document.getElementById("message").value;

    if(name=="" || email=="" || phone=="" || address=="" || message==""){
        alert("All fields are required");
        return false;
    }

    return true;
}