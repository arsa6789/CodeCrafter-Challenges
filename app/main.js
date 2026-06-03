const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
  prompt: "$ ",
});
rl.on('line',(commad)=>{
  console.log(`${commad}: command not found`)
  rl.prompt();
})

rl.prompt();
