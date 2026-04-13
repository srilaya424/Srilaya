// CONVERTION TO NUMBER DATATYPE
// convert to number datatype(number consturctor)
// var str="100"
// console.log(typeof str,str)
// var num=Number(str)
// console.log(typeof num,num)

// var str1="apple"
// var str1="101apple"
// var str1="apple101"
// console.log=(typeof str1,str1)
// var num1=parseInt(str1)
// console.log(typeof num1,num1)

// var str2="10.5"
// var str2="10.5mango"
// var str2="mango101.5"
// console.log(typeof str2,str2);
// var num3=parseFloat(str2);
// console.log(typeof num3,num3);



// conver number to string datatype
var num=50;
console.log(typeof num,num);
var str=String(num);
console.log(typeof str,str);

var num1=200.5
console.log(typeof num1,num1);
var str1=num1.toString();
console.log(typeof str1,str1);

// converting boolean to string datatype
var bool=true;
console.log(typeof bool,bool);
var str2=bool.toString();
var str2=String(bool)
console.log(typeof str2,str2)

// converting to boolean datatype
// conver string to boolean
 var str="true"
 var str="false"
 var str="java script"
 console.log(typeof str,str);
 var bool=Boolean(str)
 console.log(typeof bool,bool)

//  convert number to boolean
var num=10000;
console.log(typeof num,num)
var bool1=Boolean(num);
console.log(typeof bool1,bool1)

// Nan,Null,UNdifined,Symbol
// NaN
var not=NaN
console.log(typeof not,not)
var bool2=Boolean(not);
console.log(typeof bool2,bool2)
// symbol
var sym=Symbol("fool")
console.log(typeof sym,sym)
var bool3=Boolean(num);
console.log(typeof bool3,bool3)