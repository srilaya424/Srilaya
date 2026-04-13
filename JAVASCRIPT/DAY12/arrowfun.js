//Arrow function: It is a shorter and cleaner way of writting js function, it is another type of anonomus function.it is introduced in ES6(2015)
//real time usage: timers,api calls,event listeners,from validations,data fetching,clean up tasks
//syntax:  variable functionname=(parameter)=>{
//                                          function body
//                                            }
    var greet=()=>{
        console.log("hello world")
    }
    greet();
//arrow function with one parameter
//syntsx: variable functionname=(parameters)=>{
//                                          Function body
//                                            }
//if it is only one parameter no need of brackets
var surfaceAreaofCube=side1=>{
    console.log(6*side1*side1)
}
surfaceAreaofCube(3)
var squar=(side)=>{
    console.log(side*side);
    console.log("the area of square is:"+(side*side));
    console.log(`the area of square is:+${side*side}`);

}
squar(5)
//arrow function with multiple parameter
//syntsx: variable functionname=(para1,para2.......)=>{
//                                          Function body
//                                            }
var areaofractangle=(length,breadth)=>{
    console.log("The area of ractangle is :" +(length*breadth)+"cm");
    console.log((length*breadth)+"cm");
    console.log(`The area of ractangle is $(length*breadth) cm `);
}
areaofractangle(8,5)
//arrow function with return type
//syntsx: variable functionname=(para1,para2.......)=>{
//                                          return stmt
//                                          }
//                                         functionname
var multiply=(a,b)=>{
       return a*b
}
console.log(multiply(5,9));
//if there is only one stmt we can ommited {} and return keyword
var multiply=(a,b)=>a*b
console.log(multiply(6,8));
multiply(a=6,b=8)
console.log(`The multiplication of ${a} and ${b} is ${a*b}`);

//form validation
const validationUser=(userName,password)=>
    userName!==""&& password.length>=6
console.log(validationUser("admin","12345abc"));
//auto logout
setTimeout(() =>{
    alert("session expired,please login again")

}, 5000);
//otp expired
setTimeout(()=>{
    console.log("otp expired");
},3000);
//online exam timer for last 10 seconds
let timeleft=10;
const examTimer=()=>{
    if(timeleft==0) 
      return console.log("time up")
    console.log(timeleft--)
    }
    setInterval(examTimer,1000)