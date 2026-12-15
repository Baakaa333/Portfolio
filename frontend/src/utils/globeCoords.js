/**
 * Converts geographic latitude/longitude coordinates into Three.js 3D sphere vectors.
 */
export function latLngToVector3(lat, lng, radius = 2.0) {
  const safeLat = Math.max(-90, Math.min(90, Number(lat) || 0));
  const safeLng = Number(lng) || 0;

  const phi = (90 - safeLat) * (Math.PI / 180);
  const theta = (safeLng + 180) * (Math.PI / 180);

  const x = -(radius * Math.sin(phi) * Math.cos(theta));
  const z = radius * Math.sin(phi) * Math.sin(theta);
  const y = radius * Math.cos(phi);

  return {
    x: Number(x.toFixed(5)),
    y: Number(y.toFixed(5)),
    z: Number(z.toFixed(5)),
  };
}