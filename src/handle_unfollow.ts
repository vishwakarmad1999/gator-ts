import { deleteFeedFollow } from "./db/queries/feed_follows";
import { getFeedByUrl } from "./db/queries/feeds";
import { User } from "./db/schema";

export async function handlerUnfollow(
  cmdName: string,
  user: User,
  ...args: string[]
) {
  if (args.length < 1) {
    const message = `"${cmdName}" expects one argument`;
    throw new Error(message);
  }

  const [feedUrl] = args;
  const feed = await getFeedByUrl(feedUrl);
  if (!feed) {
    throw new Error("feed not found in db");
  }

  await deleteFeedFollow(user.id, feed.id);
}
