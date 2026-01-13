import { FolderRepository } from "../../domain/repositories/FolderRepository";

export class DeleteFolder {
  constructor(private repo: FolderRepository) {}

  async execute(id: number) {
    await this.repo.delete(id);
  }
}