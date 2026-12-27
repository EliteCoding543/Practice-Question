let n = 5;
let m = 4;

for(let i = 1; i <=n; i++){
    let result = "";
    for(let j = 1; j <=m ; j++){
        if(i === 1 || i === n || j === 1 || j === m){
            result += "*"  
        }
        else {
            result += " "
        }
    }
    console.log(result)
}