// implicity typecasting: number+string gives string
// number%string gives number
// number==string gives boolean
// number===string gives boolean
var str="45"
var num=45
console.log(typeof str,str);
console.log(typeof num,num);
console.log(typeof (num+str),(num+str));
console.log(typeof (num%str),(num%str));
// == check only values
console.log(typeof (num==str),(num==str));
// === cjeck both values and datatype
console.log(typeof (num===str),(num===str));