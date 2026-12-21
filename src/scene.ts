import { Container, Graphics, Sprite, Texture } from 'pixi.js';
import { type Art, Artwork, dreamFiles, roomFiles } from './assets';
import { clamp, config, during, ease, mix } from './config';

const { camera, effects: fx, room: layout, stage, timing: t } = config;

function solid(width: number, height: number, color: number) {
  const sprite = new Sprite(Texture.WHITE);
  sprite.anchor.set(0.5);
  sprite.width = width;
  sprite.height = height;
  sprite.tint = color;
  return sprite;
}

function deepTint(amount: number) {
  const color = fx.deepTint;
  const red = Math.round(mix(255, color >> 16, amount));
  const green = Math.round(mix(255, (color >> 8) & 255, amount));
  const blue = Math.round(mix(255, color & 255, amount));
  return (red << 16) | (green << 8) | blue;
}

type Ripple = { ring: Sprite; splash: Sprite; born: number };

export class RainScene {
  readonly root = new Container();
  private readonly outdoors = this.root.addChild(new Container());
  private readonly interior = this.root.addChild(new Container());
  private readonly mist = this.root.addChild(new Container());
  private readonly glass = this.interior.addChild(new Container());
  private readonly finale = new Container();
  private readonly sky: Sprite;
  private readonly far: Sprite;
  private readonly near: Sprite;
  private readonly ground: Sprite;
  private readonly puddle: Sprite;
  private readonly dream: Sprite;
  private readonly clouds: Sprite[];
  private readonly hand = this.root.addChild(new Container());
  private readonly openHand: Sprite;
  private readonly closedHand: Sprite;
  private readonly front = this.root.addChild(new Container());
  private readonly paint: Sprite;
  private readonly lens: Sprite;
  private readonly curtain = solid(stage.width, stage.height, fx.background);
  private readonly pulse: Sprite;
  private readonly door: Sprite;
  private readonly drops: Sprite[];
  private readonly jamb: Container;
  private readonly rain: { sprite: Sprite; x: number; phase: number; speed: number }[];
  private readonly ripples: Ripple[];
  private rippleIndex = 0;
  private lastTap = -Infinity;
  private roomReleased = false;
  private dreamReleased = false;

  constructor(private readonly art: Artwork, private readonly reduceMotion = false, private readonly reduceFlashing = false) {
    this.sky = this.layer(this.outdoors, 'garden_sky');
    this.far = this.layer(this.outdoors, 'garden_far');
    this.near = this.layer(this.outdoors, 'garden_near');
    this.ground = this.layer(this.outdoors, 'garden_ground');
    this.puddle = this.sprite(this.outdoors, 'puddle', fx.puddle.width, fx.puddle.x, fx.puddle.y);
    this.dream = this.layer(this.mist, 'dream_sky');
    this.clouds = camera.clouds.map(({ width }, index) => this.sprite(this.mist, dreamFiles[index + 1], width));
    this.openHand = this.sprite(this.hand, 'hand_open', camera.hand.width);
    this.closedHand = this.sprite(this.hand, 'hand_closed', camera.hand.width);
    this.paint = this.sprite(this.front, 'paint_texture', stage.width);
    this.lens = this.sprite(this.front, 'lens_drop', fx.lens.width);

    const { doorwayX, portal, returnDoor } = layout;
    this.interior.addChildAt(this.artLayer('room_wall'), 0);
    const sideWall = this.layer(this.interior, 'room_wall');
    sideWall.position.set(doorwayX, 0);
    this.interior.addChildAt(sideWall, 0);
    this.layer(this.glass, 'window_view');
    this.drops = t.glassDrops.map(() => this.sprite(this.glass, 'raindrop', layout.glass.dropWidth));
    this.pulse = this.sprite(this.glass, 'ripple', layout.pulse.size, layout.windowDrop.x, layout.windowDrop.y);
    this.layer(this.interior, 'window_frame');
    const mask = new Graphics()
      .rect(-stage.width, -stage.height, stage.width * 3, stage.height * 2).fill(0xffffff)
      .rect(doorwayX + portal.left, portal.top, portal.width, portal.height).cut();
    this.interior.addChild(mask);
    this.interior.mask = mask;
    // The slab and trim sit over the aperture, so they are siblings of the masked walls.
    const jamb = new Container();
    this.root.addChildAt(jamb, this.root.getChildIndex(this.mist));
    jamb.x = doorwayX;
    this.jamb = jamb;
    this.door = this.doorway(jamb);

    this.outdoors.addChild(this.finale);
    this.finale.position.set(returnDoor.x, returnDoor.y);
    this.finale.scale.set(returnDoor.scale);
    const houseLeft = portal.left - returnDoor.wallInset;
    const houseTop = portal.top - returnDoor.eaveHeight;
    this.finale.addChild(new Graphics()
      .rect(houseLeft, houseTop, returnDoor.wallWidth, portal.height + returnDoor.eaveHeight).fill(returnDoor.wall)
      .rect(houseLeft, houseTop, returnDoor.wallInset * 0.16, portal.height + returnDoor.eaveHeight).fill(returnDoor.edge)
      .rect(houseLeft - returnDoor.wallInset / 2, houseTop - returnDoor.eaveHeight / 2,
        returnDoor.wallWidth, returnDoor.eaveHeight / 2).fill(returnDoor.eave));
    const recess = solid(portal.width, portal.height, returnDoor.recess);
    recess.position.set(0, portal.top + portal.height / 2);
    this.finale.addChild(recess);
    const parent = this.sprite(this.finale, 'parent', 109, 6, 26);
    parent.anchor.y = 1;
    parent.y = portal.top + portal.height;
    this.doorway(this.finale).scale.x *= layout.door.open;

    this.rain = Array.from({ length: fx.rainCount }, () => {
      const sprite = this.sprite(this.front, 'raindrop', fx.rainMinSize + Math.random() * fx.rainSizeRange);
      sprite.rotation = fx.rainSlant;
      return { sprite, x: Math.random(), phase: Math.random(), speed: fx.rainMinSpeed + Math.random() * fx.rainSpeedRange };
    });
    this.ripples = Array.from({ length: fx.ripples }, () => ({
      ring: this.sprite(this.front, 'ripple', fx.rippleWidth),
      splash: this.sprite(this.front, 'splash', fx.splashWidth),
      born: -Infinity,
    }));
    this.root.addChild(this.curtain);
    this.paint.height = stage.height;
    this.draw(0, 0, true, 0);
  }

  resize(width: number, height: number) {
    this.root.position.set(width / 2, height / 2);
    const scale = Math.max(width / stage.safeWidth, height / stage.safeHeight);
    this.root.scale.set(scale);
  }

  tap(x: number, y: number, time: number) {
    const ripple = this.ripples[this.rippleIndex++ % this.ripples.length];
    ripple.born = time;
    const local = this.root.toLocal({ x, y });
    ripple.ring.position.copyFrom(local);
    ripple.splash.position.copyFrom(local);
    this.lastTap = time;
  }

  draw(time: number, waitingTime: number, waiting: boolean, reveal: number) {
    const walk = during(time, t.walk);
    const crossing = during(time, t.threshold);
    const tilt = during(time, t.tilt);
    const returnProgress = during(time, t.descent);
    const dream = during(time, t.ascent) * (1 - returnProgress);
    const lookUp = tilt * (1 - returnProgress);
    const fade = during(time, t.fade);
    const bob = this.reduceMotion ? 0 : Math.sin(walk * Math.PI * 2 * camera.stepCount) * Math.sin(walk * Math.PI) * camera.stepHeight;
    const sway = this.reduceMotion ? 0 : Math.sin(time * camera.swayRate) * camera.sway * lookUp;

    if (!this.roomReleased) {
      this.drawRoom(time, waitingTime, waiting, walk, crossing, bob);
      if (time >= t.stepOutside) {
        this.interior.destroy({ children: true });
        this.jamb.destroy({ children: true });
        this.art.release(roomFiles);
        this.roomReleased = true;
      }
    }

    this.outdoors.visible = time >= t.door;
    this.outdoors.scale.set(camera.gardenZoom + (this.reduceMotion ? 0 : tilt * camera.tiltZoom * (1 - returnProgress)));
    this.outdoors.y = bob * crossing;
    const tint = deepTint(dream);
    const tiltY = this.reduceMotion ? 0 : lookUp * camera.tiltOffset;
    const thresholdShift = this.reduceMotion ? 0 : (1 - crossing) * camera.thresholdParallax;
    const p = camera.parallax;
    const lift = this.reduceMotion ? { sky: 0, far: 0, near: 0, ground: 0, mist: 0 } : camera.lift;
    this.sky.position.set(sway * p.sky, dream * lift.sky);
    this.far.position.set(sway * p.far, tiltY * p.far + dream * lift.far + thresholdShift * p.far);
    this.near.position.set(sway * p.near, tiltY * p.near + dream * lift.near + thresholdShift * p.near);
    this.ground.position.set(sway, tiltY + dream * lift.ground + thresholdShift);
    this.puddle.position.set(this.ground.x + fx.puddle.x, this.ground.y + fx.puddle.y);
    this.far.tint = this.near.tint = this.ground.tint = this.puddle.tint = tint;
    this.finale.visible = returnProgress > 0;
    this.finale.y = this.ground.y + layout.returnDoor.y;

    if (!this.dreamReleased) {
      this.mist.alpha = dream;
      this.mist.visible = dream > 0;
      this.dream.y = (1 - dream) * lift.mist;
      this.clouds.forEach((sprite, index) => {
        const cloud = camera.clouds[index];
        const drift = this.reduceMotion ? 0 : cloud.speed * (time - t.dream) * dream;
        sprite.position.set(cloud.x + drift, cloud.y + (this.reduceMotion ? 0 : (1 - dream) * cloud.lift));
      });
      if (time >= t.releaseDream) {
        this.mist.destroy({ children: true });
        this.art.release(dreamFiles);
        this.dreamReleased = true;
      }
    }

    const hand = during(time, t.hand) * (1 - returnProgress);
    const age = time - this.lastTap;
    const press = this.reduceMotion ? 0 : ease(age / fx.handAttack) * (1 - ease((age - fx.handAttack) / fx.handPress));
    this.hand.visible = hand > 0;
    this.hand.alpha = hand;
    this.hand.position.set(
      camera.hand.x + (this.reduceMotion ? 0 : sway + dream * camera.hand.driftX),
      camera.hand.y + (this.reduceMotion ? 0 : (1 - hand) * camera.hand.slide - dream * camera.hand.driftY),
    );
    this.openHand.alpha = 1 - press * fx.closedOpacity;
    this.closedHand.alpha = press;
    this.drawEffects(time, crossing, dream);
    this.curtain.alpha = Math.max(fade, 1 - reveal);
  }

  destroy() {
    this.root.destroy({ children: true });
    this.art.release();
  }

  private drawRoom(time: number, waitingTime: number, waiting: boolean, walk: number, crossing: number, bob: number) {
    const { doorwayX, door, glass, pulse } = layout;
    const zoom = this.reduceMotion ? camera.interiorZoom : mix(camera.interiorZoom, camera.doorwayZoom, walk);
    const turn = this.reduceMotion ? 0 : during(time, t.turn);
    const x = -doorwayX * turn * zoom;
    this.interior.scale.set(zoom);
    this.interior.position.set(x, bob);
    this.interior.alpha = this.jamb.alpha = 1 - crossing;
    this.jamb.position.set(x + doorwayX * zoom, bob);
    this.jamb.scale.set(zoom);
    this.door.width = door.width * mix(door.closed, door.open, during(time, t.open));
    const pulseAmount = this.reduceFlashing || this.reduceMotion ? 0 : ease((1 - Math.cos(waitingTime * Math.PI * 2 / pulse.period)) * 0.5);
    this.pulse.alpha = mix(pulse.minAlpha, pulse.maxAlpha, pulseAmount)
      * (waiting ? 1 : 1 - during(time, t.reveal));
    this.pulse.width = this.pulse.height = pulse.size * mix(pulse.minScale, pulse.maxScale, pulseAmount);
    this.drops.forEach((drop, index) => {
      const age = time - t.glassDrops[index];
      const fall = ease((age + glass.fall) / glass.fall);
      const trail = ease(age / glass.trail);
      const x = layout.windowDrop.x + Math.sin(index * 2.61) * glass.spread;
      drop.position.set(x, layout.windowDrop.y - glass.rise * (1 - fall) + trail * glass.distance);
      drop.alpha = this.reduceMotion ? 0 : fall * (1 - trail) * (1 - turn);
    });
  }

  private drawEffects(time: number, crossing: number, dream: number) {
    const heavy = during(time, t.heaviness);
    const rain = crossing * (1 - during(time, t.rainOut));
    const count = this.reduceMotion ? 0 : mix(fx.rainLightCount, fx.rainCount, heavy);
    const span = stage.height + fx.rainEntrance + fx.rainExit;
    this.rain.forEach(({ sprite, x, phase, speed }, index) => {
      sprite.visible = rain > 0 && index < count;
      if (!sprite.visible) return;
      const travel = (phase + Math.max(0, time - t.door) * speed / span) % 1;
      sprite.position.set((x - 0.5) * stage.width - (travel - 0.5) * span * fx.rainSlant,
        travel * span - stage.height / 2 - fx.rainEntrance);
      const edge = ease((index + 1) / fx.rainLightCount) * fx.rainPulse;
      sprite.alpha = fx.rainOpacity * rain * ease((count - index) / fx.rainLightCount)
        * mix(1 - edge, 1, Math.sin(travel * Math.PI));
    });
    this.lens.position.set(fx.lens.x + (this.reduceMotion ? 0 : dream * fx.lens.driftX), fx.lens.y + (this.reduceMotion ? 0 : dream * fx.lens.driftY));
    this.lens.alpha = fx.lens.opacity * rain * heavy;
    this.paint.alpha = fx.textureAlpha;
    for (const { ring, splash, born } of this.ripples) {
      const age = time - born;
      const ripple = clamp(age / fx.rippleDuration);
      const impact = clamp(age / fx.splashDuration);
      ring.visible = !this.reduceMotion && ripple < 1;
      splash.visible = !this.reduceMotion && !this.reduceFlashing && impact < 1;
      if (ring.visible) {
        ring.width = ring.height = fx.rippleWidth * mix(fx.rippleStart, 1, ease(ripple));
        ring.alpha = fx.rippleOpacity * (this.reduceFlashing ? .35 : 1) * (1 - ease(ripple));
      }
      if (splash.visible) {
        splash.width = splash.height = fx.splashWidth * ease(impact);
        splash.alpha = 1 - ease(impact);
      }
    }
  }

  private doorway(group: Container) {
    const { portal, door: size } = layout;
    const door = this.sprite(group, 'door', size.width, portal.left, portal.top);
    door.anchor.set(0, 0);
    door.height = size.height;
    this.sprite(group, 'door_frame', portal.width, 0, portal.top + portal.height / 2).height = portal.height;
    return door;
  }

  private artLayer(name: Art) {
    const sprite = new Sprite(this.art.get(name));
    sprite.anchor.set(0.5);
    sprite.width = stage.width;
    sprite.height = stage.height;
    return sprite;
  }

  private layer(group: Container, name: Art) {
    return group.addChild(this.artLayer(name));
  }

  private sprite(group: Container, name: Art, width: number, x = 0, y = 0) {
    const sprite = new Sprite(this.art.get(name));
    sprite.anchor.set(0.5);
    sprite.scale.set(width / sprite.texture.width);
    sprite.position.set(x, y);
    return group.addChild(sprite);
  }
}
