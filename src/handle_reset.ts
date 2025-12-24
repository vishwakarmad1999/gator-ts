import { truncateUsers } from "./db/queries/users";

export async function handlerReset(_: string, ...args: string[]) {
  await truncateUsers();
  console.log("users truncated successfully");
}
