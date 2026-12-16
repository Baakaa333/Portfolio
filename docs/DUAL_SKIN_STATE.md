# Dual-Skin Interface Persistence & Motion

## Skin Switching

Visitors can toggle seamlessly between the editorial **Clean Layout** and the terminal **Hacker Layout**:

- `themeStorage.js` safely reads and writes `baakaa.portfolio.viewMode` in `localStorage` with SSR/privacy-mode fallbacks.
- Both views read from the canonical `PROFILE` object (`frontend/src/data/profile.js`) so biographical, lab, and project updates stay synchronized.

## Reduced Motion Support

`resolveBootStepDelay` (`frontend/src/utils/bootTimeline.js`) compresses bootloader line delays to `<= 20ms` whenever `prefers-reduced-motion: reduce` is active.