// sort syntax = arrayName.sort();

// let arr = [1,3,78,null,5,7,0];
// // arr.sort();
// // console.log(arr);

// function compare(a,b){
//     return b - a ; //decressing order
//     //return a - b ; // incressing order
// }
// arr.sort(compare);
// console.log(arr);
// //return b - a ;

let arr = [2,4,3,1994,3,28292,2,27272,26474];
//sort then increse

function compare( a ,b){
    return a - b ;
}
arr.sort(compare);
console.log(arr);

//change the value of index 8th to 10.

arr[8]= 10; // to add or push new value syntax in array
console.log(arr);

// decresing order
function compare1( a ,b){
    return b - a ;
}
arr.sort(compare1);
console.log(arr);

 // done with output, first got a error of 
 // function then change the name of function
 // to campare1 then got the decresing value correct


