import { mount } from "@vue/test-utils";
import { describe, it, expect } from "vitest";
import FolderTree from "../../../src/components/FolderTree.vue";
import type { FolderNode } from "../../../src/types/FolderNode";

describe("FolderTree.vue", () => {
  const nodes: FolderNode[] = [
    { id: 1, name: "Root", children: [], isExpanded: false, isLoaded: false },
  ];

  it("renders folder names", () => {
    const wrapper = mount(FolderTree, {
      props: { nodes },
    });

    expect(wrapper.text()).toContain("Root");
  });

  it("emits toggle event when icon clicked", async () => {
    const wrapper = mount(FolderTree, { props: { nodes } });
    await wrapper.find("span").trigger("click");
    expect(wrapper.emitted("toggle")).toBeTruthy();
    expect(wrapper.emitted("toggle")![0][0]).toEqual(nodes[0]);
  });

  it("emits select event when folder name clicked", async () => {
    const wrapper = mount(FolderTree, { props: { nodes } });
    await wrapper.find(".folder-name").trigger("click");
    expect(wrapper.emitted("select")).toBeTruthy();
    expect(wrapper.emitted("select")![0][0]).toEqual(nodes[0]);
  });

  it("emits create, rename, delete events on button click", async () => {
    const wrapper = mount(FolderTree, { props: { nodes } });
    const buttons = wrapper.findAll("button");

    await buttons[0].trigger("click"); // create
    await buttons[1].trigger("click"); // rename
    await buttons[2].trigger("click"); // delete

    expect(wrapper.emitted("create")).toBeTruthy();
    expect(wrapper.emitted("rename")).toBeTruthy();
    expect(wrapper.emitted("delete")).toBeTruthy();
  });
});