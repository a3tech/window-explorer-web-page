import { mount } from "@vue/test-utils";
import { describe, it, expect, vi, beforeEach } from "vitest";
import ExplorerView from "../../../src/views/ExplorerView.vue";
import * as folderApi from "../../../src/api/folderApi";

describe("ExplorerView.vue", () => {
  const mockFolders = [
    { id: 1, name: "Folder A" },
    { id: 2, name: "Folder B" },
  ];

  beforeEach(() => {
    vi.spyOn(folderApi, "fetchFolders").mockResolvedValue(mockFolders);
  });

  it("loads root folders on mount and passes them to FolderTree", async () => {
    const wrapper = mount(ExplorerView, {
      global: {
        stubs: {
          FolderTree: {
            name: "FolderTree",
            template: "<div />",
            props: ["nodes"],
          },
          RightPanel: true,
        },
      },
    });

    await wrapper.vm.$nextTick();
    await wrapper.vm.$nextTick();

    expect(folderApi.fetchFolders).toHaveBeenCalledWith(null);

    const folderTree = wrapper.findComponent({ name: "FolderTree" });
    expect(folderTree.exists()).toBe(true);

    const nodes = folderTree.props("nodes");
    expect(nodes).toHaveLength(2);
    expect(nodes[0].name).toBe("Folder A");
    expect(nodes[1].name).toBe("Folder B");
  });
});