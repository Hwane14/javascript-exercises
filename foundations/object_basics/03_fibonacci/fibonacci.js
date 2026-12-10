const fibonacci = function(member) {
    if (!Number.isInteger(member) || member <= 0) {
        return "OOPS";
    }

    let a = 1, b = 1;

    for (let i = 1; i < member; i++) {
        // make a equal to b and b equal to the sum of a (original) and b
        let temp = a;
        a = b;
        b = temp + b;
    }

    return a;
};

// Do not edit below this line
module.exports = fibonacci;
