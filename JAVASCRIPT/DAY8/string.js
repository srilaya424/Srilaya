var carName=prompt("enter the car name")
var carColour=prompt("enter the car colour")
document.getElementById("car").innerHTML=`I like<span style='color:${carColour}'>${carName}</span>car in <span style='color:${carColour}'>${carColour}color</span>` 

