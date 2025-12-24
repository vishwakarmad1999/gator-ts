import { setUser } from "./config";
import { createUser, getUserByName } from "./db/queries/users";

export async function handlerRegister(cmdName: string, ...args: string[]) {
  try {
    if (args.length === 0) {
      const message = `${cmdName} expects a single argument`;
      throw new Error(message);
    }
    const name = args[0];
    let user = await getUserByName(name);
    if (user) {
      const message = `a user with name(${name}) already exists`;
      throw new Error(message);
    }

    user = await createUser(name);
    setUser(user.name);
    console.log("user created successfully!");
  } catch (err) {
    if (err instanceof Error) {
      console.log("error:", err.message);
      process.exit(1);
    }
  }
}
