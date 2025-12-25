import { CommandHandler, UserCommandHandler } from "./commands";
import { readConfig } from "./config";
import { getUserByName } from "./db/queries/users";

export function middlwareLoggedin(handler: UserCommandHandler): CommandHandler {
  return async function (cmdName: string, ...args: string[]) {
    const { currentUserName } = readConfig();
    if (!currentUserName) {
      throw new Error("user not logged in");
    }

    const user = await getUserByName(currentUserName);
    if (!user) {
      const message = `user "${currentUserName}" not found in db!`;
      throw new Error(message);
    }

    await handler(cmdName, user, ...args);
  };
}
