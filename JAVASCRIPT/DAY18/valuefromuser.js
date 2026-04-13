function fun(){
var valuefromUser=document.getElementById("value").value
document.getElementById("result").innerHTML=valuefromUser
document.body.style.backgroundColor=valuefromUser
 document.body.style.backgroundImage=`linear-gradient(${valuefromUser})`
}
//fun()-------------------->optional
function fun1(){
var valuefromUser=document.getElementById("value1").value
document.getElementById("result1").innerHTML=valuefromUser
document.body.style.backgroundColor=valuefromUser
 document.body.style.backgroundImage=`linear-gradient(${valuefromUser})`
}
function fun2(){
    document.getElementById("result1").innerHTML="";
    document.body.style.backgroundColor="none"
}
document.body.style.backgroundImage=`url(./../ASSERTS/IMAGES/spiderman.png)`
document.body.style.backgroundRepeat="no=repeat"
document.body.style.backgroundSize="100vw 100vh"