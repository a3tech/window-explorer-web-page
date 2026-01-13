import { api, unwrap } from "./http";

export function searchFolders(keyword: string) {
  return unwrap(
    api.get("/api/v1/folders/search", {
      params: { keyword }
    })
  );
}