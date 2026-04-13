//HOF: Acceps another function as input returnd another function.
//syntax: function HOF(fun){
//                         fun()
//                              }
//without parametrs
function sayhello(){
    console.log("Hello")
}
function greet(fun){
      fun()
}
greet(sayhello)
//greet id hof
//sayhollo is narmal function
function teacher(task){
    console.log("Teacher taking js classes")
    task()
}
function student(){
    console.log("But student not all ready to undarstand js class, because of ponagal effect");
}
teacher(student)