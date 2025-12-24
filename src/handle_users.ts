import { readConfig } from "./config";
import { getUsers } from "./db/queries/users";

export async function handlerUsers(_: string, ...args: string[]) {
  try {
    const users = await getUsers();
    if (users.length === 0) {
      console.log("no users found!");
      return;
    }

    const { currentUserName } = readConfig();
    for (const user of users) {
      if (user.name === currentUserName) {
        console.log(`* ${user.name} (current)`);
      } else {
        console.log(`* ${user.name}`);
      }
    }
  } catch (err) {
    if (err instanceof Error) {
      console.log("error: ", err.message);
      process.exit(1);
    }
  }
}
