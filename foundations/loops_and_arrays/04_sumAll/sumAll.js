const sumAll = function(a, b) {
    if (Number.isInteger(a) && Number.isInteger(b) && a >= 0 && b >= 0) {
        small = Math.min(a, b);
        big = Math.max(a, b);

        sum = 0
        for (let i = small; i < big + 1; i++) {
            sum += i;
        }

        return sum;
    }

    return 'ERROR';
};

// Do not edit below this line
module.exports = sumAll;
