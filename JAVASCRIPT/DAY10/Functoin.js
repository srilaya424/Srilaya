//Named function():
// Systex: function functionname()
//                               {
//                                 code
//                               }
//                  functionname()
function marGreetings(){
    console.log("End of boys life,stsrt with girsl rule");

} 
marGreetings();
 //Named function with parameters():
// Systex: function functionname(para1,para2)
//                               {
//                                 code
//                               }
//                  functionname(value1,value2)       
function sum(a,b){
    console.log(a+b);
    console.log(`the addition of ${a} and ${b} is ${a+b}`);
    console.log("the addition between a and b is: "+Number(a+b));
} 
sum(5,8)   
//Named function with return:
// Systex: function functionname(para1,para2)
//                               {
//                                 return statment
//                               }
//                  functionname(value1,value2)  
function sub(a,b){
     return(a-b)
    }
    sub(a=5,b=8)
    console.log(a-b)
    console.log(`the subtraction of ${a} and ${b} is ${a-b}`);
    let result=sub(a=10,b=6)
    console.log(`The subtraction of a and b is ${result}`)
   
function mul(X,Y)  {
    return X*Y
}  
console.log(mul(8,9));
console.log("the multiplication of X and Y is"+mul(5,10))
let result1=mul(8,4);
console.log(`The multiplication of a and b is ${result1}`)
// login check
function userCredential(userName,password){
    if(userName=="trainerDivya" && password=="Divya@123"){
        return"login Successful"
    }
    else{
        return"Invalid Username or password"
    }
}
console.log(userCredential("trainerDivya","Divya@123"))

function calaculateBill(price,quanity){
    return price*quanity
}
console.log(calaculateBill(250,3));
let total=calaculateBill(price=250,quanity=3)
console.log(`The cost of one biryani price is ${price} and we orderd ${quanity} then total price is:${total}`);
let total1=calaculateBill(250,3)
console.log("The total amount is:" +total)

// from validation
function checkEmptyfeild(value){
    if(value===""){
        return "Feild cannot be empty"
    }
    else{
        return "valid input"
    }
}
console.log(checkEmptyfeild(""));
console.log(checkEmptyfeild("123"));

// salary calculation(payroll software)
function salaryCalculation(salary,hra,bonus){
    return salary+hra+bonus

}
console.log(salaryCalculation(1000000,2500000,30000))
let totalsalary=salaryCalculation(1000000,2500000,30000);
console.log("your mantly salary:"+totalsalary);
let totalsal=salaryCalculation(salary=1000000,hra=2500000,bonus=30000);
console.log(`I am getting salary ${salary} with har of ${hra} and getting bonus of ${bonus} and finally i got total salary of ${totalsal}`)
// discount caluclation
function afterDiscount(price){
    if(price>1000){
        return price-price*0.1
    }
    else{
        return price
    }
}
let afterDiscountprice=afterDiscount(price=1500)
// console.log(`The actual price is  and 10% discount`)

// temperature convertion
function celsiutofarenheit(celsius){
    return(celsius*9/5)+32

}
console.log(celsiutofarenheit(30))
console.log(celsiutofarenheit(40))

