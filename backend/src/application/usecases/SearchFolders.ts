import { FolderRepository } from "../../domain/repositories/FolderRepository";

export class SearchFolders {
  constructor(private readonly repo: FolderRepository) {}

  async execute(keyword: string) {
    if (!keyword || keyword.length < 2) return [];
    return this.repo.search(keyword);
  }
}