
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
  if (link.startsWith("https://")) {
    return [
      {
        title: "Open Official Website",
        url: link,
        type: "external",
      },
    ];
  }

  return [];
};
