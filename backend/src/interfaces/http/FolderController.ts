import { Elysia } from "elysia";
import {
  GetChildrenQueryDTO,
  SearchFoldersQueryDTO,
  CreateFolderDTO,
  RenameFolderDTO,
  FolderIdParamDTO,
} from "./dtos/folder.dto";
import type { FolderUseCases } from "./types/folder.usecases";

/**
 * Factory to create FolderController
 * @param useCases FolderUseCases injected from upper layer
 */
export const FolderController = (useCases: FolderUseCases) =>
  new Elysia({ prefix: "/api/v1/folders" })

    .get("/", async ({ query }) => {
      const data = await useCases.getChildren.execute(query.parentId ?? null);
      return { success: true, data };
    }, { query: GetChildrenQueryDTO })

    .get("/search", async ({ query }) => {
      const data = await useCases.search.execute(query.keyword);
      return { success: true, data };
    }, { query: SearchFoldersQueryDTO })

    .post("/", async ({ body }) => {
      const data = await useCases.create.execute(body.name, body.parentId ?? null);
      return { success: true, data };
    }, { body: CreateFolderDTO })

    .put("/:id", async ({ params, body }) => {
      await useCases.rename.execute(params.id, body.name);
      return { success: true, data: null };
    }, { params: FolderIdParamDTO, body: RenameFolderDTO })

    .delete("/:id", async ({ params }) => {
      await useCases.delete.execute(params.id);
      return { success: true, data: null };
    }, { params: FolderIdParamDTO });