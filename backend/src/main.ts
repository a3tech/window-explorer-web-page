import dotenv from "dotenv";
dotenv.config();

import { Elysia } from "elysia";
import { cors } from "@elysiajs/cors";

import { FolderController } from "./interfaces/http/FolderController";
import { MySQLFolderRepository } from "./infrastructure/repositories/MySQLFolderRepository";
import { GetChildrenFolders } from "./application/usecases/GetChildrenFolders";
import { SearchFolders } from "./application/usecases/SearchFolders";
import { CreateFolder } from "./application/usecases/CreateFolder";
import { RenameFolder } from "./application/usecases/RenameFolder";
import { DeleteFolder } from "./application/usecases/DeleteFolder";

const repo = new MySQLFolderRepository();

const folderUseCases = {
  getChildren: new GetChildrenFolders(repo),
  search: new SearchFolders(repo),
  create: new CreateFolder(repo),
  rename: new RenameFolder(repo),
  delete: new DeleteFolder(repo),
};

// --- Initialize Elysia app ---
const app = new Elysia()
  .use(
    cors({
      origin: [
        "http://localhost:5173", // Vite dev
      ],
      methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
      allowedHeaders: ["Content-Type"],
    })
  )
  // Inject the controller with use cases
  .use(FolderController(folderUseCases))
  .listen(3000);

console.log("Backend running on http://localhost:3000");