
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
  if (!link || !link.startsWith("https://")) {
    return [];
  }

  return [
    {
      server: "Official Video",
      link,
      type: type || "m3u8",
      quality: "Auto",
    },
  ];
};
