//IIFE: Immidialty invoked function expression
//define a function====> Execute it immediately
//it is used to avoid pollution gkobal scope variables and we can create private variable
//syntax:  ()() ;
//==>(defining a function/converts the function into ex[pression)(call/invokes the function immediately);

//basic IIFE
(function(){
    console.log("hellow world");
})();

//IIFE using arrow function
(()=>{
    console.log("This is IIFE using arrow function");
})();

//IIFE using anonumus function
// var anonomus=(function() {
//     console.log("this is IIFE within anonomus function")
// })()

//IIFE using named function
(function fun(){
    console.log("This is named function within iife")
})();
//IIFE function with one parameters
(function(name){
    console.log("Hello "+name)
})("Chinna");

(function (side) {
    console.log(side*side);
    console.log("The area of square is :" +(side*side))
    
})(5)

//IIFE function with multiple parameters
// (function (length,breadth){
//     console.log(length*breadth);
//     console.log("the area of ractangle is:" +(length*breadth));
// })(5,3);

//iife fuction within arrow function and one parameter
var username =((name)=>{
    console.log("hello "+name);
})("laya");
//iife function Within arrow function and multiple parameters
var area=(function (length,breadth){
    console.log(length*breadth);
    console.log("the area of ractangle is:" +(length*breadth));
})(5,3);
//iife with return type with annonums fuction
var sum=(function (a,b) {
    return (a+b)
})(5,9)
console.log(sum);
console.log("the summation of two given numbers are:"+sum);
//iife with return type with annonums fuction
var sub=( (a,b)=>{
    return (a-b)
})(5,9)
console.log(sub);