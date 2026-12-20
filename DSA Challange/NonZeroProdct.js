let num = 120340205;
let Prod = 1;

while(num != 0){
   let lastDigit = num % 10;
   if(lastDigit != 0){
        Prod = lastDigit * Prod
   }
   num = Math.floor(num / 10)
}
console.log(Prod)