import { api, unwrap } from "./http";

export function fetchFolders(parentId: number | null) {
  return unwrap(
    api.get("/api/v1/folders", {  
      params: parentId !== null ? { parentId } : {}
    })
  );
}

export function createFolder(name: string, parentId: number | null) {
  return unwrap(
    api.post("/api/v1/folders", { name, parentId })
  );
}

export function renameFolder(id: number, name: string) {
  return unwrap(
    api.put(`/api/v1/folders/${id}`, { name })
  );
}

export function deleteFolder(id: number) {
  return unwrap(
    api.delete(`/api/v1/folders/${id}`)
  );
}