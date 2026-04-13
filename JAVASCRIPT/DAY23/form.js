// Creating form using js
var form1=document.createElement("form")
console.log(form1);
document.body.appendChild(form1)
 
var tab=document.createElement("table")
tab.style.border="2px solid black"
tab.style.borderCollapse="collapse"
// console.log(tab)
form1.appendChild(tab)
// var form1=document.createElement("form")
// console.log(form1)
// document.body
var row=[]
var th=[]
for(i=0;i<=4;i++){
    row[i]=document.createElement("tr")
    tab.appendChild(row[i]);
    if(i==1||i==2){
        for(j=0;j<=1;j++){
            th[j]=document.createElement("th")
            row[i].appendChild(th[j])
        }
    }
    else{
        var th1=document.createElement("th")
        row[i].appendChild(th1)
        th1.colSpan="2"
        th1.style.border="2px solid black"
    }
}
var allForms=document.forms
var allTab=document.getElementsByTagName("th")
console.log(allTab);
allTab[0].innerHTML="login Form"
allTab[1].innerHTML="Enter ur Username"
allTab[3].innerHTML="Enter ur password"
var inp=[];
for(i=0;i<=2;i++){
    inp[i]=document.createElement("input")
}
allTab[2].appendChild(inp[0]);
allTab[4].appendChild(inp[1]);
allTab[6].appendChild(inp[2]);
inp[0].type="Username"
inp[0].placeholder="Enter ur Username"
inp[1].type="password"
inp[1].placeholder="Enter ur password"
inp[2].type="button"
inp[2].value="Submit"
inp[2].addEventListener("click",function(){
    var uName=inp[0].value
    var password=inp[1].value
    if(uName=="laya@gmail.com" && password=="laya@44"){
        inp[2].type="submit"
        allForms[0].action="https://www.tesla.com"
       
    }
    else{
        allTab[5].innerHTML="Invalid Username or password"
        allTab[5].style.color="red"
    }
})