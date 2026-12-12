
import { Info, ProviderContext, Content } from "../types";

export const getMeta = async function ({
  link,
  provider,
  providerContext,
}: {
  link: string;
  provider: Content["provider"];
  providerContext: ProviderContext;
}): Promise<Info> {
  return {
    title: "Public Video Test",
    synopsis: "A public sample video for testing the Vega player.",
    image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba",
    imdbId: "",
    type: "movie",
    linkList: [
      {
        title: "Demo Video",
        quality: "Auto",
        directLinks: [
          {
            title: "Public HLS Sample",
            link: "https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8",
            type: "movie",
          },
        ],
      },
    ],
    webUrl: link,
  };
};
