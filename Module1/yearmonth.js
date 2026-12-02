let x = 1000;

let year = Math.floor(x/300);
x = x % 300;

let month = Math.floor(x / 30 );
x = x % 30;

let day = x;

console.log(year,"Years");
console.log(month,"Month");
console.log(day,"Days");