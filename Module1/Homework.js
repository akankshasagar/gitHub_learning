const str = "Dheeraj";
let a = 10;
let b = 40;


b *= a; // 400
b %= 10; //0
console.log(b);
b /= 1; // 0
b += 50; //b = b + 50 ; b = 50;;
console.log(a); // s is still 10

b += 0;
b = a; /*here a is 10 and b is 50, put value of a into b
b becomes 10 ie b = 10 */

console.log(b); // 10


b = (a + 10) + a % 20 + b * 9;
// b = (10 + 10) + 10 % 20 + 10 * 9;
// b = 20 + 10 + 90
// b = 120

b -= 8;// 112
console.log(b * a); //112*10 = 1120