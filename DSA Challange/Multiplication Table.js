let num = 2;
let result = ""
for(let i = 1; i <= 10; i++){
    result += i * num + " "
}
process.stdout.write(result.trim())

// console.log() always appends a newline. an extra console.log(" ") adds a blank line.
// Use process.stdout.write(...) if you need to avoid the trailing newline.
