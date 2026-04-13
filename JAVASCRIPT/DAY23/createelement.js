// variable identifiername=document.createelement("elementname");
var division=document.createElement("div");
console.log(division)
document.body.appendChild(division)
division.style.width="700px";
division.style.height="700px"
division.style.backgroundColor="green"

var childdivision=document.createElement("div");
// consol.log(childdivision)
console.log(childdivision)
division.appendChild(childdivision)
childdivision.style.width="300px";
childdivision.style.height="300px"
childdivision.style.backgroundColor="hotpink"