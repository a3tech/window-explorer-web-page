export class Folder {
  constructor(
    public readonly id: number,
    public name: string,
    public readonly parentId: number | null
  ) {}

  rename(newName: string) {
    this.name = newName;
  }

}