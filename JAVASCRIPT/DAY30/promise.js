/*
Java script promises make handling asynchronous operations like API calls file loading or time delays essiar think of a promises as a placeholder for a value that resolve, will be available in the future. It can be in one of three states

pending: The task is in the initial state
Fulfilled:The task was compled successfully, and the result ia available,
Rejected: The task failed, and an error is proved.

Syntax: let promises=new promises((resolve,reject)=>{
                              perform some operation
                              if(operation successful){
                              resolve("Task completed")}
                              else{rejected("Not completed")}
                              //})
*/ 
let checkEven=new Promise((reject)=>{
    let num=41
    if(num%2==0) resolve("The number is Even")
        else reject("The number is Odd")
})
checkEven.then((result)=>console.log(result))
.catch((error)=>console.log(error))

// promises methode
// promise.all
Promise.all([
    Promise.resolve("Task 1 completed"),
    Promise.reject("Task 2 not completed"),
    Promise.resolve("Task 3 completed"),
])
.then((result)=>console.log(result))
.catch((error)=>console.log(error))
// promise.allsetteled:It waits for all promises to settles(fullfilled or rejected) method and returns an array of their outcome
Promise.allSettled([
    Promise.resolve("Task 1 completed"),
    Promise.reject("Task 2 not completed"),
    Promise.resolve("Task 3 completed"),
])
.then((result)=>console.log(result))
.catch((error)=>console.log(error))

// promise.race()
Promise.race([
    new Promise((resolve)=>
    setTimeout(()=>{
        resolve("venky")
    },1000)),
    new Promise((resolve)=>
    setTimeout(()=>{
        resolve("monkey")
    },2000))

])
.then((result)=>console.log(result))
// promise.any
Promise.any([
    Promise.reject("Task a completed"),
    Promise.resolve("Task b  completed"),
    Promise.resolve("Task c completed"),
])
.then((result)=>console.log(result))
.catch((error)=>console.log(error))
// promes resove():It returns a promse that resolves with the given value
Promise.resolve("Immedite success")
.then((value)=>console.log(value));
// promise.reject():It return a promise that immediatly reject eith the given reason
Promise.resolve("Immedite failure")
.then((error)=>console.log(error));
//promise.finaly():it runs cleanup or final code block of the promise result(fulfilled or rejected)
    Promise.resolve("Task c completed")
    .then((result)=>console.log(result))
.catch((error)=>console.log(error))
.finally(()=>console.log("clean up completed")
)

// Promise.reject("Immedite failure")
// .then((error)=>console.log(error));
