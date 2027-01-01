let pages: string[] | undefined;

export function setIndexedPages(list: readonly string[]): void {
  pages = [...list];
}

export function indexedPages(): string[] | undefined {
  return pages;
}
