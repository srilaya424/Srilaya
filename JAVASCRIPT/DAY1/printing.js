console.log('This is an output interept on browser console');
console.log(10*5);
console.log( console);
console.error('This is my error, my error my wish');
console.info('this is an information');
console.warn('this is warning message');
console.table([{ Name:'Laya',Desig:'Student',age:'19'},
               { Name:'Harshi',Desig:'Student',age:'21'},
               { Name:'Abhi',Desig:'MBA',age:'23'},
               { Name:'Siddu',Desig:'job',age:'23'}
])
console.group("Student")
console.log('Name:laya');
console.log('Desig:Student');
console.log('age:19');
console.log('study:Degree');
console.log('stream:mpcs');
console.groupEnd("Student")


console.time("page loads");
console.timeEnd("page loads")


console.count("click button");
console.count("click button");
console.count("click button");
console.count("click button");
console.count("click button");

console.assert(10>20, 'Condition faild')
console.dir({ Name:'Harshi',Desig:'Student',age:'21'},);