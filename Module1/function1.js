let function1 = function(x, y) {

    function function2(l) {
        return l * l;
    }

    return function2(function2(x)) + y;
}

console.log(function1(5, 10));