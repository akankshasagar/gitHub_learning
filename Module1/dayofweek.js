const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.on('line', (input) => {

   
  switch(input)
  {
    case '1' :
    console.log("monday");
    break;
    case '2' :
    console.log("Tuesday");
    break;
    case '3':
    console.log("wensday");
    break;
    case '4':
    console.log("thursday");
    break;
    case '5':
    console.log("friday");
    break;
    case '6':
    console.log("saturday");
    break;
    case '7' :
    console.log("sunday");
    break;
    default:
    console.log("invalid day")

  }
});