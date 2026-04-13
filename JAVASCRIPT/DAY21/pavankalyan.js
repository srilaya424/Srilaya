function fun() {
    var hor=document.querySelector("#horizontal").value
    var ver=document.querySelector("#vertical").value
    document.getElementById("container").style.backgroundPosition=`${hor}px ${ver}px`
}