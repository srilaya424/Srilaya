function fun() {
    var pass=document.querySelector("input").value
    var passLen=pass.length;
    if(passLen==0){
        document.getElementById("status").innerHTML=" ";
    }
    else if(passLen>=1 && passLen<=5){
        document.getElementById("status").innerHTML="Weak Password ";
        document.getElementById("status").style.color="red";

    }
    else if(passLen>=5 && passLen<=10){
        document.getElementById("status").innerHTML="Average Password ";
        document.getElementById("status").style.color="blue";

    }
    else if(passLen>=10 && passLen<=15){
        document.getElementById("status").innerHTML="strong Password ";
        document.getElementById("status").style.color="green";

    }
    
}