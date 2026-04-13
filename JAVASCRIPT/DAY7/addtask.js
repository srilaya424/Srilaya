// var num1=prompt("Enter number1")
// var num2=prompt("Enter number2")
// var operation=prompt("Enter the operation type")



// switch (operation) {
//     case "+":
//         document.getElementById("result").innerHTML="the addition  of"+num1+ "and" +num2 + "is" + (Number(num1)+Number(num2))

//         break;
//         case "-":
//         document.getElementById("result").innerHTML="the subtraction  of"+num1+ "and" +num2 + "is" + (Number(num1)-Number(num2))

//         break;
//         case "*":
//         document.getElementById("result").innerHTML="the Multiplication  of"+num1+ "and" +num2 + "is" + (Number(num1)*Number(num2))

//         break;
//         case "/":
//         document.getElementById("result").innerHTML="the Divition  of" +num1+ "and" +num2 + "is" + (Number(num1)/Number(num2))

//         break;
//         case "%":
//         document.getElementById("result").innerHTML="the modulus  of"+num1+ "and" +num2 + "is" + (Number(num1)%Number(num2))

//         break;
//         case "Expo":
//         document.getElementById("result").innerHTML="the exponential  of"+num1+ "and" +num2 + "is" + (Number(num1)**Number(num2))

//         break;

//     default:
//         document.getElementById("result").innerHTML="Invalide operator"
//         break;
// }

var num1=prompt("Enter the number 1")
var num2=prompt("Enter the number 2")

var status1="";
 if (isNaN(num1||isNaN (num2))) {
   status1=document.getElementById("status1").innerHTML="please enter a valid values";
 }
 else if(num2!==0){
   status1=
   "Addition :" +(Number(num1)+Number(num2)) + "<br>" +
   "Subtraction :" +(Number(num1)-Number(num2)) + "<br>" +
   "multiplication :" +(Number(num1)*Number(num2)) + "<br>" +
   "Divisiontion :" +(Number(num1)/Number(num2)) + "<br>" +
   "modulus :" +(Number(num1)%Number(num2)) + "<br>" +
   "Exponentioal :" +(Number(num1)**Number(num2))
 }
 else{
   status1=
   "Addition :" +(Number(num1)+Number(num2)) + "<br>" +
   "Subtraction :" +(Number(num1)-Number(num2)) + "<br>" +
   "multiplication :" +(Number(num1)*Number(num2)) + "<br>" +
   "Divisiontion :" +(Number(num1)/Number(num2)) + "<br>" +
   "modulus :" +(Number(num1)%Number(num2)) + "<br>" +
   "Exponentioal :" +(Number(num1)**Number(num2))
 }
 document.getElementById("status1").innerHTML=status1
