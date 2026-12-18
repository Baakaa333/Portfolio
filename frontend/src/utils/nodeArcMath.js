/**
 * Computes normalized arc apex height proportional to chord distance between two 3D points.
 */
export function computeArcApexHeight(pointA, pointB, baseRadius = 2.0) {
  const dx = (Number(pointA?.x) || 0) - (Number(pointB?.x) || 0);
  const dy = (Number(pointA?.y) || 0) - (Number(pointB?.y) || 0);
  const dz = (Number(pointA?.z) || 0) - (Number(pointB?.z) || 0);
  const chord = Math.sqrt(dx * dx + dy * dy + dz * dz);
  return Number((baseRadius + Math.min(1.2, chord * 0.35)).toFixed(4));
}