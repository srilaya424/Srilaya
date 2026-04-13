//1.getElemantById:to target only one elament with id selector,we use gerElementById
//2. to target multiple elements by using class selector we use getElementsById className
//whenever we use this function, the elenent will be targeting in th form of HTML collection and the elements can be accessed by using its index position

// document.getElementById("head").innerHTML="This is a Heading";

// var allHeadings1=document.getElementsByClassName("heading1")
// console.log(allHeadings1);
// allHeadings1[0].innerHTML="This is heading 1 with index 0"
// allHeadings1[1].innerHTML="This is heading 1 with index 1"
// allHeadings1[2].innerHTML="This is heading 1 with index 2"

// var allHeadings2=document.getElementsByClassName("heading2")
// allHeadings2[0].innerHTML="This is a heading 2"
// allHeadings2[1].innerHTML="This is a heading 4"
// //get element by tagname
// var h2Tag=document.getElementsByTagName("h2")
// console.log(h2Tag)

// h2Tag[1].innerHTML="This is a head tag with index 1"
// h2Tag[0].innerHTML="This is a head tag with index 0"
// h2Tag[2].innerHTML="This is a head tag with index 2"

// var paraTag=document.getElementsByTagName("p")
// console.log(paraTag)

// paraTag[2].innerHTML="This is a para tag with index 2"
// paraTag[0].innerHTML="This is a para tag with index 0"
// paraTag[1].innerHTML="This is a para tag with index 1"

// var spanTag=document.getElementsByTagName("span")
// console.log(spanTag)

// spanTag[0].innerHTML="This is a span tag with index 0"
// spanTag[1].innerHTML="This is a span tag with index 1"
// spanTag[2].innerHTML="This is a span tag with index 2"
// //get elementes by name
// var headTags=document.getElementsByName("headings")
// console.log(headTags)
// headTags[1].innerHTML="This is a headings tag with index 1"
// headTags[2].innerHTML="This is a headings tag with index 2"
// headTags[0].innerHTML="This is a headings tag with index 0"
// var headTags=document.getElementsByName("headings")
// console.log(headTags)
// headTags[1].innerHTML="this is a heading with index 1"
// headTags[2].innerHTML="this is a heading with index 2"
// headTags[0].innerHTML="this is a heading with index 0"

//queryselector (if it is a single element)

// document.querySelector("#division").innerHTML="This is a division tag"
// document.querySelector(".bold").innerHTML="This is a bold tag<br>"
// document.querySelector("i").innerHTML="This is a italic tag"

//querySelectorAll

var diviIdTags=document.querySelectorAll("#divition")
var boldClasstags=document.querySelectorAll(".bold")
var ittalictags=document.querySelectorAll("i")

console.log(diviIdTags);
console.log(boldClasstags);
console.log(ittalictags);
diviIdTags[0].innerHTML="this is a divition tag with index 0"
diviIdTags[1].innerHTML="this is a divition tag with index 1"
diviIdTags[2].innerHTML="this is a divition tag with index 2"
boldClasstags[0].innerHTML="this is a bold tag with index 0"
boldClasstags[1].innerHTML="this is a bold tag with index 1"
boldClasstags[2].innerHTML="this is a bold tag with index 2"