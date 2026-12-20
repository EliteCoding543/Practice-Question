let num = 12345;

let Prod = 1;

while(num != 0){
    let lastDigit = num % 10;
    Prod = Prod * lastDigit;
    num = Math.floor(num / 10)
}
console.log(Prod)