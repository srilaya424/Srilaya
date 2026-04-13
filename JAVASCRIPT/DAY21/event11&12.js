function fun(){
    var colours=document.querySelector("select").value;
    document.body.style.backgroundColor=colours;
    document.getElementById("result").innerHTML=`I like ${colours} colour`
}
function fun1() {
    document.body.style.backgroundColor="black"
}