<script setup lang="ts">
import { ref, onMounted } from "vue";
import {
  fetchFolders,
  createFolder,
  renameFolder,
  deleteFolder
} from "../api/folderApi";
import FolderTree from "../components/FolderTree.vue";
import RightPanel from "../components/RightPanel.vue";
import type { FolderNode } from "../types/FolderNode";
import { searchFolders } from "../api/searchApi";

const searchQuery = ref("");
const searchResults = ref<any[]>([]);
const tree = ref<FolderNode[]>([]);
const rightPanelFolders = ref<any[]>([]);
const selectedFolderId = ref<number | null>(null);

/* ------------------ helpers ------------------ */

function mapNode(f: any): FolderNode {
  return {
    id: f.id,
    name: f.name,
    children: [],
    isExpanded: false,
    isLoaded: false,
  };
}

async function loadRoot() {
  const roots = await fetchFolders(null);
  tree.value = roots.map(mapNode);
}

/* ------------------ lifecycle ------------------ */

onMounted(loadRoot);

/* ------------------ tree logic ------------------ */

async function toggleFolder(node: FolderNode) {
  node.isExpanded = !node.isExpanded;

  if (node.isExpanded && !node.isLoaded) {
    const children = await fetchFolders(node.id);
    node.children = children.map(mapNode);
    node.isLoaded = true;
  }
}

async function selectFolder(folder: { id: number }) {
    selectedFolderId.value = folder.id;
    rightPanelFolders.value = await fetchFolders(folder.id);
}

/* ------------------ CRUD handlers ------------------ */

async function handleCreate(node: FolderNode | null) {
  const name = prompt("Folder name?");
  if (!name) return;

  const parentId = node ? node.id : selectedFolderId.value;

  await createFolder(name, parentId ?? null);

  //REFRESH LEFT TREE
  if (node) {
    node.isLoaded = false;
    node.isExpanded = true;
    await toggleFolder(node);
  } else {
    await loadRoot();
  }

  //REFRESH RIGHT PANEL
  if(parentId !== null) {
    rightPanelFolders.value = await fetchFolders(parentId);
  }
}

async function handleRename(node: FolderNode) {
  const name = prompt("New folder name", node.name);
  if (!name || name === node.name) return;

  await renameFolder(node.id, name);
  node.name = name;
}

async function handleDelete(node: FolderNode) {
  if (!confirm(`Delete "${node.name}"?`)) return;

  await deleteFolder(node.id);

  //Reset right panel if deleting selected folder
  if (selectedFolderId.value === node.id) {
    selectedFolderId.value = null;
    rightPanelFolders.value = [];
  }

  await loadRoot();
}

/* ------------------ search ------------------ */

async function search() {
  if (!searchQuery.value) {
    searchResults.value = [];
    return;
  }

  searchResults.value = await searchFolders(searchQuery.value);
}
</script>

<template>
  <!-- SEARCH -->
  <div class="row border-bottom p-2">
    <div class="col-4">
      <input
        v-model="searchQuery"
        @input="search"
        class="form-control"
        placeholder="Search folders..."
      />
    </div>
  </div>

  <!-- SEARCH RESULTS -->
    <div v-if="searchResults.length" class="p-3">
        <h6>Search Results</h6>
        <ul class="list-group">
            <li
                v-for="f in searchResults"
                :key="f.id"
                class="list-group-item"
                @click="selectFolder(f)"
                style="cursor:pointer"
                >
                📁 {{ f.name }}
            </li>
        </ul>
    </div>

    <!-- NO RESULTS -->
    <div
        v-if="searchQuery.length > 0 && searchResults.length === 0"
        class="p-3 text-muted"
    >
        No folders found
    </div>

  <!-- MAIN EXPLORER -->
  <div v-if="searchQuery.length === 0">
    <div class="container-fluid vh-100">
      <div class="row h-100">
        <!-- LEFT PANEL -->
        <div class="col-4 border-end bg-light overflow-auto">
          <h6 class="p-2 border-bottom">Folders</h6>

          <FolderTree
            :nodes="tree"
            @toggle="toggleFolder"
            @select="selectFolder"
            @create="handleCreate"
            @rename="handleRename"
            @delete="handleDelete"
          />
        </div>

        <!-- RIGHT PANEL -->
        <div class="col-8 overflow-auto">
            <RightPanel
                :folders="rightPanelFolders"
                @select="selectFolder"
                @create-root="() => handleCreate(null)"
            />
        </div>
      </div>
    </div>
  </div>
</template>

