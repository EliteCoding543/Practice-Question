let num = 4;
let count = 1;
// let count = 0;
for(let i = 1; i <= num; i++){
    let result = ""
    
    for(let j = 1; j <= i; j++){
        result += count + " "
        count++
    }
    console.log(result)
}