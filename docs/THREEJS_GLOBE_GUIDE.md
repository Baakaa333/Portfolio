# 3D Project Globe & ASCII Fallback

## Clean Skin: Three.js `ProjectGlobe`

- Uses `@react-three/fiber` and `@react-three/drei` to plot geographic project markers (`lat`, `lng`) from `frontend/src/data/profile.js`.
- Spherical coordinates convert to Cartesian vectors on the unit globe via `latLngToVector3` (`frontend/src/utils/globeCoords.js`).

## Hacker Skin: `ASCIIGlobe` & `GlobeCanvas`

- Renders a lightweight terminal-styled wireframe projection for low-GPU environments and keyboard-driven exploration.