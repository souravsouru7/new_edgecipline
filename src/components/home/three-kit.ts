import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

/** Small three.js helpers used by the hero laptop scene (device-scene.ts). */
export { RoundedBoxGeometry };

/** Collects everything that owns GPU memory so the scene can release it. */
export class Bin {
  private items: { dispose(): void }[] = [];
  add<T extends { dispose(): void }>(item: T): T {
    this.items.push(item);
    return item;
  }
  dispose() {
    for (const item of this.items) item.dispose();
    this.items = [];
  }
}

/** Rounded rectangle path on a 2D canvas. */
export function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
