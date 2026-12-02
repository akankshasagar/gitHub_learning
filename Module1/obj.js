const list = [
    {
        Name: "Gita",
        Age: 10
    },
    {
        Name: "rita",
        Age: 110
    },
    {
        Name: "pita",
        Age: 102
    },
    {
        Name: "sita",
        Age: 10
    },
    {
        Name: "pGita",
        Age: 140
    }, {
        Name: "kGita",
        Age: 100
    }

];
// smallest : "XYZ"
// Largest : "ABC"
let sma = Infinity;
let bigest = -Infinity;
let samname = '';
let bigestName = '';

for (let i = 0; i < list.length; i++) {

    if (list[i].Age > bigest) {
        bigest = list[i].Age;
        bigestName = list[i].Name;
    }
}
console.log("Smallest:", sma, samname);
console.log("Largest:", bigest, bigestName);