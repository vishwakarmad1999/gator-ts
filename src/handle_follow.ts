import { readConfig } from "./config";
import { createFeedFollow } from "./db/queries/feed_follows";
import { getFeedByUrl } from "./db/queries/feeds";
import { getUserByName } from "./db/queries/users";

export async function handlerFollow(_: string, ...args: string[]) {
  if (args.length < 1) {
    throw new Error("command expects an argument");
  }

  const { currentUserName } = readConfig();
  const [url] = args;

  const user = await getUserByName(currentUserName);
  const feed = await getFeedByUrl(url);
  if (!feed) {
    throw new Error("feed not found");
  }

  const result = await createFeedFollow(user.id, feed.id);
  console.log("feed_follow created!");
  console.log("feed:", feed.name);
  console.log("user:", user.name);
}
