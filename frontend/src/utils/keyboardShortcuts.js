/**
 * Documents global keyboard shortcuts available across Clean and Hacker views.
 */
export const KEYBOARD_SHORTCUTS = Object.freeze([
  { keys: 'root', context: 'Global', action: 'Unlock classified root logs sequence' },
  { keys: 'Tab', context: 'Terminal CLI', action: 'Autocomplete current command prefix' },
  { keys: 'ArrowUp / ArrowDown', context: 'Terminal CLI', action: 'Cycle command history' },
  { keys: 'Ctrl + L', context: 'Terminal CLI', action: 'Clear terminal viewport' },
]);