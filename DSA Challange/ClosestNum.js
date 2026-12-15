let num = 17;
let num2 = 6;

let lower = Math.floor(num / num2) * num2;
let upper = lower + num2;

let result = (num - lower <= upper - num) ? lower : upper;

console.log(result);