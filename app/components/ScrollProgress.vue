<script setup lang="ts">
const bar = ref<HTMLElement>();
let raf = 0;

function update() {
  const el = bar.value;
  if (!el) return;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const progress = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
  el.style.transform = `scaleX(${progress})`;
}

function onScroll() {
  cancelAnimationFrame(raf);
  raf = requestAnimationFrame(update);
}

onMounted(() => {
  update();
  window.addEventListener("scroll", onScroll, { passive: true });
});

onUnmounted(() => {
  window.removeEventListener("scroll", onScroll);
  cancelAnimationFrame(raf);
});
</script>

<template>
  <div
    ref="bar"
    aria-hidden="true"
    class="absolute inset-x-0 bottom-0 h-px origin-left bg-white/40"
  ></div>
</template>
