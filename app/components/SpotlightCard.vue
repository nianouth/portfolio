<script setup lang="ts">
withDefaults(defineProps<{ as?: string }>(), { as: "div" });

const el = ref<HTMLElement>();

function onPointerMove(e: PointerEvent) {
  if (!el.value) return;
  const rect = el.value.getBoundingClientRect();
  el.value.style.setProperty("--x", `${e.clientX - rect.left}px`);
  el.value.style.setProperty("--y", `${e.clientY - rect.top}px`);
}
</script>

<template>
  <component :is="as" ref="el" class="spotlight" @pointermove="onPointerMove">
    <slot />
  </component>
</template>
