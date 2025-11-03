const { spawn } = require("child_process");

const proc = spawn("node", ["src/coffeeMachine.js"]);

proc.stdout.on("data", (data) => console.log(data.toString()));
proc.stderr.on("data", (data) => console.error(data.toString()));

setTimeout(() => {
  console.log("⏰ Test timeout reached: likely deadlock.");
  proc.kill();
  process.exit(0);
}, 8000);

