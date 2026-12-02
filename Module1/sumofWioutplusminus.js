function sum(a, b) {
    while (b !== 0) {
        let carry = (a & b) << 1;
        a = a ^ b;
        b = carry;
    }
    return a;
}

console.log(sum(5, 3));   // 8
console.log(sum(10, 20)); // 30
console.log(sum(-5, 3));  // -2