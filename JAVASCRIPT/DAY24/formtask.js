// var form=document.createElement("form")
// console.log(form);
// document.body.appendChild(form)
// var tab=document.createElement("table")
// tab.style.border="2px solid black"
// tab.style.borderCollapse="collapse"
// form.appendChild(tab)
// var row=[]
// var th=[]
// for(i=0;i<=6;i++){
//     row[i]=document.createElement("tr")
//     tab.appendChild(row[i]);
//     if(i==1||i==2){
//         for(j=0;j<=1;j++){
//             th[j]=document.createElement("th")
//             row[i].appendChild(th[j])
//         }
//     }
//     else{
//         var th1=document.createElement("th")
//         row[i].appendChild(th1)
//         th1.colSpan="2"
//         th1.style.border="2px solid black"
//     }
// }
// var allForms=document.forms
// var allTab=document.getElementsByTagName("th")
// console.log(allTab);
// allTab[0].innerHTML=" Form"
// allTab[1].innerHTML="Enter ur firstname"
// allTab[3].innerHTML="Enter ur password"
function fun() {
    var firstname=document.querySelector("#fname").value
    var lastName=document.querySelector("#lname").value
    var password=document.querySelector("#pass").value
    var confirmpass=document.querySelector("#conpass").value
    var phonum=document.querySelector("#mob").value
    if(firstname.lenght>0 && lastName.lenght>0 && password.lenght>0 && confirmpass.lenght>0 && phonum.lenght>0 && password==confirmpass){
        document.querySelector("#result").removeAttribute("disabled")
    }
    else{
        document.querySelector("#result").setAttribute("disabled",true)
    }
}