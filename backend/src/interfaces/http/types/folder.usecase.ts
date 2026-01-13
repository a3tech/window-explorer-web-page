export type FolderUseCases = {
  getChildren: { execute: (parentId: number | null) => Promise<any> };
  search: { execute: (keyword: string) => Promise<any> };
  create: { execute: (name: string, parentId: number | null) => Promise<any> };
  rename: { execute: (id: number, name: string) => Promise<void> };
  delete: { execute: (id: number) => Promise<void> };
};