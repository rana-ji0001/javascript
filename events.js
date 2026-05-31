//browser m page par harkat krna event raise hojata hai 
// event listner means our action triggers a reaction on the screen
let h1 = document.querySelector("h1");
h1.addEventListener("click",function(){
    h1.classList.toggle("hulu");
    console.log("hululuhulu");
});
let p2 = document.querySelector("p:nth-of-type(2)");
function ab(){
    p2.style.color = "green";
}
p2.addEventListener("mouseover",ab);
p2.removeEventListener("mouseleave",ab);//it will not work until the event is same

let h2 = document.querySelector("h2");
let input = document.querySelector("input");
input.addEventListener("input",function(evt){
    document.body.style.backgroundColor = "grey";
    console.log(evt.data);
    h2.textContent = input.value;
});

let select  = document.querySelector("select");
select.addEventListener("change",function(evt){
    h2.textContent = `${evt.target.value} Device Selected`;

})
