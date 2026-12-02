// // frist questions
// function sayHello()
//     {
//          console.log("Hello world");
//     }
// sayHello();

// //2nd 

// function greet(name)
// {
//     console.log("hello" +name);

// }
// greet("akanksha");

// //3rd

// function mul(a ,b)
// {
//     console.log(a*b);


// }
// mul(3 ,2);
 
// //4th 
// function square(a)
// {
//     console.log("square of " +(a*a));
// }

// square(2);


// //5th

// function evenOdd(n)
// {
//     if(n%2 == 0)
//     {
//         console.log("even");

//     }
//     else{
//         console.log("Odd");
//     }
// }
// evenOdd(2);

function square( a )
{
    return a*a;
}

console.log(square(5));

// function double(n) {
//     return n *2;
// }

// let result = double(7);
// console.log(result);

function checknum(n)
{
    if(n>0){
        return "positive";
    }
else{
    return "negative";
}
}

console.log(checknum(-1));

function greater( a ,b){
    if(a>b){
        return a;
    }
    else{
        return b;
    }
}
console.log(greater(10,7));


function evenOdd(n){
if(n%2==0){
    return "even";
}
else{
    return "odd";
}
}
console.log(evenOdd(8));


// let a= 24
// if(a % 2==0){
//     console.log("even");

// }
// else{
//     console.log("odd");
// }


let a =25;
let b =40;

console.log(Math.max(a,b));
