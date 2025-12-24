import { setUser } from "./config";

export function handlerLogin(_: string, ...args: string[]) {
  if (args.length === 0) {
    throw new Error("login expects a single argument");
  }

  const username = args[0];
  setUser(username);
  console.log(`currentUserName has been set to: ${username}`);
}
