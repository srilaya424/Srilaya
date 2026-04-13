/* OPERATORS: these are the symboles which is used to perform some oprators on the operand

1.Arthematic operators(=,+.-.*,%,**) */
var num1=2
var num2=4
console.log(typeof num1,num1);
console.log(typeof num2,num2);
console.log(typeof (num1+num2),num1+num2);
console.log(typeof (num1-num2),num1-num2);
console.log(typeof (num1*num2),num1*num2);
console.log(typeof (num1%num2),num1%num2);
console.log(typeof (num1**num2),num1**num2);
console.log(typeof (num1/num2),num1/num2);

// 2. assignment operators(+=,-=,*=,**=,%=,/=)

var num1=5;
var num2=2;
console.log(num1)
console.log(num2)
num1+=num2 //num1=num1+num2=====>5+2=7
console.log(num1);//7
num1-=num2 //num1=num1-=num2=====>7-2=5
console.log(num1);//5
num1*=num2 //num1=num1*=num2=====>5*2=10
console.log(num1);//10
num2**=num1// num1=num1**=num2======>2*2*2*2*2*2*2*22**2
console.log(num2)//1024
num2%=num1 //num1=num1+num2=====>5+2=7
console.log(num2);//4
num1/=num2 //num1=num1+num2=====>5+2=7
console.log(num1);//2.5

// 3.comparision operators(==,===,!==,!===)gives boolean result 

var num1=5
var num2="5"
console.log(typeof num1,num1)
console.log(typeof num2,num2)
    // =consider only values,=== considr values as well as data type.
console.log(typeof (num1==num2),num1==num2);
console.log(typeof (num1===num2),num1===num2);
console.log(typeof (num1!=num2),num1!=num2);
console.log(typeof (num1!==num2),num1!==num2);

// relational operator(>,<,>=,<=)

var num1=8
var num2=6
console.log(typeof num1,num1)
console.log(typeof num2,num2)
console.log(typeof (num1>num2),num1>num2);
console.log(typeof (num1<num2),num1<num2);
console.log(typeof (num1<=num2),num1<=num2);
console.log(typeof (num1>=num2),num1>=num2);

// logical operators
console.log(!true)
console.log(6>=5 && 6<=5)
console.log(6>=5 || 6<=5)
console.log(6>=5 | 6<=10)//bit wise operators
 console.log(6>=5 | 6<=5)
 console.log(6>=50 | 6>=10)

// Increment and Decrement operators
var num=10 // 10 11 11 10
console.log(num++); //post increment num=10
console.log(num--); //post diccrement num=1+10=11
console.log(++num); //num=11 reinitialized in previous statement
// pre increment num=-1+1+11=11
console.log(--num); //post decrement num=-1+11=10
 