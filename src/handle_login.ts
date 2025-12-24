import { setUser } from "./config";
import { getUserByName } from "./db/queries/users";

export async function handlerLogin(cmdName: string, ...args: string[]) {
  try {
    if (args.length === 0) {
      const message = `${cmdName} expects a single argument`;
      throw new Error(message);
    }
    const name = args[0];
    const user = await getUserByName(name);
    if (!user) {
      throw new Error("user does not exist");
    }
    setUser(name);
    console.log(`user has been set to: ${name}`);
  } catch (err) {
    if (err instanceof Error) {
      console.log("error:", err.message);
      process.exit(1);
    }
  }
}
