export type FolderNode = {
  id: number
  name: string
  children: FolderNode[]
  isExpanded: boolean
  isLoaded: boolean
}