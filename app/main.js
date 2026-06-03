const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
  prompt: "$ ",
});
rl.on('line',(commad)=>{
  console.log(`${commad}: command not found`)
  if(commad==="exit"){
    rl.close();
    return;
  }
  rl.prompt();
})

rl.prompt();
