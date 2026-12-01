import type { FirstAppearance } from "../schemas/common.js";

interface Dated {
  number: number;
  release_date?: string | undefined;
}

/**
 * Chapter from which a reader can know a record. A record first seen in a volume's extra pages, such as an SBS,
 * counts from the last chapter out when that volume was released, like any other book fact. A record only found
 * in another book, such as a Vivre Card, stores that chapter itself.
 */
export function debutResolver(chapters: Dated[], volumes: Dated[]) {
  // Chapter 0 was published years after the start of the series, so it never closes a volume.
  const dated = chapters
    .filter((chapter) => chapter.number > 0 && chapter.release_date)
    .sort((a, b) => a.number - b.number);
  const released = new Map(volumes.map((volume) => [volume.number, volume.release_date]));
  const volumeChapter = (volume: number): number | undefined => {
    const date = released.get(volume);
    if (!date) return undefined;
    return dated.filter((chapter) => (chapter.release_date as string) <= date).at(-1)?.number;
  };
  return {
    volumeChapter,
    debut: (first: FirstAppearance | undefined): number | undefined =>
      first?.chapter ?? (first?.volume !== undefined ? volumeChapter(first.volume) : first?.revealed_chapter),
  };
}
