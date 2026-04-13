var user={
    name:"laya",
    mobnum:9391520314,
    gmail:"laya@gmail.com"
}
console.log(user);
// syntax: Object.objmethod(objname)
// key: return array of property names(Keys)
console.log(Object.keys(user));
// value:return array of property value
console.log(Object.values(user));
// entries (key-values)
console.log(Object.entries(user));
// use a loop
for(let [key,value] of Object.entries(user)){
    console.log(key,value);
    
}
var user={
    name:"laya",
    mobnum:9391520314,
    gmail:"laya@gmail.com"
}
// console.log(user);
// Object.freeze(user);
// user.desig="Trainer";
// console.log(user);
// delete user.name;
// console.log(user);

// Whenever the object is in freeze we canot update and delete

// Object.seal(user)
// console.log(user);
// user.name="abhi"
// console.log(user);
// delete user.mobnum;
// console.log(user);

// Whenever the object is in SEAL we can update but we cannot delete

// hasOwnproperty
var user1={
    name:"laya",
    mobnum:9391520314,
    gmail:"laya@gmail.com"
}
console.log(user1.hasOwnProperty("name"));

// in operator
console.log("names" in user1);


// assign: Syntax:object.assign(source,target):copies properties from source to EventTarget(object merging)
var a={x:1}
var b={y:5}
let result=Object.assign({},a,b)
console.log(result);
