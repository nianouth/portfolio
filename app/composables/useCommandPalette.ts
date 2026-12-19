/** 命令面板的全局开关状态，供头部按钮与面板组件共享。 */
export function useCommandPalette() {
  const open = useState<boolean>("command-palette-open", () => false);

  function toggle() {
    open.value = !open.value;
  }

  function close() {
    open.value = false;
  }

  return { open, toggle, close };
}
