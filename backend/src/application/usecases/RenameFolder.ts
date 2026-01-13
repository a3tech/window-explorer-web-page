import { FolderRepository } from "../../domain/repositories/FolderRepository";

export class RenameFolder {
  constructor(private repo: FolderRepository) {}

  async execute(id: number, name: string) {
    await this.repo.rename(id, name);
  }
}
