<script setup lang="ts">
defineProps<{
  folders: { id: number; name: string }[];
}>();

defineEmits<{
  (e: "create-root"): void;
  (e: "select", folder: { id: number; name: string }): void;
}>();
</script>

<template>
  <div class="p-3">
    <div class="d-flex justify-content-between align-items-center">
      <h6>Subfolders</h6>
      <button class="btn btn-sm btn-success" @click="$emit('create-root')">
        + Folder
      </button>
    </div>

    <div class="row mt-3">
      <div
        v-for="f in folders"
        :key="f.id"
        class="col-3 mb-3 text-center folder-item"
        @click="$emit('select', f)"
        style="cursor:pointer"
      >
        <div style="font-size:32px">📁</div>
        <small>{{ f.name }}</small>
      </div>
    </div>

    <div v-if="folders.length === 0" class="text-muted">
      No subfolders
    </div>
  </div>
</template>