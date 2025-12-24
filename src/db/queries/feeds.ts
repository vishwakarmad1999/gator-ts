import { db } from "..";
import { feeds } from "../schema";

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
