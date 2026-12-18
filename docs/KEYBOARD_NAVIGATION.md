# Keyboard Shortcuts & Focus Management

## Interactive Shortcuts (`keyboardShortcuts.js`)

- **Secret Sequence (`root`)**: `useKeySequence.js` listens for printable keystrokes only when focus is *not* inside `<input>`, `<textarea>`, or `contentEditable` elements so form typing is never hijacked.
- **Terminal History (`ArrowUp` / `ArrowDown`)**: Navigates bounded CLI history via `cliHistory.js`.
- **Prefix Autocomplete (`Tab`)**: Completes registered terminal commands via `commandSuggest.js`.

## Reduced Motion Safeguards

Both `bootTimeline.js` and `glitchTiming.js` respect `prefers-reduced-motion: reduce`, suppressing rapid visual flashes during skin transitions.