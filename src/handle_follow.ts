import { createFeedFollow } from "./db/queries/feed_follows";
import { getFeedByUrl } from "./db/queries/feeds";
import { User } from "./db/schema";

export async function handlerFollow(_: string, user: User, ...args: string[]) {
  if (args.length < 1) {
    throw new Error("command expects an argument");
  }

  const [url] = args;
  const feed = await getFeedByUrl(url);
  if (!feed) {
    throw new Error("feed not found");
  }

  await createFeedFollow(user.id, feed.id);
  console.log("feed_follow created!");
  console.log("feed:", feed.name);
  console.log("user:", user.name);
}
