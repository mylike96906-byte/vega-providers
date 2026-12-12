
import { Post, ProviderContext } from "../types";

const items: Post[] = [
  {
    title: "Movies - Official Cinema Guide",
    link: "https://www.justwatch.com/",
    image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba",
    tag: "Movies",
  },
  {
    title: "TV Series - Official Guide",
    link: "https://www.justwatch.com/",
    image: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1",
    tag: "TV Series",
  },
  {
    title: "Anime - Official Guide",
    link: "https://www.crunchyroll.com/",
    image: "https://images.unsplash.com/photo-1578632767115-351597cf2477",
    tag: "Anime",
  },
  {
    title: "NASA Live",
    link: "https://www.nasa.gov/nasatv/",
    image: "https://www.nasa.gov/wp-content/uploads/2023/03/nasa-logo-web-rgb.png",
    tag: "Live TV",
  },
  {
    title: "UN Web TV",
    link: "https://webtv.un.org/",
    image: "https://www.un.org/sites/un2.un.org/files/2021/08/un-emblem-blue.png",
    tag: "Live TV",
  },
];

export const getPosts = async function ({
  filter,
  page,
  providerValue,
  signal,
  providerContext,
}: {
  filter: string;
  page: number;
  providerValue: string;
  signal: AbortSignal;
  providerContext: ProviderContext;
}): Promise<Post[]> {
  if (filter.includes("popular-movies") ||
      filter.includes("latest-movies")) {
    return items.filter(item => item.tag === "Movies");
  }

  if (filter.includes("tv-series")) {
    return items.filter(item => item.tag === "TV Series");
  }

  if (filter.includes("anime")) {
    return items.filter(item => item.tag === "Anime");
  }

  if (filter.includes("live-tv")) {
    return items.filter(item => item.tag === "Live TV");
  }

  return items;
};

export const getSearchPosts = async function ({
  searchQuery,
  page,
  providerValue,
  signal,
  providerContext,
}: {
  searchQuery: string;
  page: number;
  providerValue: string;
  signal: AbortSignal;
  providerContext: ProviderContext;
}): Promise<Post[]> {
  const query = searchQuery.toLowerCase();

  return items.filter(item =>
    item.title.toLowerCase().includes(query) ||
    item.tag?.toLowerCase().includes(query)
  );
};
