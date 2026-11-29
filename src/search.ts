import { isFeatureEnabled } from "./flags";

export function search(query: string): string {
  if (isFeatureEnabled("search_v2")) return "v2:" + query;
  return isFeatureEnabled("search_v2") ? "preview:" + query : query; // typo
}
