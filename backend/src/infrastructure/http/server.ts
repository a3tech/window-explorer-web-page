import { Elysia } from "elysia";
import { FolderController } from "../../interfaces/http/FolderController";

export const app = new Elysia()
  .use(FolderController);