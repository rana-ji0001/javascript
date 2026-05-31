let h1 = document.querySelector("h1");
window.addEventListener("keydown",function(evt){
    if(evt.key === " "){
        h1.textContent = "spc";
    }else{
        h1.textContent = evt.key;
    }
});
let btn = document.querySelector("#btn");
let fileinp = document.querySelector("#fileinp");
btn.addEventListener("click",function(){
    fileinp.click();
});
fileinp.addEventListener("change",function(evt){
    const file = evt.target.files[0];
    if(file){
        btn.textContent = file.name;
        let img = document.createElement("img");
        img.src = URL.createObjectURL(file);
        document.body.appendChild(img);
    }
});
