
import { Info, ProviderContext } from "../types";

export const getMeta = async function ({
  link,
  providerContext,
}: {
  link: string;
  providerContext: ProviderContext;
}): Promise<Info> {
  return {
    title: "My Provider",
    synopsis: "Welcome to My Provider.",
    image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba",
    imdbId: "",
    type: "movie",
    linkList: [],
    webUrl: link,
  };
};
