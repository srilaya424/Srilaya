var str = "this is a string"
// var str='45'
console.log(str);
console.log( typeof str, str);

var num1=45.5;
var num1=-45;
var num1=45
console.log(num1)
console.log(typeof num1,num1);

// NaN
var num2=NaN;
console.log(num2);
console.log(typeof num2,num2);


// undefind
var numb=undefined;
console.log(numb)
console.log(typeof numb,numb);

// boolean
var bool=true;
var bool=false;
console.log(typeof bool,bool);

// null
var no=null;
console.log(typeof no,no);

// bigint
var bignum=BigInt(3426534164273546524n);
// var bignum=BigInt(dsfszghsxgvd);
console.log(typeof bignum,bignum);

// symbol
// the symbol datetype is used to cerate objrcts, which will always be uniqye, this objects, can be created by specifying inside the symbol constructor.

var sym1=Symbol("fool");
var sym2=Symbol("fool");
console.log(typeof sym1,sym1);
console.log(sym1==sym2);
 
var sym1=Symbol.for("fool");
var sym2=Symbol.for("fool");
console.log(typeof sym1,sym1);
console.log(sym1==sym2);
