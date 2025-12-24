import { CommandsRegistry, registerCommand, runCommand } from "./commands.js";
import { handlerLogin } from "./handle_login.js";
import { handlerRegister } from "./handle_register.js";

async function main() {
  const registry: CommandsRegistry = {};

  registerCommand(registry, "login", handlerLogin);
  registerCommand(registry, "register", handlerRegister);

  if (process.argv.length < 3) {
    console.log("enter a command name atleast");
    process.exit(1);
  }

  const cmd = process.argv[2];
  const args = process.argv.slice(3);

  await runCommand(registry, cmd, ...args);

  process.exit(0);
}

main();
