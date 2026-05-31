let marks = [10,20,30,40,50];
//creating array in different ways
let arr = []; // this is one way 
let arr1 = new Array(); // this is the second way of creating an array 


//************Modify arrays */
marks[2] = 12;


//*********Array's Methods********* */
//Push Method
let arrr = [1,2,3,4,5,6]
arrr.push(500); //push a new value at the end 

//Pop method
arrr.pop();//delete one value from the last

//shift method
arrr.shift(); // it delete the value from the 1st end 

//unshift method
arrr.unshift(0); //it add this value at the starting 

//spilice method 
arrr.splice(2,1)// it will remove 1 value from the index 2nd
//can Also add the elements to that index
//change in original array


//slice method 
let newarr = arrr.slice(1,4) // it return a new copy array from the 1st index to 4th value in arr
//main array remains unchanged

//reverse method
arrr.reverse() // it will reverse the original array do not give copy of it


//sort method 
let narr = arrr.sort(function(a,b){
    return a - b; //ascending order if we do b - a this will be descending order

});
console.log(narr);



//************************ */
//Map method 
//sort , map , filter , reduce , for each they all accepts a function 

let ar1 = [12,23,44,32,21];
//ForEach 
ar1.forEach(function(val){ //perform the specific operation on each value in array
    console.log(val+5); //we do not need to return in it 
});//this only returns the value from the array after performing function on them



//Map :- it returns a new array after performing action on that every element on array
//always think of a blank array whenever there is map with that much spaces on the original array
let newar1 = ar1.map(function(val){ // we need to return it
    if(val > 20) return val; // this only returns val which are greater than 20 and return undefined at the places where the val are the less than the 20
});
//when to use map :- jab bhi hme 1 arr se nya arr bnana ho aur wo nya arr nyi val rakhega


//filter :- think on a blank array always

let filtarr = ar1.filter(function(val){ //return those values which meets the conditiion
    if(val<30) return true; //return arr where values are less than 30
});//if return true than that value remains in new arr if false than this value will not be present in the new arr
console.log(filtarr);




//************************Reduce , find , some , Every  */
//reduce method :- reducing the whole array into a single value 
let ar2 = [1,2,3,4,5,6,7];

let ans = ar2.reduce(function(accumulator,val){
    return accumulator + val;
},0); //this 0 is the value of accumulator 
//accumulator :- variable this remember its value after running again and again
//whenever this returns value after performing operation on it it goes to the accumulator
//whatever the last value of that accumulator it will come into the ans
console.log(ans);

//find method ************************************
let a1 = [
    {id : 1, key: 1},
    {id : 2, key: 2},
    {id : 3, key: 3},
]
let va  = a1.find(function(val){
 return val.key === 3;
}); // return the 1st matching val when that condition matched
console.log(va);


//some
let any = ar2.some(function(val){
    return val > 6; //it will tell that this that val 
    // greater than 6 is present in the array or not in the form of true and false

});
console.log(any);

//every method :- it tells that everyelement is passing that condition or nor
ar2.every(function(val){
    return val > 5; //if every element passing that
    //  condition in then it will return true otherwise false
});


//********************** */Destructuring and Spread operator
let arr2 = [1,2,3,4,5,6];
let [a,b] = arr2; //it is taking two first elements out of that array
let[x,y,,z] = arr2; // it will skip third element
console.log(x,y,z);
// this is called destructuring 

//spread operators
// let arr3 = arr2 // this copy refernce of that array changes will reflect in both arrays
//so how to copy an array 
let arr3 = [...arr2];