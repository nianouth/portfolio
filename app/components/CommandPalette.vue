<script setup lang="ts">
import { resume } from "~/data/resume";

interface Command {
  id: string;
  group: string;
  label: string;
  hint?: string;
  keywords?: string;
  action: () => void;
}

const { open, toggle, close } = useCommandPalette();

const query = ref("");
const selectedIndex = ref(0);
const inputEl = ref<HTMLInputElement>();
const listEl = ref<HTMLElement>();
let previousFocus: HTMLElement | null = null;

const sections = [
  { id: "about", label: "关于" },
  { id: "skills", label: "技能" },
  { id: "projects", label: "项目" },
  { id: "experience", label: "经历" },
  { id: "contact", label: "联系" },
];

const commands = computed<Command[]>(() => [
  { id: "top", group: "导航", label: "回到顶部", action: () => window.scrollTo({ top: 0, behavior: "smooth" }) },
  ...sections.map((s) => ({
    id: `nav-${s.id}`,
    group: "导航",
    label: `跳转到「${s.label}」`,
    keywords: s.id,
    action: () => document.getElementById(s.id)?.scrollIntoView({ behavior: "smooth" }),
  })),
  {
    id: "mail",
    group: "操作",
    label: "发送邮件",
    hint: resume.email,
    action: () => {
      window.location.href = `mailto:${resume.email}`;
    },
  },
  {
    id: "copy",
    group: "操作",
    label: "复制邮箱地址",
    hint: resume.email,
    action: () => {
      navigator.clipboard?.writeText(resume.email).catch(() => {});
    },
  },
  {
    id: "github",
    group: "操作",
    label: "打开 GitHub",
    hint: resume.github.replace("https://", ""),
    action: () => window.open(resume.github, "_blank", "noopener"),
  },
]);

const filtered = computed(() => {
  const q = query.value.trim().toLowerCase();
  if (!q) return commands.value;
  return commands.value.filter((c) =>
    `${c.label} ${c.hint ?? ""} ${c.keywords ?? ""}`.toLowerCase().includes(q),
  );
});

const grouped = computed(() => {
  const map = new Map<string, Command[]>();
  for (const c of filtered.value) {
    const list = map.get(c.group) ?? [];
    list.push(c);
    map.set(c.group, list);
  }
  return [...map.entries()];
});

watch(open, async (v) => {
  if (v) {
    previousFocus = document.activeElement as HTMLElement | null;
    query.value = "";
    selectedIndex.value = 0;
    await nextTick();
    inputEl.value?.focus();
  } else {
    previousFocus?.focus();
    previousFocus = null;
  }
});

watch(query, () => {
  selectedIndex.value = 0;
});

// 保持键盘选中项在列表可视区内
watch(selectedIndex, async () => {
  await nextTick();
  listEl.value
    ?.querySelector('[aria-selected="true"]')
    ?.scrollIntoView({ block: "nearest" });
});

function run(cmd?: Command) {
  const c = cmd ?? filtered.value[selectedIndex.value];
  if (!c) return;
  close();
  c.action();
}

function onKeydown(e: KeyboardEvent) {
  if (e.key === "ArrowDown") {
    e.preventDefault();
    selectedIndex.value = Math.min(selectedIndex.value + 1, filtered.value.length - 1);
  } else if (e.key === "ArrowUp") {
    e.preventDefault();
    selectedIndex.value = Math.max(selectedIndex.value - 1, 0);
  } else if (e.key === "Enter") {
    e.preventDefault();
    run();
  } else if (e.key === "Escape") {
    e.preventDefault();
    close();
  }
}

function onGlobalKeydown(e: KeyboardEvent) {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    toggle();
  }
}

onMounted(() => window.addEventListener("keydown", onGlobalKeydown));
onUnmounted(() => window.removeEventListener("keydown", onGlobalKeydown));

function isSelected(cmd: Command) {
  return filtered.value.indexOf(cmd) === selectedIndex.value;
}

function select(cmd: Command) {
  selectedIndex.value = filtered.value.indexOf(cmd);
}
</script>

<template>
  <Teleport to="body">
    <!-- 高频键盘操作（⌘K），按 Raycast 标准不做开关动画，即时出现/消失 -->
    <div
      v-if="open"
      class="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[18vh]"
      role="dialog"
      aria-modal="true"
      aria-label="命令面板"
    >
      <div class="absolute inset-0 bg-black/60 backdrop-blur-sm" @click="close"></div>
      <div
        class="relative w-full max-w-md overflow-hidden rounded-xl border border-white/10 bg-[#111111] shadow-2xl shadow-black/50"
      >
        <div class="flex items-center gap-2.5 border-b border-white/5 px-4">
          <svg
            aria-hidden="true"
            class="h-3.5 w-3.5 shrink-0 text-neutral-600"
            viewBox="0 0 16 16"
            fill="none"
          >
            <circle cx="7" cy="7" r="5" stroke="currentColor" stroke-width="1.5" />
            <path d="m11 11 3 3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
          </svg>
          <input
            ref="inputEl"
            v-model="query"
            role="combobox"
            aria-expanded="true"
            aria-controls="command-list"
            aria-label="搜索命令"
            placeholder="搜索命令…"
            class="h-11 flex-1 bg-transparent text-sm text-white outline-none placeholder:text-neutral-600"
            @keydown="onKeydown"
          />
          <kbd
            class="rounded border border-white/10 px-1.5 py-0.5 font-mono text-[10px] text-neutral-600"
            >esc</kbd
          >
        </div>
        <ul
          v-if="filtered.length"
          id="command-list"
          ref="listEl"
          role="listbox"
          class="max-h-72 overflow-y-auto p-2"
        >
          <template v-for="[group, items] in grouped" :key="group">
            <li aria-hidden="true" class="px-3 pb-1 pt-2 font-mono text-[11px] text-neutral-600">
              {{ group }}
            </li>
            <li
              v-for="cmd in items"
              :key="cmd.id"
              role="option"
              :aria-selected="isSelected(cmd)"
              class="flex cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-sm"
              :class="isSelected(cmd) ? 'bg-white/10 text-white' : 'text-neutral-400'"
              @click="run(cmd)"
              @pointermove="select(cmd)"
            >
              <span>{{ cmd.label }}</span>
              <span v-if="cmd.hint" class="font-mono text-[11px] text-neutral-600">{{
                cmd.hint
              }}</span>
            </li>
          </template>
        </ul>
        <p v-else class="px-4 py-10 text-center text-sm text-neutral-600">没有匹配的命令</p>
      </div>
    </div>
  </Teleport>
</template>
