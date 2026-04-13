
//string methods: we can manipulate the string by using string method(functions)and properties

//length: this property is used to count number of characters present in a string 

var str="Apple"
console.log(str.length)
console.log(str,str.length)
for(i=0;i<=str.length-1;i++)
{
console.log(str[i])
}

//slice: it is used to create a new string from existing string.
//slice(starting index ,ending index) it accepts both +ve and -ve index.
//start index > end index it returns empty.

// -5 -4 -3 -2 -1 
//  A  P  P  L  E
//  0  1  2  3  4

console.log(str.slice(0,3))
console.log(str.slice(4,2))
console.log(str.slice(-1,1))
console.log(str.slice(-3,1)) // it moves from left to right
//substring:same as slice() if ending index negative ,it swaps thr indexes and negative indexs and negative index becomes 0
// if both indexs negative it returns emoty

// -5 -4 -3 -2 -1 
//  A  P  P  L  E
//  0  1  2  3  4

console.log(str.substring(0,3))
console.log(str.substring(0,-2)) // swaps(-2,0)==(0,0)
console.log(str.substring(2,-3)) //(-3,2)==(0,2)
console.log(str.substring(-3,3)) //no swap first index -ve
console.log(str.substring(3,-4)) //(-4,3)==(0,3)
console.log(str.substring(0,10)) 
console.log(str.substring(5,-5))
console.log(str.substring(-5,-1))  //(-5,-1)==(0,-1)==(-1,0)==(0,0) 
console.log(str.substring(4,2)) // first index > last index it swaps as (2,4) 

//syntax: substr(firstindex,length), it will support negative only for first index
// -5 -4 -3 -2 -1 
//  A  P  P  L  E
//  0  1  2  3  4
console.log(str.substr(0,3));
console.log(str.substr(2,3));
console.log(str.substr(-5,4));
console.log(str.substr(-3,3));
console.log(str.substr(-2));
console.log(str.substr(5,3));
console.log(str.substr(3,10));

// indexof():indexof(string,occurence[position-1])

//         0 1 2 3 4 5 6 7 8  //POSITION
var str = "MALAYALAM"
//                          M A L A Y A L A M
// INDEX    need to find    0 1 2 3 4 5 6 7 8  
console.log(str.indexOf("A"))
console.log(str.indexOf("M",1))
console.log(str.indexOf("A",2))
console.log(str.indexOf("A",4))
console.log(str.indexOf("A",6))
console.log(str.indexOf("A",8))
console.log(str.indexOf("AL",1))
console.log(str.indexOf("AL",4))
console.log(str.indexOf("L",4))

var str="BANANA"
//    B A N A N A
//    0 1 2 3 4 5
console.log(str.indexOf("B"))
console.log(str.indexOf("A",4))
console.log(str.lastIndexOf("A",1))
console.log(str.lastIndexOf("A",3))
console.log(str.lastIndexOf("A",4))

var str=`She sells "seashells"
by the 'seashore',
The 'shells' she sells
are surely seashells.
so if she sells shells on the seashore,
I'M sure she sells seashore shells.`
console.log(str);
console.log(str.indexOf("sells"));
console.log(str.indexOf("sells",20));
console.log(str.lastIndexOf("sells"))
// console.log(str.replace("sells","laya"))
// console.log(str.replaceAll("sells","laya"))
// console.log(str.indexOf("sells"));
// console.log(str.indexOf("sells",20));
// console.log(str.indexOf("sells",59));
// console.log(str.indexOf("sells",97));
// console.log(str);
// var str1=str.slice(0,96)
// console.log(str1);
// var str2=str.slice(96)
// str2=str2.replace("sells","laya")
// console.log(str2)
// str=str1+str2
// console.log(str);

console.log(str.startsWith("She"))  //true
console.log(str.endsWith("shells.")) //true
console.log(str.endsWith("shells")) //false
console.log(str.includes("seashore")) //true

// chatAt: it returns the cjaracter of a specified index

var str="hello world"
console.log(str.toUpperCase(str))
var str="hello world"
console.log(str.toLowerCase(str))
var str="hELLO world"
console.log(str.charAt(4));//0

// TRIM(): It removes space on starting

 var str="  java script   "
 console.log(str.trim())
 console.log(str,str.length)
 console.log(str,str.trim().length);
// let orginallength=str.length
// console.log(orginallength);

// let trimstart=str.trim()
// console.log(trimstart);
// let lentrimstr=trimstart.length;
// confirm.log(lentrimstr);

let startSpaces=str.length-str.trimStart().length
let endSpaces=str.length-str.trimEnd().length
console.log("Start spaces removed:" , startSpaces)
console.log("Start spaces removed:", endSpaces)

//  trimstart: it remove space or starting

var str="  java script  "
console.log(str.trimStart())

//  trimstart: it remove space or ending

var str="  java script  "
console.log(str.trimEnd())

//split(): It is used to convert given string into array

var str=`She sells "seashells"
by the 'seashore',
The 'shells' she sells
are surely seashells.
so if she sells shells on the seashore,
I'M sure she sells seashore shells.`

console.log(str);
console.log(str.split("")); //without space it gives array for character
console.log(str.split(" "));//with space it give array for words
var str="Banana Apple Grapes"
console.log(str);
console.log(str.split(" "))
console.log(str.split(""))

//concat():It is used join two or moer Strings

let a="hello"
let b="world"
let c="Welcome to js"
console.log(a.concat(" ",b),c);

//repeat(): It reapt the string to number of times

let x="hi"
console.log(x)
console.log(x.repeat(10));

// search(): it searches for a value return index

var a1="Java script"
console.log(a1)
console.log(a1.search("s"))

//charCodeAt():it give the unicode of a character

var b1="Z"
console.log(b1);
console.log(b1.charCodeAt("Z"))

//padStart():it add a string with another string until it reaches a given length, It strats from left side of the string

let stone="soul"
console.log(stone);
console.log(stone.padStart(9,"mind "))

//padEnd(): It add a string with another string until it reaches a given length,it starts from right side of the string

let stone1="soul"
console.log(stone1)
console.log(stone1.padEnd(13," Powerful "))
