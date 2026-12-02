let a = 'Akanksha';
const b = 10;
 
let var1 = false;
 
let c = a || b || var1;
console.log(c); // Rajet

let c1 = a && b && var1;
console.log(c1); //false
 
let c2 = a && b || !var1;
console.log(c2);//10

let d = (a==b);
console.log(d); // false

const k = '1000';
let k1 = 1000;

let k2 = (k ==k1);
console.log(k2); // true
k2 =(k===k1);
console.log(k2);//false

console.log('0 ' * '1'); // 0
console.log(!('a' * 1));// true
