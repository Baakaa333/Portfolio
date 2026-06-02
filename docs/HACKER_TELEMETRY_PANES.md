# Hacker Skin Telemetry & Visual Panes

The Hacker skin combines lightweight canvas and terminal components tuned for smooth frame rates:

- **Matrix Rain (`MatrixRain.jsx` + `matrixConfig.js`)**: Dynamically caps glyph column count (`computeMatrixColumns`) based on viewport width so mobile GPUs stay responsive.
- **Tor Relay Boot (`TorBootSequence.jsx` + `torCircuitGenerator.js`)**: Formats simulated 3-hop guard/middle/exit circuit lines with country codes and latency readouts.
- **System Health (`SystemHealthPane.jsx` + `systemHealthSim.js`)**: Keeps synthetic CPU, RAM, and packet metrics clamped within realistic bounds (`5% - 96%`).