let num = 123456;
let rev = 0;

while( num != 0){
    let lastDigit = num % 10;
    rev = rev * 10;
    rev += lastDigit
    num = Math.floor(num / 10)
}

console.log(rev)