const add = function(a, b) {
	return a + b;
};

const subtract = function(a, b) {
	return a - b;
};

const sum = function(array) {
	return array.reduce((sum, val) => sum + val, 0);
};

const multiply = function(array) {
  return array.reduce((product, val) => product * val);
};

const power = function(b, e) {
  return b ** e;
};

const factorial = function(a) {
	let factorial = 1;
  for (i = a; i > 1; i--) {
    factorial *= i;
  }
  return factorial;
};

// Do not edit below this line
module.exports = {
  add,
  subtract,
  sum,
  multiply,
  power,
  factorial
};
