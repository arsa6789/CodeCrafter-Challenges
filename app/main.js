const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
  prompt: "$ ",
});
rl.on('line',(commad)=>{
  if(commad==="exit"){
    rl.close();
    return;
  }
  else{
      console.log(`${commad}: command not found`)
  }
  if(commad==="echo "){
    console.log(commad.slice(5))
  }
  else{
    console.log(`${commad}: command not found`)
  }
  rl.prompt();
})

rl.prompt();
