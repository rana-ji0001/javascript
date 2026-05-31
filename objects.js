//objects :- are the key value pairs 
//key can be boolean , number ,string 
//value can be anything

let obj = {
    age : 22,
    name : "rana",
    khana : "daal chawal"
};

//how to access the object 
console.log(obj.age)
console.log(obj['name'])
//we can't access like 
//this is called dot vs braces notation
let aa = "name";
obj.aa;//it dont work like that because it tries to find .aa in the object 
obj[aa] //it will work because it takes "name" over aa 
console.log(obj.aa);
console.log(obj[aa]);


const user = {
    name : "rana",
    address : {
        city: "Karnal",
        pin: 132046,
        location:{
            lat : 22.2,
            lng : 77.5,
        },
    },
};

//if we wants to access anything int the object 
console.log(user.address.location.lat);

//for in loops in object
for(let key in user){
    console.log(key);
    console.log(user[key]);
}

//return the keys in type of array 
console.log(Object.keys(user)); //it will give me arrya of arrays


//spread operator 
let obj2 = {...user};// if we make changes in obj2 it will be reflect into the user object
//  also this happens in nested object 

//copy objects
let obj3 = Object.assign({},obj); //if we give something in {} like {price:"infinity"} then it will add this thing also in the obj 

//deep cloning
//we do it with json.stingfy
let obj4 = JSON.parse(JSON.stringify(user));
console.log(obj4);
//if we change the city of this obj4 then it will not reflect into the user 

//optional chaining if we some key dont exists in the object
//user?.location?.city if something do not exists it will not give error but undefined

//destructuring
let {lat} = user.address.location;
let {"name" : firstname} = user;
//i am getting name from the user and giving this variable name = firstname 
//so if i write firstname it will give me rana from the user

//Object.entries() :- it will give me array of arrays
Object.entries(user).forEach(function(val){
    console.log(val[0]+ ": " + val[1]);
})

//how to dynamically assign the property into the object 
const key1 = "role";
let obj5 = {
    name : "karan",
    [key1] : "admin"
}
