// let details = [{
//     Name: "A",
//     Value: 0
// }, {
//     Name: "a",
//     Value: 1

// }, {
//     Name: "c",
//     Value: 1

// }, {
//     Name: "D",
//     Value: 0

// }]

let arr = [
    { name: "AKANKSHA", value: 10 },
    { name: "Rahul", value: 20 },
    { name: "JOHN", value: 30 },
    { name: "Priya", value: 40 }
];


//for uppercase
for (let element of arr) {
    if (element.name === element.name.toUpperCase()) {

        console.log(element.name,element.value);
        // console.log(element.value);
    }
}

//for lower case value.
// for(let element of arr)
//     {
//     if (element.name === element.name.toLowerCase())
//     {
//         console.log(element.value);
//     }
// }
