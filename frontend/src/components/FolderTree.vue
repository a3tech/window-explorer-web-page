<script setup lang="ts">
import type { FolderNode } from "../types/FolderNode";

defineProps<{
  nodes: FolderNode[]
}>()

defineEmits<{
  (e: "toggle", node: FolderNode): void;
  (e: "select", node: FolderNode): void;
  (e: "create", node: FolderNode): void;
  (e: "rename", node: FolderNode): void;
  (e: "delete", node: FolderNode): void;
}>()
</script>

<template>
  <ul class="list-unstyled ps-3">
    <li v-for="node in nodes" :key="node.id">
      <div class="d-flex align-items-center folder-row gap-2">
        <span @click="$emit('toggle', node)" style="cursor:pointer">
          {{ node.isExpanded ? "📂" : "📁" }}
        </span>

        <span class="folder-name" @click="$emit('select', node)">
          {{ node.name }}
        </span>

        <button class="btn btn-sm btn-outline-success"
          @click="$emit('create', node)">+</button>

        <button class="btn btn-sm btn-outline-primary"
          @click="$emit('rename', node)">✏️</button>

        <button class="btn btn-sm btn-outline-danger"
          @click="$emit('delete', node)">🗑</button>
      </div>

      <FolderTree
        v-if="node.isExpanded"
        :nodes="node.children"
        @toggle="$emit('toggle', $event)"
        @select="$emit('select', $event)"
        @create="$emit('create', $event)"
        @rename="$emit('rename', $event)"
        @delete="$emit('delete', $event)"
      />
    </li>
  </ul>
</template>

<style scoped>
.folder-row {
  padding: 4px 0;
}

.folder-name {
  cursor: pointer;
}

.folder-name:hover {
  text-decoration: underline;
}
</style>
