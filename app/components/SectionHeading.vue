<script setup lang="ts">
defineProps<{
  index: string;
  title: string;
}>();
</script>

<template>
  <div class="flex items-center gap-4">
    <span class="font-mono text-xs text-neutral-600">{{ index }}</span>
    <h2 class="text-base font-medium text-white">{{ title }}</h2>
    <div class="h-px flex-1 bg-white/5"></div>
  </div>
</template>
