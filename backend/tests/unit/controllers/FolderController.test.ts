import { describe, it, expect, beforeEach } from "bun:test";
import { Elysia } from "elysia";
import { FolderController } from "../../../src/interfaces/http/FolderController";
import type { FolderUseCases } from "../../../src/interfaces/http/types/folder.usecase";

async function request(app: Elysia, method: string, path: string, body?: unknown) {
  const res = await app.handle(
    new Request(`http://localhost${path}`, {
      method,
      headers: { "content-type": "application/json" },
      body: body ? JSON.stringify(body) : undefined,
    })
  );

  const text = await res.text();
  let json: any = null;
  try {
    json = text ? JSON.parse(text) : null;
  } catch {
    json = null;
  }

  return {
    status: res.status,
    text,
    json,
  };
}

function createMock<T extends object>(obj: Partial<Record<keyof T, any>>): T {
  const handlers: Record<string, any> = {};
  for (const key in obj) {
    handlers[key] = obj[key] || (() => {});
  }
  return handlers as T;
}

describe("FolderController (Unit Test with Manual Mocks)", () => {
  let app: Elysia;
  let useCases: FolderUseCases;

  beforeEach(() => {
    useCases = createMock<FolderUseCases>({
      getChildren: { execute: async (parentId: number | null) => [{ id: 1, name: "Root", parentId }] },
      search: { execute: async (keyword: string) => [{ id: 2, name: "Folder A", parentId: null }] },
      create: { execute: async (name: string, parentId: number | null) => ({ id: 3, name, parentId }) },
      rename: { execute: async (id: number, name: string) => {} },
      delete: { execute: async (id: number) => {} },
    });

    app = new Elysia().use(FolderController(useCases));
  });

  it("should get children folders", async () => {
    const res = await request(app, "GET", "/api/v1/folders");

    expect(res.status).toBe(200);
    expect(res.json.success).toBe(true);
    expect(res.json.data).toEqual([{ id: 1, name: "Root", parentId: null }]);
  });

  it("should search folders", async () => {
    const res = await request(app, "GET", "/api/v1/folders/search?keyword=Folder");

    expect(res.status).toBe(200);
    expect(res.json.success).toBe(true);
    expect(res.json.data).toEqual([{ id: 2, name: "Folder A", parentId: null }]);
  });

  it("should create folder", async () => {
    const res = await request(app, "POST", "/api/v1/folders", { name: "New Folder", parentId: null });

    expect(res.status).toBe(200);
    expect(res.json.success).toBe(true);
    expect(res.json.data).toEqual({ id: 3, name: "New Folder", parentId: null });
  });

  it("should rename folder", async () => {
    const res = await request(app, "PUT", "/api/v1/folders/3", { name: "Updated Name" });

    expect(res.status).toBe(200);
    expect(res.json.success).toBe(true);
  });

  it("should delete folder", async () => {
    const res = await request(app, "DELETE", "/api/v1/folders/3");

    expect(res.status).toBe(200);
    expect(res.json.success).toBe(true);
  });
});