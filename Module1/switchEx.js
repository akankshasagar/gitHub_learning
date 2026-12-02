// taffic light color

let color = "Red";

switch (color)
{
    case "Red" :
        {
            console.log("Stop");
        break;
        }
    
    case "Yellow":
        {
            console.log("Keep going");
        break;
        }    

    case "Green":
        {
            console.log("go");
            break;

        } 
    default :
    {
        console.log("keep driving");
    }       
}


let day = 3;

switch (day) {

    // Write your cases here


case 1 : 
console.log("mondays");
break;

case 2 : 
console.log("tuesday");
break;

case 3 : 
console.log("wensday");
break;
case 4 : 
console.log("thursday");
break;
case 5 : 
console.log("friday");
break;

case 6 : 
console.log("saturday");
break;

case 7 : 
console.log("sunday");
break;

default:
    console.log("invalid day")
}

let a = 10;
let b = 5;
let operator = "+";

switch (operator) {
    // Your code here
case "+":
    console.log(a+b);
    break;

case "-" :
    console.log(a-b);
    break;
    
case "*" :
    console.log(a*b);
    break;
    
case "/":
    console.log(b/a);
    break;
    
default:
    console.log("invaild operation");
    
}