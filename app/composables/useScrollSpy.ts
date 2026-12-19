/**
 * 滚动侦测：返回当前位于视口中心区间的 section id。
 * rootMargin 上下收紧，只有穿过视口中部的区块算激活。
 */
export function useScrollSpy(ids: string[]) {
  const activeId = ref<string>("");

  let observer: IntersectionObserver | null = null;

  onMounted(() => {
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            activeId.value = entry.target.id;
          }
        }
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    for (const id of ids) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
  });

  onUnmounted(() => observer?.disconnect());

  return activeId;
}
