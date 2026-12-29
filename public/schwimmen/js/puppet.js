// A flat paper character drawn as one sheet. It bends in a smooth wave from head to tail, light slides
// over the bend, and it turns around by spinning on its edge like a card.
import { isLite } from './quality.js';

// Every picture faces right. ratio: width / height. size: relative width. upright: bends from top to bottom.
const ART = {
  'orca-buceando': { ratio:1.354, size:1.15 },
  'orca-sonriente': { ratio:1.581, size:1.15 },
  'tiburon-nadando': { ratio:1.123, size:1.1 },
  'tiburon-saludando': { ratio:1.134, size:.95 },
  'foca-nadando': { ratio:1.565, size:1 },
  'foca-saludando': { ratio:1.358, size:.95 },
  'ballena': { ratio:2.254, size:1.25 },
  'caballito-de-mar': { ratio:.584, size:.5, upright:true },
  'pez-naranja': { ratio:1.408, size:.72 },
};
const pictures = new Map();
export function load(name) {
  if (!pictures.has(name)) {
    const picture = new Image();
    picture.src = `img/toon-${name}.webp`;
    pictures.set(name, picture.decode().then(() => picture));
  }
  return pictures.get(name);
}

const SHADOW = 8; // room around the sheet for its shadow

export function createPuppet(parent) {
  const canvas = document.createElement('canvas');
  canvas.className = 'puppet';
  parent.append(canvas);
  const context = canvas.getContext('2d');
  const sheet = document.createElement('canvas'); // the character at its final size, with its shadow
  let ratio = 1, reach = 0, upright = false, wanted = null;
  const puppet = { name:null, width:0, height:0, dress, fold, turn };

  // width: how wide a character of size 1 would be.
  async function dress(name, width) {
    wanted = name + width;
    const art = ART[name], picture = await load(name);
    if (wanted !== name + width) return;
    upright = Boolean(art.upright);
    puppet.name = name;
    puppet.width = Math.round(width * art.size);
    puppet.height = Math.round(puppet.width / art.ratio);
    ratio = isLite() ? 1 : Math.min(devicePixelRatio || 1, 2);
    reach = Math.ceil((upright ? puppet.height * .075 : puppet.width * .09) * 1.25);

    sheet.width = Math.round((puppet.width + SHADOW * 2) * ratio);
    sheet.height = Math.round((puppet.height + SHADOW * 2) * ratio);
    const ink = sheet.getContext('2d');
    ink.imageSmoothingQuality = 'high';
    Object.assign(ink, { shadowColor:'#3c28144d', shadowOffsetX:2 * ratio, shadowOffsetY:3 * ratio, shadowBlur:3 * ratio });
    ink.drawImage(picture, SHADOW * ratio, SHADOW * ratio, puppet.width * ratio, puppet.height * ratio);

    const space = Math.ceil(reach * ratio);
    canvas.width = sheet.width + (upright ? space * 2 : 0);
    canvas.height = sheet.height + (upright ? 0 : space * 2);
    canvas.style.width = canvas.width / ratio + 'px';
    canvas.style.height = canvas.height / ratio + 'px';
    // The canvas is larger than the character; the margins keep the character where it belongs.
    canvas.style.margin = `${(puppet.height - canvas.height / ratio) / 2}px ${(puppet.width - canvas.width / ratio) / 2}px`;
    fold(0);
  }

  function fold(time, { speed = 1, strength = 1 } = {}) {
    if (!puppet.name) return;
    const length = upright ? sheet.height : sheet.width, across = upright ? sheet.width : sheet.height;
    const space = Math.ceil(reach * ratio), swing = (upright ? puppet.height * .075 : puppet.width * .09) * strength * ratio;
    const offset = place => {
      const tail = upright ? place : 1 - place;
      return swing * (.1 + tail * tail) * Math.sin(time * speed * 6.283 - tail * 2.6);
    };
    context.globalCompositeOperation = 'source-over';
    context.clearRect(0, 0, canvas.width, canvas.height);
    // Slices sit on whole pixels, so neighbours always meet exactly and no line shows between them.
    const slice = isLite() ? 3 : 2;
    for (let start = 0; start < length; start += slice) {
      const size = Math.min(slice, length - start), shift = space + offset((start + size / 2) / length);
      if (upright) context.drawImage(sheet, 0, start, across, size, shift, start, across, size);
      else context.drawImage(sheet, start, 0, size, across, start, shift, size, across);
    }
    if (isLite()) return;
    // One soft gradient follows the bend: rising paper catches the light, falling paper loses it.
    const light = upright ? context.createLinearGradient(0, 0, 0, length) : context.createLinearGradient(0, 0, length, 0);
    for (let k = 0; k <= 12; k++) {
      const slope = (offset(Math.min(1, k / 12 + .02)) - offset(Math.max(0, k / 12 - .02))) / (length * .04);
      light.addColorStop(k / 12, slope > 0 ? `rgba(30,20,60,${Math.min(.26, slope * .55).toFixed(3)})` : `rgba(255,255,255,${Math.min(.24, -slope * .5).toFixed(3)})`);
    }
    context.globalCompositeOperation = 'source-atop';
    context.fillStyle = light;
    context.fillRect(0, 0, canvas.width, canvas.height);
  }

  function turn(degrees) {
    canvas.style.transform = `perspective(600px) rotateY(${degrees.toFixed(1)}deg)`;
  }
  return puppet;
}
