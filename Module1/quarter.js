const readline = require("readline").createInterface({
    input: process.stdin,
    output: process.stdout
});

readline.question("Enter month number: ", (input) => {
    let month = Number(input);

    switch (month) {
        case 1:
        case 2:
        case 3:
        case 4:
            console.log("Quarter 1");
            break;

        case 5:
        case 6:
        case 7:
        case 8:
            console.log("Quarter 2");
            break;

        case 9:
        case 10:
        case 11:
        case 12:
            console.log("Quarter 3");
            break;

        default:
            console.log("Invalid month");
    }

    readline.close();
});