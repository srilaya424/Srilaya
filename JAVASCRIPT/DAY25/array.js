// In Java Script, an array is an ordered of value. Each values ,knoen as an elements, is assigned a numaric position in the array called is index. the indexing starts at 0, so the first position elements is at position 0, the second at position 1, so on

// Array can hold any type of data-such as number, Strings,objects, or even other arrays-making them a flexible and essential part of javaScript programming..

// Creat a empty array
var a=[]
console.log(a)

// initialise the values into empty array
var a=[10,20,30,'']
console.log(a);

// The "Array Constructor" refer to a method of creating arrays by invoking the Arrat constructor function
// both the above methods do exactly the same. Use the array literal method for efficiency,raedability, and speed
// in java Script object so we have new keyword
var employeeDetails=new
Array(["TYP11055","Laya",9391520314,"Software Developer"])
console.log(employeeDetails);

console.log(typeof employeeDetails);

// 1. accessing Elements of an array
// Any elements in the array can be accessed using the index number. the index in the array starts with 0.
var employeeDetails=new
Array(["TYP11055","Laya",9391520314,"Software Developer"])
console.log(employeeDetails);
console.log("EmpMobnumber"+employeeDetails[2]);
console.log("Empid"+employeeDetails[0]);

//2. accessing the first element of an array
// The arry indexing starts from 0, so we can access first elemnts of array using the index number.

var employeeDetails=new
Array(["TYP11055","Laya",9391520314,"Software Developer"])


var employeeDetails=["TYP11055","Laya",9391520314,"Software Developer"]
console.log(employeeDetails);
let firstElement=employeeDetails[0]
console.log("Employe ID:",firstElement);
// 3.last Element of an array
let lastElement=employeeDetails[employeeDetails.length-1]
console.log("Employe ID:",lastElement);
// 4. modifying the arry elements
// Elements in an array can be modifying by assigning a new value
employeeDetails[1]="laya"
console.log(employeeDetails);

// Insert value into empty array
var webTech=[]
console.log(webTech);
webTech[0]="HTML"
webTech[1]="CSS"
webTech[2]="JS"
webTech[3]="REACT JS"
console.log(webTech);

//5. Adding Elements to the array
// Elements can be added to the array using method like push() and unshift()
// the push() method add the elements to the end of the array.
// the unshift() methods add the element to the stsrting of the array
let colours=["red","black","blue"]
console.log(colours);
//  adding elements at starting
colours.unshift("pink","yellow")
console.log(colours);
// adding elements at ending
colours.push("megenta","white")
console.log(colours);
//Removeing Element from array
// to  remove the elements from an array we have different methids like pop(),shift(),or splice().
// the pop()method removes an element from the last index of the array
// the shift() method removes the elementes from the first index of the array
// the splice() method removes or replace the elements from the array

let colours1=["red","black","blue","yellow","lime","magenta","gray"]
console.log("Original array elements", colours1);
colours1.pop()
colours1.pop()
colours1.pop()
console.log("Remove last element",colours1);

let colours2=["red","black","blue","yellow","lime","magenta","gray"]
console.log("Original array elements", colours2);
colours2.shift()
colours2.shift()
console.log("Remove last element",colours2);

let colours3=["red","black","blue","yellow","lime","magenta","gray"]
console.log("Original array elements", colours3);
colours3.splice(1,5)
console.log("Removing elements from index 1 to index 5",colours3);
// Array lenght
// we can get lenght of the array using the array lenght property
let course=["web","java","python","sql","apptitude"]
console.log(course);
let len=course.length
console.log("Array lenght of course is :"+len);
// Increase  and Decrease the array lenght
// we acn increase and decrease the array lenght using the Jva Script lenght property
let courses=["web","java","python","sql","apptitude"]
console.log("Actual lenght:",courses);

// Increase the lenght of array
courses.length=10;
console.log("After increcing the lenght of array", courses);
courses.length=5;
console.log("After decrecing the lenght of array", courses);

//Iterating through array elements
let student=["Laya","Abhi","Harshitha","Abhishek","siddu"]

console.log(student);
for(i=0;i<student.length-1;i++)
{
    console.log(student[i]);
    
}
//array.for Each() loop
//It is a in-built memthod/function which executes a provided function once for each array elements.
// It dose not return new array and not modofy original array..
// syn.forEach(elementt,index,arr),thisValue);
let students=["Laya","Abhi","Harshitha","Abhishek","siddu"]
console.log(students);
students.forEach(function fun(x){
    console.log(x);
    
})

// Array concatination
let a1=["HTML","CSS","JS","REACT JS"]
let b1=["NODE.JS","EXPRESS.JS"]
console.log(a1);
console.log(b1);
let concatearr=a1.concat(b1)
console.log("cancatination arrar :", concatearr);
// conversion of array to string
// 1.toString
let a11=["HTML","CSS","JS","REACT JS"]
console.log(a11);           //   Array
console.log(a11.toString());// String
// 2.join
var str=a11.join("/")
var str=a11.join("@")
var str=a11.join(" ")
console.log(str);
//reverse  the Array
let a12=["HTML","CSS","JS","REACT JS"]
console.log(a12);
console.log(a12.reverse());

//filter method():It is one of the HOF we all back the function or it given return stmt
var age=[15,20,25,33,100,60,75,5,8,18,22,1,3,32]
console.log(age);
// i want ages b/w 18 and 60
var filAge=age.filter(function(age){
       return age>=18 && age<=60
})
console.log(age);
console.log(filAge);
// even age
var evenAge=age.filter(function(age){
    return age%2==0
})
console.log(age);
console.log(evenAge);
// odd
var oddAge=age.filter(function(age){
    return age%2==1
})
console.log(age);
console.log(oddAge);
// filter    colur less than or equal to 5 characters
var colors=["red","green","yellow","orange","gray","pink","purple"]
console.log(colors);
var fiColor=colors.filter((colorus)=>{
    return colorus.length<=5
})
console.log(colors);
console.log(fiColor);
// removr unwanted date
var arr=["red","green",undefined,"blue",undefined,"orange","yellow",true,"gray",NaN,"pink","purple",null]
console.log(arr);

var unData=arr.filter(function(arr){
    return(typeof arr)=="string"
})
console.log(arr);

console.log(unData);
// map method(): it is used to modify the array by adding,subtraction,multiply
var arrnum=[1,5,6,4,80,75,55,100,1000,44,28,41]
console.log(arrnum);
var mapArr=arrnum.map(function(arrnum){
    return arrnum+20
})
console.log(arrnum);
console.log(mapArr);

var mapArr=arrnum.map(function(arrsub){
    return arrsub-20
})
console.log(arrnum);
console.log(mapArr);

var mapArr=arrnum.map(function(arrmul){
    return arrmul*20
})
console.log(arrnum);
console.log(mapArr);

// add colour word to array in every element
var arrcolour=["red","blue","green","orange"]
console.log(arrcolour);
var addcolour=arrcolour.map(function(arrcolour){
    return arrcolour+ " colour"
})
console.log(arrcolour);
console.log(addcolour);
// convert odd number to even number, but not to change even number
var arrnum=[1,2,3,4,7,5,9,13,16,66,55,83,95,43,27]
console.log(arrnum);
var arrfil=arrnum.map(function(arrnum){
    if(arrnum%2==0){
        return arrnum
    }
    else{
        return arrnum+1
    }
})
console.log(arrnum);
console.log(arrfil);

// flat()
var arrdepth=[1,2,[4,[8,[6]],10]]
console.log(arrdepth);
var arrflat=arrdepth.flat(1)
var arrflat=arrdepth.flat(2)
var arrflat=arrdepth.flat(3)
console.log(arrflat);
 