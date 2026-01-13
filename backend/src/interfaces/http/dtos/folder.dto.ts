import { Type, Static } from "@sinclair/typebox";

// Query DTOs
export const GetChildrenQueryDTO = Type.Object({
  parentId: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
});
export type GetChildrenQuery = Static<typeof GetChildrenQueryDTO>;

export const SearchFoldersQueryDTO = Type.Object({
  keyword: Type.String({ minLength: 1 }),
});
export type SearchFoldersQuery = Static<typeof SearchFoldersQueryDTO>;

// Request Body DTOs
export const CreateFolderDTO = Type.Object({
  name: Type.String({ minLength: 1 }),
  parentId: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
});
export type CreateFolderRequest = Static<typeof CreateFolderDTO>;

export const RenameFolderDTO = Type.Object({
  name: Type.String({ minLength: 1 }),
});
export type RenameFolderRequest = Static<typeof RenameFolderDTO>;

// Params DTO
export const FolderIdParamDTO = Type.Object({
  id: Type.Number(),
});
export type FolderIdParam = Static<typeof FolderIdParamDTO>;

// Response DTO
export const FolderResponseDTO = Type.Object({
  id: Type.Number(),
  name: Type.String(),
  parentId: Type.Union([Type.Number(), Type.Null()]),
});

export type FolderResponse = Static<typeof FolderResponseDTO>;