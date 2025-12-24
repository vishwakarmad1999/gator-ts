import { readConfig } from "./config";
import { createFeed } from "./db/queries/feeds";
import { getUserByName } from "./db/queries/users";
import { Feed } from "./db/schema";

export function printFeed(feed: Feed) {
  console.log(feed);
}

export async function handlerAddfeed(cmdName: string, ...args: string[]) {
  try {
    if (args.length < 2) {
      const message = `${cmdName} expects 2 arguments`;
      throw new Error(message);
    }

    const { currentUserName } = readConfig();
    const user = await getUserByName(currentUserName);

    const [name, url] = args;
    const feed = await createFeed(user.id, name, url);
    printFeed(feed);
  } catch (err) {
    if (err instanceof Error) {
      console.log("error:", err.message);
    }
    process.exit(1);
  }
}
