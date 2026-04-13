var allInputs=document.querySelectorAll("input")
console.log(allInputs);
allInputs[0].addEventListener("click",function(){
    document.body.style.backgroundColor="red"
    message.innerText="Roses are red"
})
allInputs[1].addEventListener("mouseover",()=>{
    document.body.style.backgroundColor="blue"
    message.innerText="Vaiolets are blue"
    document.getElementById("message").style.color="white"
    document.body.style.backgroundColor="blue"
})
allInputs[1].addEventListener("mouseout",()=>{
    document.body.style.backgroundColor="white"
    message.innerText=""
})
allInputs[2].addEventListener("dblclick",function(){
    document.body.style.backgroundColor="green"
    message.innerText="Leaves are green"
    document.getElementById("message").style.color="white"
})
allInputs[3].addEventListener("keydown",function(){
    document.body.style.backgroundColor="lime"
        message.innerText="Key down gives lime colour"

})
allInputs[3].addEventListener("keyup",function(){
    document.body.style.backgroundColor="orange"
        message.innerText="Key up gives orange colour"
})
//multi action on same elements
allInputs[4].addEventListener("click",function(){
    document.body.style.backgroundColor="green"
    message.innerText="click on a button"
})
allInputs[4].addEventListener("dblclick",function(){
    document.body.style.backgroundColor="blue"
    alert("button again clicked")
    message.innerText=" button again clicked"
     document.getElementById("message").style.color="white"

})
allInputs[4].addEventListener("keyup",function(){
    document.body.style.backgroundColor="yellow"
    message.innerText="key relesed"
     document.getElementById("message").style.color="white"

})
allInputs[4].addEventListener("mouseover",function(){
    document.body.style.backgroundColor="grey"
    message.innerText="key hover"
     document.getElementById("message").style.color="white"

})
allInputs[4].addEventListener("mouseout",function(){
    document.body.style.backgroundColor="pink"
    message.innerText="mouse out"
     document.getElementById("message").style.color="white"

})
