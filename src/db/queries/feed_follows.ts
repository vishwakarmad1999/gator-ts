import { and, eq } from "drizzle-orm";
import { db } from "..";
import { feed_follows, feeds, users } from "../schema";

export async function createFeedFollow(userId: string, feedId: string) {
  const [result] = await db
    .insert(feed_follows)
    .values({
      user_id: userId,
      feed_id: feedId,
    })
    .returning();

  return result;
}

export async function getFeedFollowsForUser(userId: string) {
  const result = await db
    .select({
      name: feeds.name,
      user: users.name,
    })
    .from(feed_follows)
    .innerJoin(feeds, eq(feed_follows.feed_id, feeds.id))
    .innerJoin(users, eq(feed_follows.user_id, users.id))
    .where(eq(users.id, userId));
  return result;
}

export async function deleteFeedFollow(userId: string, feedId: string) {
  return await db
    .delete(feed_follows)
    .where(
      and(eq(feed_follows.user_id, userId), eq(feed_follows.feed_id, feedId))
    );
}
