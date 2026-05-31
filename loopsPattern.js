let num = 12345;
count = 0;


while (num > 0) {
    count++;
    num = Math.floor(num / 10);
}
console.log(count);

for(let i = 0; i<4;i++){
    console.log(i);
}

let str  = prompt("Pass the value here");
let result = '';
for(let i = str.length-1 ; i >=0;i--){
    result += str[i];
    console.log(result);
}

