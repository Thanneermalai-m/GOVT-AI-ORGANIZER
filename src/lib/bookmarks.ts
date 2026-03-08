import { getJson, setJson } from "./storage";

const KEY = "govguide_bookmarked_scheme_ids";

export function getBookmarks(): string[] {
  return getJson<string[]>(KEY, []);
}

export function toggleBookmark(id: string): string[] {
  const current = new Set(getBookmarks());
  if (current.has(id)) {
    current.delete(id);
  } else {
    current.add(id);
  }
  const next = Array.from(current);
  setJson(KEY, next);
  return next;
}

