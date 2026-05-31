//DOM :- Document Object Model 
//DOM Tree Structure : node, element , text, comment 
//DOM == Body 


//1. Selecting element from the html 
//2. Text changing
//3. CSS changing
//4. attribute
//5. event listeners
//how to select anything in js
//document.getElementsByClass()

let abcd = document.getElementsByClassName("abcd");//it will give me array like structure 

let abce = document.querySelector("h1") //always select 1st 
let abcf = document.querySelectorAll("h1");


//manipulate 
console.dir(abce);
abce.innerText = "Hi Karan Rana"; //change the text 
// .innerHtml :- if we want to change html 


//attribute manipulation ; attribute : things like href,src in tags 
let a = document.querySelector("a");
a.setAttribute("href","https://www.google.com")
console.log(a.getAttribute("href"));



//creating an element in the html tag 
let h2 = document.createElement("h2");
h2.textContent = "Creating an element";
document.body.appendChild(h2); //append at the last , 
// prepend :- at the first


//style updates using .style and classList ;; it means changing css from the js

h2.style.color = "green";
h2.style.fontFamily = "sans-serif";


//you can also attach a class by selecting a element
h2.classList.add("hulu") //if you want to remove then .remove
//.classList.toggle() :- agr lagi hai to htado , nhi to lgado
