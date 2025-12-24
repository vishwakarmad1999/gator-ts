import { XMLParser } from "fast-xml-parser";

export async function fetchFeed(feedURL: string) {
  try {
    const resp = await fetch(feedURL, {
      headers: {
        "user-agent": "gator",
      },
    });
    const data = await resp.text();

    const parser = new XMLParser();
    const parsedData = parser.parse(data);

    const rss: RSSFeed = parsedData.rss;

    if (!rss.channel) {
      throw new Error("channel key does not exist");
    }

    const { channel } = rss;
    if (!channel.title || !channel.link || !channel.description) {
      throw new Error("title, link, or description missing");
    }

    return channel.item;
  } catch (err) {
    if (err instanceof Error) {
      console.log(err.message);
      process.exit(1);
    }
  }
}

type RSSFeed = {
  channel: {
    title: string;
    link: string;
    description: string;
    item: RSSItem[];
  };
};

type RSSItem = {
  title: string;
  link: string;
  description: string;
  pubDate: string;
};
