//delclaration and initialization
var num1=45;
console.log(num1);
let num2=55;
console.log(num2);
const num3=-100;
console.log(num3);
// only declartion
var a;
console.log(a);
let b;
console.log(b);
// const c;
// console.log(c);

// declaretion an the initialization
// var al;
// a1=20;
// console.log(a1);
// let b1;
// b1=500;
// console.log(b1);
// re-initialization
// var a=50;
// a="this is a"
// console.log(a);
// let b12="this is b";
// b12=-5000;
// console.log(b12);
// const c=500;
// c="this is c"
// console.log(c)

// var num=50;
// var num="number"
// console.log(num);

// let num12=5000;
// let num12=10000;
// console.log(num12);
// const numb=15;
// constnumb=51;
// console.log(numb);

// hoisting:Using the variable,before it's declation is called hoinsting, in JS hoisting is perform by using var variable.
// we connotdo hoisting for let and const because of script scope, only for var we can do hoisting because it is in global scoconsole.log(b12);
// console.log(a);
// var a=10;
// console.log(b);
// let b=20;

// scope:1.function scope,2.block scope {},3.global Scope, 4.script Scope
// functions scope
// function demo(){
//     var a=10;
//     console.log(a);

// }
// demo();
//     console.log(a);

//     // block scope
//     if(true){
//         let x=20
//         let y=30
//         console.log(x,y);
//         console.log(x<y);
//     }

// {
//    var a=5000;
// //    console.log(a);
 
// }
//    console.log(a);
// {
//     let b=10000;
//     //    console.log(b);

// }
//     console.log(b);

// {
//     const c=3453357346;
//         //    console.log(c);
// }
// console.log(c);
function demo(){
    var ant="This is an ant"
    console.log(ant);
}
demo();
    // console.log(ant);

function showmessage(){
    var mes="welcome to js"
        console.log(mes);

}
showmessage();

if(true){
    let count=4;
    const name="laya"
        console.log(count,name);

}
function sum()
{
    let x=5;
    const y=10;
        console.log(x+y);

}
sum();