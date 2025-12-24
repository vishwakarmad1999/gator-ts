import { eq } from "drizzle-orm";
import { db } from "..";
import { feeds, users } from "../schema";

export async function createFeed(userId: string, name: string, url: string) {
  const [result] = await db
    .insert(feeds)
    .values({
      user_id: userId,
      name,
      url,
    })
    .returning();
  return result;
}

export async function getFeeds() {
  const result = await db
    .select({
      name: feeds.name,
      url: feeds.url,
      user: users.name,
    })
    .from(feeds)
    .innerJoin(users, eq(feeds.user_id, users.id));
  return result;
}

export async function getFeedByUrl(url: string) {
  const [result] = await db.select().from(feeds).where(eq(feeds.url, url));
  return result;
}
