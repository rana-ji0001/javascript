let fruits = ["Green","Yellow"];
fruits.splice(1,0,"Guava","Chicoo");


let ans = fruits.sort().reverse();//this will sort the array alphabatically 
console.log(ans);

let arr = [5,12,8,20,3];

let ans1 = arr.reduce(function(acc,val){
    return acc + val;
},0);
console.log(ans1);

let arr1 = [12,13,14,1,9];
let ans2 = arr1.find(function(val){
    return val<10;
});
console.log(ans2);


//merge two arrays using spread operator 
let a = [1,2];
let b = [3,4];
let c = [...a,...b];
console.log(c);

//Find the Maximum/Minimum: Write a function to find the largest and smallest number in an array without using Math.max().
function minMax(ar){
    ar.sort(function(a,b){
        return a-b;
    });
    let n = ar.length
    console.log("Largest number :- " + ar[n-1]);
    console.log("smallest number :- " + ar[0]);
}
minMax(arr1);
//the nice way to do that with reduce method 
function mnMax(ar){
    const result = ar.reduce(function(acc,val){
        return {
            min: val<acc.min ? val : acc.min,
            max: val>acc.max ? val : acc.max,
        }

    },{min:ar[0],max:ar[0]});
    console.log("Largest number :- " + result.max);
    console.log("Smallest number :- " + result.min);
}
mnMax(arr1)

//remove the duplicates in the array 
let arrd = [1,2,2,3];
let ansd = arrd.filter(function(val,i){
    return arrd.indexOf(val) === i;
});
console.log(ansd);

let anss = arrd.reduce(function(acc,val){
    return acc + val;
},0);
console.log(anss);

//Group by Property: Given an array of objects (like users with ages), 
// group them by a specific property (e.g., all 25-year-olds in one list).
let group = [
    {name : "A",age:25},
    {name : "B",age:24},
    {name : "C",age:24},
    {name : "D",age:25},
]
let ansg = group.reduce(function(acc,val){
    let key = val.age;
    if(!acc[key]){
        acc[key] = [];

    }
    acc[key].push(val);
    return acc;
},{});
console.log(ansg);


//chuncking  Chunking: Split an array into smaller arrays of a specific length
//  (e.g., [1, 2, 3, 4] with a size of 2 becomes [[1, 2], [3, 4]]).
let nwarr = [1,2,3,4];
function chuncking(arr,size){
    let result = [];
    for(let i = 0;i<arr.length;i += size){
        result.push(arr.slice(i,i+size));
    }
    return result;
}
console.log(chuncking(nwarr,2));

