import { truncateUsers } from "./db/queries/users";

export async function handlerReset(_: string, ...args: string[]) {
  try {
    await truncateUsers();
    console.log("users truncated successfully");
  } catch (err) {
    if (err instanceof Error) {
      console.log("error:", err.message);
      process.exit(1);
    }
  }
}
