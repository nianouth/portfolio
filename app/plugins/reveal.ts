/**
 * v-reveal 指令：滚动进入视口时添加 .is-visible，只触发一次。
 * getSSRProps 返回空对象让 SSR 跳过该指令，因此服务端输出的 HTML
 * 不含 .reveal —— 禁用 JS 时内容直接可见（渐进增强）。
 */
import type { ObjectDirective } from "vue";

export default defineNuxtPlugin((nuxtApp) => {
  const observer = import.meta.client
    ? new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer?.unobserve(entry.target);
            }
          }
        },
        { rootMargin: "0px 0px -80px 0px", threshold: 0.1 },
      )
    : null;

  const directive: ObjectDirective<HTMLElement> = {
    getSSRProps: () => ({}),
    mounted(el) {
      if (!observer) return;
      el.classList.add("reveal");
      observer.observe(el);
    },
    unmounted(el) {
      observer?.unobserve(el);
    },
  };

  nuxtApp.vueApp.directive("reveal", directive);
});
