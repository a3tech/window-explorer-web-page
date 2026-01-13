import { mount } from "@vue/test-utils";
import { describe, it, expect } from "vitest";
import RightPanel from "../../../src/components/RightPanel.vue";

describe("RightPanel.vue", () => {
  const folders = [
    { id: 1, name: "Folder A" },
    { id: 2, name: "Folder B" },
  ];

  it("renders folder items", () => {
    const wrapper = mount(RightPanel, { props: { folders } });
    expect(wrapper.text()).toContain("Folder A");
    expect(wrapper.text()).toContain("Folder B");
  });

  it("emits select event when folder clicked", async () => {
    const wrapper = mount(RightPanel, { props: { folders } });
    await wrapper.find(".folder-item").trigger("click");
    expect(wrapper.emitted("select")).toBeTruthy();
    expect(wrapper.emitted("select")![0][0]).toEqual(folders[0]);
  });

  it("emits create-root event when button clicked", async () => {
    const wrapper = mount(RightPanel, { props: { folders } });
    await wrapper.find("button").trigger("click");
    expect(wrapper.emitted("create-root")).toBeTruthy();
  });

  it("shows 'No subfolders' when empty", () => {
    const wrapper = mount(RightPanel, { props: { folders: [] } });
    expect(wrapper.text()).toContain("No subfolders");
  });
});