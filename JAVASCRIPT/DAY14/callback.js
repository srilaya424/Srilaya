//CALLBACK FUNCTION

//BASIC SYNTAX
//function main function(parameter,callbackfunction){
//                                               same operation
//                                              callbackfunction()}
// By using named function
function result(data,callback){
    console.log("Message");
    callback(data);
}//main function
function done(){
    console.log("task completed");
}//function using argument within main function
result("process",done)

function greet(name,callbackfunction){
    console.log("hello "+name);
    callbackfunction();
} 
function sayBye(){
    console.log("Good Byee");

}
greet("Laya🦋",sayBye);
//saybey is passed to greeat
//sayBye()

function first(callback){
    console.log("I am first");
    callback();
}
function second(){
    console.log("I am second");
}
first(second)
//EXAMPLE
// function third(){
//     console.log("i am third")//third is passed to fourth
//                              // first call fourth and then third as callback
// }
// function fourth(callbackfunction){
//     console.log("I am fourth");
//     callbackfunction();
// }
// function second1(callback){
//     console.log("I am second")
//     callback()
// }
// function first1(){
//     console.log("I am first")
// }
// third()
// fourth(third)
// fourth()
// second1(third)
// fourth(first1)
// second1(first1)

function callMeLeter(phoneNumber){
      console.log("I am busy right now");
      phoneNumber();
}
function answeringCall(){
    console.log("I call u leter")
}
callMeLeter(answeringCall)

function wife(phoneNumber){
      console.log("I am in office");
      phoneNumber();
}
function husband(){
    console.log("wash your cloths")
}
wife(husband)

//
function calculation(a,b,addtion){
    let result=a+b;
    addtion(result);//call back function
}
function status1(res){
    console.log("the result is :"+ res)
}
calculation(10,30,status1)
//return percentage
function result1(percent){
    let percentage=85;
    percent(percentage)
}   
function finalresult(percent){
    console.log("Final percentage of passed student:"+percent)
}
result1(finalresult)