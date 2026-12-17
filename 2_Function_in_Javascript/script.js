// function greet() {
//     console.log("Hello World!")
// }

// greet()

// function greet(name) {
//     console.log("Hello " + name + ":")
// }

// greet("Aditya")

// let multiply = function(x, y) {
//     return x * y;
// }

let multiply = (x, y) => x * y;

console.log(multiply(7, 7));

let sum = (a, b) => {
  let result = a + b;
  return result;
};

console.log(sum(2, 10));

let mul = (a, b = 10) => {
  let result = a * b;
  return result;
};

console.log(mul(5));
