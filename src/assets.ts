import { CanvasSource, Texture } from 'pixi.js';
import { config } from './config';

export const assetUrl = (file: string) => `${import.meta.env.BASE_URL}assets/first_rain/${file}`;

export const roomFiles = ['room_wall', 'window_view', 'window_frame'] as const;
export const dreamFiles = ['dream_sky', 'cloud_01', 'cloud_02', 'cloud_03'] as const;
const commonFiles = [
  'garden_sky', 'garden_far', 'garden_near', 'garden_ground', 'door_frame', 'door',
  'puddle', 'hand_open', 'hand_closed', 'parent', 'raindrop', 'splash', 'ripple', 'lens_drop', 'paint_texture',
] as const;
const files = [...roomFiles, ...dreamFiles, ...commonFiles] as const;
export type Art = typeof files[number];

export class Artwork {
  private textures = new Map<Art, Texture>();

  async load() {
    const results = await Promise.allSettled(files.map(async (name) => {
      const image = new Image();
      image.src = assetUrl(`${name}.png`);
      await image.decode();
      const scale = Math.min(1, config.stage.textureWidth / image.naturalWidth);
      const bitmap = document.createElement('canvas');
      bitmap.width = Math.round(image.naturalWidth * scale);
      bitmap.height = Math.round(image.naturalHeight * scale);
      const context = bitmap.getContext('2d')!;
      context.imageSmoothingQuality = 'high';
      context.drawImage(image, 0, 0, bitmap.width, bitmap.height);
      this.textures.set(name, new Texture({ source: new CanvasSource({ resource: bitmap }) }));
    }));
    const failure = results.find((result) => result.status === 'rejected');
    if (failure) {
      this.release();
      throw failure.reason;
    }
  }

  get(name: Art) {
    return this.textures.get(name)!;
  }

  release(names: readonly Art[] = files) {
    for (const name of names) {
      this.textures.get(name)?.destroy(true);
      this.textures.delete(name);
    }
  }
}
