// Builds the dotted Asia-Pacific map used on the About page from Natural Earth land data (public domain).
// Usage: node tools/make-map.mjs <path-to-ne_50m_land.geojson>
// Output: tools/apac-dots.json (dot centres in map units; projection in PROJ below)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
export const PROJ = { lon0: 70, lon1: 158, lat0: -40, lat1: 46, scale: 10 }; // equirectangular crop
const STEP = 0.9; // degrees between dots

const src = process.argv[2];
if (!src) { console.error('pass the path to ne_50m_land.geojson'); process.exit(1); }
const geo = JSON.parse(fs.readFileSync(src, 'utf8'));

// collect rings with bounding boxes
const rings = [];
for (const f of geo.features) {
  const g = f.geometry;
  const polys = g.type === 'Polygon' ? [g.coordinates] : g.type === 'MultiPolygon' ? g.coordinates : [];
  for (const poly of polys) {
    const outer = poly[0];
    let minX = 180, maxX = -180, minY = 90, maxY = -90;
    for (const [x, y] of outer) { minX = Math.min(minX, x); maxX = Math.max(maxX, x); minY = Math.min(minY, y); maxY = Math.max(maxY, y); }
    if (maxX < PROJ.lon0 - 2 || minX > PROJ.lon1 + 2 || maxY < PROJ.lat0 - 2 || minY > PROJ.lat1 + 2) continue;
    rings.push({ poly, minX, maxX, minY, maxY });
  }
}
const inRing = (x, y, ring) => {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, yi] = ring[i], [xj, yj] = ring[j];
    if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
};
const onLand = (x, y) => rings.some((r) => x >= r.minX && x <= r.maxX && y >= r.minY && y <= r.maxY
  && inRing(x, y, r.poly[0]) && !r.poly.slice(1).some((h) => inRing(x, y, h)));

const dots = [];
for (let lat = PROJ.lat1; lat >= PROJ.lat0; lat -= STEP) {
  for (let lon = PROJ.lon0; lon <= PROJ.lon1; lon += STEP) {
    if (onLand(lon, lat)) dots.push([Math.round((lon - PROJ.lon0) * PROJ.scale), Math.round((PROJ.lat1 - lat) * PROJ.scale)]);
  }
}
fs.writeFileSync(path.join(ROOT, 'apac-dots.json'), JSON.stringify({ proj: PROJ, step: STEP, dots }));
console.log('dots:', dots.length);
