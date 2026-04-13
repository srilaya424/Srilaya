/* 
Cofirm(): The confirm () is used to collect the boolean type inpot from the user, the confirm() belongs to window object, so there is no need to specify window object.
If we want to collect value in boolean type we use confirm() constructor */

// console.log(window);
// var val=confirm("Had ur breakfast??");
// console.log(val);

/*
prompt(): It is used to collect the string type input from the user. the prompt() belongs to window object. so ther is no need of specify window object
 */
var username=prompt("Enter you are Name")
console.log(username)
document.getElementById("name").innerHTML=username;

var mobilenumber=prompt("Enter you are mobile number")
console.log(mobilenumber)
document.getElementById("mob").innerHTML=mobilenumber;

var email=prompt("Enter you are email")
console.log(email)
document.getElementById("email").innerHTML=email;

var Gender=prompt("Enter you are Gender")
console.log(Gender)
document.getElementById("Gender").innerHTML=Gender;

var salary=prompt("Enter you are salary")
console.log(salary)
document.getElementById("sal").innerHTML=salary;

var martialstatus=prompt("Enter yoy are martialstatus")
console.log(martialstatus)
document.getElementById("mar").innerHTML=martialstatus;
