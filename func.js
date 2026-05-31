
//1st way function declaration (function statements)
function dance(){
     console.log("dance");

}
//2nd way function expressions **************************
let fnc = function(){
    console.log("Yaad Rkhna Seekh");
}
fnc()

//3rd way ARROW FUNCTION*************************
let fnc1 = () => {
    console.log("Kuch To krle jindagi mai");
}

//examples ***********
function naach(sc){
    console.log(`${sc} naach raha hai`);

}
naach("ghoda");
naach("gadha");
naach("bhed");


//*************** */

let add = function(){ // these v1 and v2 are called parameters
    v1 = Number(prompt("Write 1st value"));
    v2 = Number(prompt("Write 2nd Value"));
    console.log(`Sum of ${v1} and ${v2} = ${v1+v2}`)
}
// add() // these v1 v2 are called arguments

// a new way to pass parameters to a function*************
function abcd(...val){ //this is called rest and spread operator 
    console.log(val);
}
// if ... it is placed in function parameter then it is called rest operator
//agr wo arrays and objects m lage to woh spread operator hai
abcd(1,2,3,4,5,6,7,8,9,10); //this is an array

//rest operator plus parameters, it should be last operator, only one rest param is allowed

function abcd1(a,b,c, ...val){
    console.log((a + b + c), val)
}
abcd1(1,2,3,4,5,6,7,8,9)

/// return keyword uses
function re(){
    return 12;
}
let val = re();
console.log(val);

//1st class functionsss :- you can treat them like values and use them as values

function abce(val){
    val();
}
abce(function(){
    console.log("Hey How are you doing");
})

//***** */ High Order Function :- which return a function and accept a fucntion in its parameter
function ab(val1){
    return function(){
        console.log("This is Higher Order Functions");
    }
}
ab()() // this is a hof function 


//** */ Pure Vs Impure functions
//Pure :- which do not change the outside value 
let a = 12;
function hui(){
    console.log("hehehe"); // it didn't change anything outside
}

//impure :- which changes outside value
function hui1(){
    a++;
}


//Clousers :-  a functions which returns one more function and the returning funcions will always use the parenting function's variable 
function ac(){
    let c = 12;
    return function(){ //this function will always use (a) parent function variable
    }
}

//lexical scoping you can not access a variable outside of a function if it is initialize inside 
function a(){
    let a1 = 12; // only accessed in function a
    function b(){
        let b1 = 13; // only accessed in function b
        function c(){
            let c1 = 12; // only accessed in function c
        }
    }
}


//IIFE :- don't give name to the function but put it in a braces and call it directly
(function (){
    console.log("Immediate Invoke Function Expression")
})();

//hoisting only works in the function decalaration not in function expressions

