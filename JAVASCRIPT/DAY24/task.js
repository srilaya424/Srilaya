// document.querySelector("input").setAttribute("type","password")
// document.querySelector("input").setAttribute("placeholder","enter ur password")
// document.querySelector("#button").setAttribute("type","submit")
// document.querySelector("#button").setAttribute("value","Login")
function fun(){
    var valPass=document.querySelector("#pass").value
    var passwordLength=valPass.Length

if(passwordLength>5){
    document.querySelector("#result").removeAttribute("disabled")
}
else{
    document.querySelector("#result").removeAttribute("disabled",true)
}
}
