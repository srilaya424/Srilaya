// calculate simple interest
function bikelone(principleAmount,time,roteofInt){
    console.log("Total amount taken from bank:"+principleAmount);
    console.log("Time taken to replay the amount:"+time);
    // to find interest
    var intAmount=(principleAmount*time*roteofInt)/100
    console.log("Interst amount pay to bank:"+intAmount);
    var totalAmount=principleAmount+intAmount
    return totalAmount
    
}
console.log(bikelone(200000,3,12));

var iciciBank=bikelone(30000,3,14);
console.log("The total amount replay to the bank is:" +iciciBank);
var hdfcbank=bikelone(principleAmount=300000,time=3,roteofInt=15);
console.log(`The total amount which is ${principleAmount} and ${roteofInt}% interest for ${time}Year is :${hdfcbank}`);


// write a function to print FIzz for multiple of 3 BUZ for multiple of 5 FIZZBUZZ for 3 and 5
function Fun(){
    for (i=0;i<40;i++){
        if(i%3==0 && i%5==0){
            console.log("FIZZBUZZ");
        }
        else if(i%5==0){
            console.log("BUZZ");
            
        }
        else if(i%3==0){
            console.log("FIZZ");
            
        }
        else{
            console.log(i)
        }
    }
}
Fun()

// How to call a functionmfor every 1 second on "UI"
 var num=0;
 var h1tag=document.getElementById("status")
 var imgtag=document.getElementById("img")

 var aud1=new Audio()
 var aud2=new Audio()
 var aud3=new Audio()
 var aud4=new Audio()
 aud1.scr=
 aud2.scr=
 aud3.scr=
 aud4.scr=

 function fun1(){
    num++;
    if(num%5==0 && num%3==0){
        h1tag.innerHTML="FIZZBUZZ"
        imgtag.src='../../ASSERTS/IMAGES/beach.jpg'
        aud1.play()
    }
    else if(num%5==0){
       h1tag.innerHTML="BUZZ"
        imgtag.src='../../ASSERTS/IMAGES/flower.webp'
    }
    else if(num%3==0){
       h1tag.innerHTML="FIZZ"
        imgtag.src='../../ASSERTS/IMAGES/Teddy bear.jpg'

    }
    else{
        h1tag.innerHTML=num
        imgtag.src='../../ASSERTS/IMAGES/charminar.jpg'
    }
    setTimeout(fun1,1000)
 }
 fun1()
// voice generator audio(o) 