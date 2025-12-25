import { getFeedFollowsForUser } from "./db/queries/feed_follows";
import { User } from "./db/schema";

export async function handlerFollowing(
  _: string,
  user: User,
  ...args: string[]
) {
  const feedFollows = await getFeedFollowsForUser(user.id);
  console.log(`feeds followed by current user (${user.name})`);
  for (const feed of feedFollows) {
    console.log(feed.name);
  }
}
