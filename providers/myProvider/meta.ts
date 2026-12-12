import { Info, ProviderContext } from "../types";

export const getMeta = async function ({
  link,
  providerContext,
}: {
  link: string;
  providerContext: ProviderContext;
}): Promise<Info> {
  return {
    title: "Public Video Test",
    synopsis: "Testing an openly available sample video.",
    image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba",
    imdbId: "",
    type: "movie",
    linkList: [
      {
        title: "Available Video",
        quality: "Auto",
        directLinks: [
          {
            title: "Play Sample Video",
            link: "https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8",
            type: "movie",
          },
        ],
      },
    ],
    webUrl: link,
  };
};
