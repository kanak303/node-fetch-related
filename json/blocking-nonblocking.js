const fs = require("fs");

console.log("Start");

// Blocking file read
const data = fs.readFileSync("file.txt", "utf8");
console.log(data);

console.log("End");



console.log("Starting");

setTimeout(() => {
  console.log("Time is out");
  
}, 2000);
console.log("Ending");


console.log("Start");

// Heavy task in main thread
let sum = 0;
for (let i = 0; i < 1e9; i++) {
  sum += i;
}
console.log("Sum:", sum);

console.log("End");
