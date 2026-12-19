let num = 4;
let str = ""
let count = 0;
for(let i = 1; i < num; i++){
    for(let j = 1; j <= i; j++){
        str += j + count + " "
        console.log(str)
    }
    
}