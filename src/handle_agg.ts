import { fetchFeed } from "./rss";

export async function handlerAgg(_: string, ...args: string[]) {
  const feedData = await fetchFeed("https://www.wagslane.dev/index.xml");
  console.log(feedData);
}
