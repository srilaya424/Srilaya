var otp;
function fun(){
    var num1=Math.floor(Math.random()*10000)
    otp=" "+num1
    console.log(otp);
    alert(`this is your otp:${otp}`)
    
}
fun()
function fun1(){
    var userGiveotp=document.querySelector("#otpValue").value
    if(userGiveotp==otp){
        document.querySelector("form").action="https://www.instagram.com"
        document.querySelector("#status").type="submit"
    }
    else{
        document.querySelector("#result").innerHTML="Invalid OTP"
        document.querySelector("#result").style.color="white"
    }
}