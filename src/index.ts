import { CommandsRegistry, registerCommand, runCommand } from "./commands.js";
import { handlerAddfeed } from "./handle_addfeed.js";
import { handlerAgg } from "./handle_agg.js";
import { handlerFeeds } from "./handle_feeds.js";
import { handlerFollow } from "./handle_follow.js";
import { handlerFollowing } from "./handle_following.js";
import { handlerLogin } from "./handle_login.js";
import { handlerRegister } from "./handle_register.js";
import { handlerReset } from "./handle_reset.js";
import { handlerUnfollow } from "./handle_unfollow.js";
import { handlerUsers } from "./handle_users.js";
import { middlwareLoggedin } from "./middleware.js";

async function main() {
  const registry: CommandsRegistry = {};

  registerCommand(registry, "login", handlerLogin);
  registerCommand(registry, "register", handlerRegister);
  registerCommand(registry, "reset", handlerReset);
  registerCommand(registry, "users", handlerUsers);
  registerCommand(registry, "agg", handlerAgg);
  registerCommand(registry, "addfeed", middlwareLoggedin(handlerAddfeed));
  registerCommand(registry, "feeds", handlerFeeds);
  registerCommand(registry, "follow", middlwareLoggedin(handlerFollow));
  registerCommand(registry, "following", middlwareLoggedin(handlerFollowing));
  registerCommand(registry, "unfollow", middlwareLoggedin(handlerUnfollow));

  if (process.argv.length < 3) {
    console.log("enter a command name atleast");
    process.exit(1);
  }

  const cmd = process.argv[2];
  const args = process.argv.slice(3);

  try {
    await runCommand(registry, cmd, ...args);
  } catch (err) {
    if (err instanceof Error) {
      console.log(`error running "${cmd}" command: ${err.message}`);
    } else {
      console.log(`error running "${cmd}" command: ${err}`);
    }
    process.exit(1);
  }

  process.exit(0);
}

main();
