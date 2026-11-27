const repeatString = function(str, reps) {
    if (reps < 0) { return 'ERROR'; }

    let repeated_string = []
    for (let i = 0; i < reps; i++) {
        repeated_string.push(str);
    }
    return repeated_string.join("")
};

// Do not edit below this line
module.exports = repeatString;
