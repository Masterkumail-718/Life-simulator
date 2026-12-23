import { Assets, Container, Graphics, Sprite, type Texture } from 'pixi.js';
import { childhood, life, task05 } from './config';
import type { Save } from './life';
import type { SceneManager } from './manager';
import { economyFor } from './sim/world';

const files = Object.keys(import.meta.glob('/public/assets/header/*.png')).map(path => path.split('/').at(-1)!);
const names = ['sky','far_hills','near_hills','trees','house','foreground','sun','moon','cloud_01','cloud_02','cloud_03','smoke'] as const;
type Layer = typeof names[number];
const { width, height } = life.landscape;
const TAU = Math.PI * 2;
const ink = 0x4b4c45;

export type LandscapeConditions = {
  season: number;
  time: number;
  weather: NonNullable<Save['child']['weather']>['kind'] | '';
  economy: string;
};

export class Landscape {
  readonly root = new Container();
  private world = new Container();
  private art = new Map<Layer, Graphics>();
  private images = new Map<Layer, Sprite>();
  private stars = new Graphics();
  private details = new Graphics();
  private windows = new Graphics();
  private birds = new Graphics();
  private particles = new Container();
  private dots: Graphics[] = [];
  private elapsed = 0;
  private month = -1;
  private weather: LandscapeConditions['weather'] = '';
  private season = 0;
  private ratio = 1;
  private motion = matchMedia('(prefers-reduced-motion: reduce)');

  constructor() {
    this.root.addChild(this.world);
    for (const key of ['sky','sun','moon','cloud_01','cloud_02','cloud_03','far_hills','near_hills','trees','house','foreground','smoke'] as const) {
      const layer = new Graphics();
      this.art.set(key, layer);
      this.world.addChild(layer);
      if (key === 'moon') this.world.addChild(this.stars);
      if (key === 'house') this.world.addChild(this.windows);
    }
    this.world.addChild(this.details, this.birds, this.particles);
    for (let i = 0; i < childhood.header.particles; i++) {
      const particle = new Graphics();
      this.dots.push(particle);
      this.particles.addChild(particle);
    }
  }

  setMonth(save: Save): LandscapeConditions {
    this.month = save.ageMonths;
    this.particles.visible = !this.motion.matches && !document.documentElement.classList.contains('reduce-motion');
    const within = save.ageMonths % life.monthsPerYear;
    this.season = Math.floor(within / (life.monthsPerYear / life.landscape.seasons.length));
    const time = save.family.birth===save.ageMonths?0:save.relations.weddingMonth===save.ageMonths?2:save.ageMonths % childhood.header.sky.length;
    const night = time === 3;
    const [top, bottom] = childhood.header.sky[time];
    const [, haze, field, hills] = life.landscape.seasons[this.season];
    this.weather = save.child.weather?.month === save.ageMonths ? save.child.weather.kind
      : this.season === 0 && within % childhood.header.weatherCycle === 0 ? 'snow'
      : within % childhood.header.weatherCycle === 1 ? 'mist' : '';
    const pick = (key: Layer) => this.art.get(key)!.clear();
    const sky = pick('sky');
    for (let i = 0; i < childhood.header.gradientSteps; i++) {
      const fraction = i / childhood.header.gradientSteps;
      const blend = (shift: number) => Math.round((top >> shift & 255) * (1 - fraction) + (bottom >> shift & 255) * fraction);
      sky.rect(-20, fraction * height, width + 40, height / childhood.header.gradientSteps + 1)
        .fill(blend(16) << 16 | blend(8) << 8 | blend(0));
    }
    this.stars.clear();
    if (night) for(let i=0;i<18;i++) this.stars.circle((i * 83 + 31) % width, (i * 17 + 8) % 63, i % 4 ? 0.85 : 1.4).fill({color:0xf8e4b4,alpha:0.54});
    pick('sun').circle(0,0,17).fill({color:0xfde5a4,alpha:.18}).circle(0,0,12).fill(0xf8dda1);
    pick('moon').circle(0,0,12).fill(0xf0e2be).circle(5,-3,10).fill(top);
    this.art.get('sun')!.visible=!night;
    this.art.get('moon')!.visible=night;
    this.art.get('sun')!.position.set(73+time*98,time===1?22:42);
    this.art.get('moon')!.position.set(265,30);
    pick('far_hills').moveTo(-20,90).quadraticCurveTo(58,45,127,75).quadraticCurveTo(219,112,305,55)
      .quadraticCurveTo(340,48,390,69).lineTo(390,175).lineTo(-20,175).closePath().fill({color:haze,alpha:.58});
    pick('near_hills').moveTo(-20,116).quadraticCurveTo(60,78,155,100).quadraticCurveTo(249,128,388,77)
      .lineTo(388,175).lineTo(-20,175).closePath().fill(field);
    const trees = pick('trees');
    const age = save.ageMonths / life.monthsPerYear;
    for (const [x,y] of [[16,125],[48,121],[82,120],[100,115],[288,126],[311,124],[342,115]]) {
      const tall = 23 + x % 15 + Math.min(life.finalAge,age)*1.2;
      trees.moveTo(x,y).lineTo(x+2,y-tall).stroke({color:0x63584c,width:3});
      if(this.season===0) {
        trees.moveTo(x+1,y-tall*.48).lineTo(x-9,y-tall*.72)
          .moveTo(x+2,y-tall*.63).lineTo(x+12,y-tall*.91).stroke({color:0x776959,width:1.8});
      } else {
        const tint=this.season===1?0x87996c:this.season===2?0x699764:0xa48755;
        trees.ellipse(x+2,y-tall*.69,10,tall*.32).fill(tint).ellipse(x-5,y-tall*.55,5,8).fill({color:tint,alpha:.82});
        if(this.season===1) for(let i=0;i<6;i++) trees.circle(x+i*3-7,y-tall*.87+i%3*5,1.3).fill(0xe8b7a5);
      }
    }
    const house = pick('house');
    const variant = task05.housingVariants[Math.max(0, Math.min(4, Math.round(save.money.room>=0?save.money.room:save.familyProfile.housingType)))];
    const x = 239 - variant.width / 2;
    house.rect(x,102,variant.width,27).fill(variant.walls).rect(245,87,6,12).fill(0x7f6459)
      .moveTo(x-8,104).lineTo(239,83).lineTo(x+variant.width+8,104).closePath().fill(variant.roof)
      .rect(233,112,10,17).fill(0x6e6650);
    if (variant.extraRoom) house.rect(x + variant.width - 2, 110, 13, 19).fill(variant.walls)
      .moveTo(x + variant.width - 4, 111).lineTo(x + variant.width + 5, 102).lineTo(x + variant.width + 14, 111).closePath().fill(variant.roof);
    const home = save.child.parentAway !== save.ageMonths;
    const economy = economyFor(save.world, save.country.id);
    const recession = economy?.phase === 'recession';
    this.windows.clear().rect(220,110,7,7).rect(249,110,8,7)
      .fill(night && home && !recession ? 0xffcf85 : home ? 0xdcbf92 : 0x786e68);
    if (recession) this.windows.rect(220,110,7,7).fill(0x786e68);
    if(night && home && !recession) this.windows.circle(224,113,11).circle(253,113,12).fill({color:0xffbc67,alpha:.18});
    pick('foreground').moveTo(-20,144).quadraticCurveTo(79,105,160,141).quadraticCurveTo(238,153,392,129)
      .lineTo(390,180).lineTo(-20,180).closePath().fill(hills)
      .moveTo(104,170).quadraticCurveTo(185,134,235,129).quadraticCurveTo(181,142,142,170).closePath().fill(0xc3ab80);
    const props = this.details.clear();
    if(age>=childhood.header.swingAge) props.moveTo(113,131).lineTo(121,106).lineTo(146,106).lineTo(152,133)
      .moveTo(129,106).lineTo(129,123).lineTo(139,123).lineTo(139,106).stroke({color:ink,width:1.6});
    if(age>=childhood.header.gardenAge) for(let i=0;i<5;i++) props.ellipse(264+i*5,132-i%2*3,3,2.3).fill(0x789864).circle(267+i*4,129,1).fill(0xe3b297);
    if(age>=childhood.header.bikeAge) props.circle(193,130,5).circle(207,130,5)
      .moveTo(193,130).lineTo(200,122).lineTo(205,130).lineTo(193,130).stroke({color:0x764f4a,width:1.4});
    if(save.child.school) props.roundRect(241,122,5,7,1).fill(0x715f80);
    pick('smoke').ellipse(0,0,7,4).ellipse(5,-6,9,5).ellipse(13,-12,8,5).fill({color:0xe6d8bf,alpha:home?.29:.08});
    this.birds.clear().moveTo(0,3).quadraticCurveTo(5,-1,9,3).quadraticCurveTo(14,-1,18,2)
      .moveTo(23,7).quadraticCurveTo(27,4,30,7).quadraticCurveTo(33,4,37,6)
      .stroke({color:0x534e55,width:1.1,alpha:night?.08:.7});
    for (let i=0;i<3;i++) pick(('cloud_0'+(i+1)) as Layer).ellipse(0,0,26+i*2,5)
      .ellipse(-7,-4,14,5).ellipse(9,-3,17,4).fill({color:0xf6e6ce,alpha:this.weather==='rain'?.28:.45});
    this.dots.forEach((dot,i)=>{
      dot.clear();
      if(this.weather==='rain') dot.moveTo(0,0).lineTo(-2,8+i%5).stroke({color:0xc8dce6,width:.8,alpha:.55});
      else if(this.weather==='snow') dot.circle(0,0,1+i%3*.35).fill({color:0xf4e9d7,alpha:.76});
      else if(this.weather==='mist') dot.ellipse(0,0,22+i%12,2+i%3).fill({color:0xe1dec7,alpha:.12});
      else dot.ellipse(0,0,1+i%3*.55,this.season===2?1.05:1.8).fill(this.season===3?0xd7a05d:this.season===1?0xe5b6ad:0xf4de82);
    });
    this.world.alpha=night?.88:time===2?.94:1;
    this.applyImages();
    return { season: this.season, time, weather: this.weather, economy: economy?.phase ?? 'normal' };
  }

  private applyImages() {
    for(const [key, sprite] of this.images) {
      const procedural = this.art.get(key)!;
      sprite.visible = procedural.visible;
      sprite.position.copyFrom(procedural.position);
      sprite.rotation = procedural.rotation;
      sprite.skew.copyFrom(procedural.skew);
      procedural.renderable = false;
    }
  }

  async enter(manager: SceneManager, host: HTMLElement) {
    await manager.mountPixi(host);
    manager.app.stage.addChild(this.root);
    await Promise.all(names.filter((key) => files.includes(key+'.png')).map(async (key) => {
      const url=import.meta.env.BASE_URL+'assets/header/'+key+'.png';
      try {
        const texture=await Assets.load<Texture>(url);
        const sprite=new Sprite(texture);
        const decor = key === 'sun' || key === 'moon' || key === 'smoke' || key.startsWith('cloud');
        const dimensions = decor ? (key.startsWith('cloud') ? [70,23] : [30,30]) : [width,height];
        sprite.width=dimensions[0]; sprite.height=dimensions[1];
        if(decor) sprite.anchor.set(.5);
        const layer=this.art.get(key)!;
        this.world.addChildAt(sprite,this.world.getChildIndex(layer)+1);
        this.images.set(key,sprite);
      } catch {
        // The procedural layer stays visible if the replacement cannot be decoded.
      }
    }));
    this.applyImages();
  }

  resize(w: number, h: number) {
    this.ratio=Math.max(w/width,h/height);
    this.root.scale.set(this.ratio);
    this.root.position.set((w-width*this.ratio)/2,(h-height*this.ratio)/2);
  }

  frame(seconds: number) {
    if(document.hidden || this.motion.matches || document.documentElement.classList.contains('reduce-motion')) return;
    this.elapsed+=Math.min(seconds,.1);
    const t=this.elapsed;
    this.world.x=Math.sin(t*.3)*1.8;
    this.world.y=Math.sin(t*.21)*.85;
    this.world.rotation=Math.sin(t*.25)*.002;
    this.art.get('far_hills')!.x=Math.sin(t*.25)*2;
    this.art.get('near_hills')!.x=Math.sin(t*.34)*3;
    this.art.get('trees')!.skew.x=Math.sin(t*.88)*.013;
    this.art.get('trees')!.x=Math.sin(t*.88)*-1.4;
    for(let i=0;i<3;i++) this.art.get(('cloud_0'+(i+1)) as Layer)!.position.set(((t*(3+i)+i*137)%(width+110))-51,20+i*13);
    this.art.get('smoke')!.position.set(248+Math.sin(t*.73)*4,79-(t*6)%10);
    this.birds.position.set((t*9+this.month*27)%(width+60)-25,39+Math.sin(t)*3);
    this.dots.forEach((dot,i)=>{
      const progress=(t*(this.weather==='rain'?1.65:this.weather==='mist'?.07:.25)+(i*.61803))%1;
      const x=(i*83+Math.sin(t+i)*12+(this.weather==='rain'?-progress*25:0)+width)%width;
      const y=(this.weather==='mist'?58:0)+progress*(this.weather==='mist'?79:height);
      dot.position.set(x,y);
      dot.alpha=this.weather==='rain'?.64:this.weather==='mist'?.78:.38+.31*Math.sin(t+i);
    });
    this.applyImages();
  }

  async exit() {
    this.root.destroy({children:true});
    await Promise.all([...this.images.keys()].map((key)=>Assets.unload(import.meta.env.BASE_URL+'assets/header/'+key+'.png')));
  }
}
