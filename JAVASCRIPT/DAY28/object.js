// creating user object
var userObj={
    First_Name:"laya",
    Last_Name:"Ravula",
    Designation:"Triner",
    Mobile_Number:9391520314,
    45:"Data",
    fullName:function(){
        return this.First_Name+ " "+this.Last_Name
    }//this keyword gives current object, here current object is userob
}
console.log(userObj);
console.log(userObj.First_Name);
console.log(userObj.Mobile_Number);
// console.log(userobj.45)   //Error
console.log(userObj.fullName());


// by using array also we can access the data
console.log(userObj["First_Name"]);

// if data should be in number we cannot use dot natation in that case we use array
console.log(userObj[45]);
  
// Create object which is going to perform arthematic operations
var ariOp={
    add:function(num1,num2){
        return (num1+num2);
    },
    sub:function(num1,num2){
        return (num1-num2);
    },
    mul:function(num1,num2){
        return (num1*num2);
    },
    mod:function(num1,num2){
        return (num1%num2);
    },
    div:function(num1,num2){
        return (num1/num2);
    },
    exp:function(num1,num2){
        return (num1**num2);
    }
}
console.log(ariOp.add(4,8));
console.log(ariOp.sub(4,8));
console.log(ariOp.mul(4,8));
console.log(ariOp.mod(4,8));
console.log(ariOp.div(4,8));
console.log(ariOp.exp(4,8));

// 3.creating object by using constructor
var userObj1=new Object()
console.log(userObj1);
// there is no key and value we hava to insert
userObj1.uFirstNAME="Srilaya"
userObj1.ulastNAME="Ravula"
userObj1.mon_num=9391520314
userObj1.email="laya@gmail.com"
userObj1.fullName=function(){
        return this.uFirstNAME+ " "+this.ulastNAME
    }

console.log(userObj1);
console.log(userObj1.fullName());

// 4. we can create our own constructor , by using that constructor we can create a object
// constuctor pascal casing, object camal casing
var Employeedetails=function(fName,lName,Sal,Desig,empid){
    this.first_name=fName
    // before this keyword employeeDetails is a function after declaring it is a constructor
    this.last_name=lName
    this.salary=Sal
    this.job=Desig
    this.empno=empid
}
// above is created function constructor
console.log(Employeedetails);
var laya=new Employeedetails("Abhi","Ravula",100000,"IPS","IPS04")
console.log(laya);
 
// bank oparation
function bankOperation(owner,balance){
    this.owner=owner
    this.balance=balance

// deposit
this.deposit=function(amount){
    this.balance+=amount
    console.log(`${this.owner} deposited amount of ${amount} ₹: New balance ${this.balance}`);
    
}
// withdrawn
this.withdrawn=function(amount){
    if(this.balance>=amount)
    {
        this.balance-=amount
        console.log(`${this.owner} withdrawn amount ${amount} ₹. New balance ${this.balance}`);
        
    }
    else{
        console.log(`Insufficient funds or balance`);
    
        
    }
}
}
console.log(bankOperation);
var laya=new bankOperation("laya",1000)
console.log(laya);
laya.deposit(10000)
laya.withdrawn(20000)



// Write a object for order management system where we should collect orderid and customer name, and we should perform the fuction like add item, remove item, caluculate total????????????????