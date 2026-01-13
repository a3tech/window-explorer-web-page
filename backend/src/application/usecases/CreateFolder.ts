import { FolderRepository } from "../../domain/repositories/FolderRepository";

export class CreateFolder {
  constructor(private repo: FolderRepository) {}

  async execute(name: string, parentId: number | null) {
    return this.repo.create(name, parentId);
  }
}