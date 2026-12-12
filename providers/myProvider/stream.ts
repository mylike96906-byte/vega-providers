
import { Stream, ProviderContext } from "../types";

export const getStream = async function ({
  link,
  type,
  signal,
  providerContext,
  isDownload,
}: {
  link: string;
  type: string;
  signal?: AbortSignal;
  providerContext: ProviderContext;
  isDownload?: boolean;
}): Promise<Stream[]> {
  const demoUrl =
    "https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8";

  if (link !== demoUrl) {
    return [];
  }

  return [
    {
      server: "Public HLS Demo",
      link: demoUrl,
      type: "m3u8",
      quality: "Auto",
    },
  ];
};
