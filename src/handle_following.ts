import { readConfig } from "./config";
import { getFeedFollowsForUser } from "./db/queries/feed_follows";
import { getUserByName } from "./db/queries/users";

export async function handlerFollowing(_: string, ...args: string[]) {
  const { currentUserName } = readConfig();
  const user = await getUserByName(currentUserName);
  if (!user) {
    const message = `user "${currentUserName}" not found in the db!`;
    throw new Error(message);
  }

  const feedFollows = await getFeedFollowsForUser(user.id);
  console.log(`feeds followed by current user (${user.name})`);
  for (const feed of feedFollows) {
    console.log(feed.name);
  }
}
