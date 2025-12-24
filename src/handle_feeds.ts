import { getFeeds } from "./db/queries/feeds";

export async function handlerFeeds(_: string, ...args: string[]) {
  const feeds = await getFeeds();
  for (const feed of feeds) {
    console.log(`${feed.name} | ${feed.url} | ${feed.user}`);
  }
}
