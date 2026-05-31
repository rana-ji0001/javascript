//var -es5 part let,const - es6 part
//var -- window add , function scoped , can declare again (same name), can reassign value


// var username = "Rana"; //intitialization
// var a; //decalaration
// let a = 12;
// const a = 11;


// var a = 10;
// var a = 12;  you can declare the var again but not the let and const 

let a = 10; //we can initialize the let variable again but the we'll not use the let keyword again in initialization
a = 20;


const discount = 12; // you can't change variable and you cant declare or initialize it again


//scope - Function , global , block({})
// we can use var as global scope because when the code runs it will auto goes inside a function 
//var is available in the nearest parent function 


//let is a block scoped variable only used in {}
// we can't redeclare but can reassign value

function name() {
    if (true) {
        let b = 10; // this let is only accessed in the if block
    }
}

//temporal dead zone - the area in which JS know that variable exist but it can't access at that point 
console.log(b)

//these lines are tdz(this thing is only avaialable in let and const)

let b = 12;// it will give me an error can access value before assign

//but if we do the same thing with the var it will say undefined

//hoisting - ek variable ko jab js m bnate hai toh woh 2 hisso m divide ho jaata hai uska declare wala part upar chla jaata hai aur inititalization wala part niche reh jaata hai
// this happens in every keyword but the keyword let and const give error
// hoisting
// console.log(a)
// var a = 12:  // it will go to the top 




