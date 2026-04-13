var num=0;
function cursorHover(){
    num++;
    console.log(num)
    if(num==1){
        document.getElementById("container").style.backgroundImage=`url(../DAY16/2.jpg)`
    }
    else if(num==2){
        document.getElementById("container").style.backgroundImage=`url(../DAY16/3.jpg)`
    }
    else if(num==3){
        document.getElementById("container").style.backgroundImage=`url(../DAY16/4.jpg)`
    }
    else{
        document.getElementById("container").style.backgroundImage=`url(../DAY16/5.jpg)`
        num=0;
    }
}