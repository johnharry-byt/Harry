
function showMessage(){
document.getElementById("message").innerHTML="Thanks for visiting my portfolio!";
}

function toggleProjects(){

var x = document.getElementById("projectsList");

if(x.style.display === "none"){
    x.style.display = "flex";
}else{
    x.style.display = "none";
}

}

function validateForm(){

var name=document.getElementById("name").value;
var email=document.getElementById("email").value;

if(name=="" || email==""){
alert("Please fill all fields");
return false;
}

alert("Form submitted successfully!");
return true;

}

function loginUser(){

var username=document.getElementById("username").value;
var password=document.getElementById("password").value;

if(username==="admin" && password==="1234"){
alert("Login successful");
return true;
}else{
alert("Invalid login");
return false;
}

}