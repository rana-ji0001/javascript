let multiply = (a,b) => { //fat arrow function 
    return a * b;
};
console.log(multiply(5,8));


function scores(...val){
    let total = 0;
    val.forEach(function(val) {
        total = total + val;
    });
    return total;

}
console.log(scores(12,14,15,16));
function abcd(val){
    val();
}
abcd(function(){
    console.log("Hello Bitch")
}); 

//clouser
function outer(){
    let count = 0;
    return function(){
        count++;
        console.log(count);

    }
}
const counter = outer();
counter();
counter();


//BMI calculator 
function bmi(weight,height){
    return weight/(height * height);

}
console.log(bmi(70,1.8).toFixed(2));

//discount calculator 
function discountCal(discount){
    return function(price){
        return price - price * (discount/100);
    }
}
let ten = discountCal(10);
let twenty = discountCal(20);
console.log(ten(1200));
console.log(twenty(1200));

function greeting(c,d){
    console.log(`${c},${d}`);

}
greeting("Hi","John");

function calculateTotal(price,taxRate){
    if(taxRate > 0){
        return price + price*(taxRate/100);
    }
    return price + price*(18/100);
}
function calculateTotal1(price , taxRate = 18){
    return price + (price * (taxRate/100));
}
console.log(calculateTotal1(1000,20));

//master function 
function add(a,b){
    return a + b;
}
function sub(a,b){
    return a - b;
}
function mil(a,b){
    return a * b;
}
function div(a,b){
    return a / b;
}
function master(a,b,c){
    return c(a,b);
}
console.log(master(2,3,add));

function outer1(x){
    return function(y){
        return x + y;
    }
}
console.log(outer1(5)(6));


//hof
function toLower(s){
    return s.toLowerCase();
}
function toUpper(s){
    return s.toUpperCase();
}
function formatText(s,f){
    return f(s);
    
}
console.log(formatText("RANA",toLower));
console.log(formatText("rana",toUpper));

//secret password
function vault(){
    let secretPass = "rana123";
    return function checkPass(input){
        if(secretPass === input) return true; //you can also write secretPass === input
        return false;
    }
}
let myVault = vault();
console.log(myVault("xxxx"));
console.log(myVault("rana123"));


//iife
(function(){
    let tempdata = "hellobrother";
    console.log(tempdata);
})();
function jaadu(){
    console.log("Hello rana");
}
setTimeout(jaadu,3000) // we have to right a function in it 


//tricks
function initialize(){
    let counter = 0;
    return function (){
        if(counter == 0){
            console.log("hello sir")
        }
        counter++;
    }
}
let int = initialize();
int();
int();

//deep nesting 
function deep(x){
    return function(y){
        return function(z){
            return function(a){
                console.log(x+z+y+a);
            }
        }
    }
}
deep(1)(2)(3)(4);