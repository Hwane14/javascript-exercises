const palindromes = function (str) {
    // Improved Solution
    let regex = /^[a-z0-9]+$/i;
    const cleanString = str
        .toLowerCase()
        .split(" ") // convert to arry and remove spaces
        .filter(char => regex.test(char)) // remove any non alphanumerical characters
        .join("");
    const reversedString = cleanString.split("").reverse().join("");
    console.log(cleanString, reversedString);

    return cleanString === reversedString;
    // Original Solution
//     let i = 0;
//     let j = str.length - 1;
//     let regex = /^[a-z0-9]+$/i;

//     while (i < j) {
//         // Move left pointer until it is on alphanumeric character
//         while (!regex.test(str.charAt(i))) {
//             i++
//         }
//         // Move right pointer until it is on alphanumeric character
//         while (!regex.test(str.charAt(j))) {
//             j--
//         }

//         // Only test if i < j 
//         if (i < j) {
//             if (str.charAt(i).toLowerCase() != str.charAt(j).toLowerCase()) {
//                 return false;
//             }
//             i++;
//             j--;
//         }
//     }
//     return true;
};

// Do not edit below this line
module.exports = palindromes;
