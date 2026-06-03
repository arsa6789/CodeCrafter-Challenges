const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
  prompt: "$ ",
});
rl.on('line',(command)=>{
  const commands = {
    echo: (args) => {
      console.log(args.join(' '));
    },
    type: (args) => {
      const name = args[0];
      if (commands[name]) {
        console.log(`${name} is a shell builtin`);
      } else {
        console.log(`${name}: not found`);
      }
    },
    exit: () => {
      rl.close();
    },
  };

  function executeCommand(input) {
    const [commandName, ...args] = input.trim().split(/\s+/);
    if (commands[commandName]) {
      commands[commandName](args);
    } else {
      console.log(`${input}: command not found`);
    }
  }

  executeCommand(command);

  if (command.trim() !== 'exit') {
    rl.prompt();
  }
})

rl.prompt();
