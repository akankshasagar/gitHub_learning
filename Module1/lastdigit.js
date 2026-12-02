/*let x = 2828820918181
let sumDigit;

for (x; x > 0; x = Math.floor(x/10))
{
    sumDigit = sumDigit +(x %10);
    
    
}
console.log(sumDigit);
if (sumDigit % 3 == 0){
        return(yes);
    }
    else{
        return(no);

    }*/

       
       
 let count = 0;
 let digitSum = 0;

 let x = 2245786;

 for (x; x > 0; x = Math.floor(x / 10))
 {
     let lastDigit = x % 10
     digitSum += lastDigit;
     count++;
 }
 console.log(digitSum);
