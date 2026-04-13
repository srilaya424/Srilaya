var allInp=document.querySelectorAll("input")
console.log(allInp);
function fun(){
    var stri=allInp[0].value;
    var arr=stri.split("")
    var revarr=arr.reverse()
    var revstr=revarr.join("")
    allInp[1].value=revstr
}
