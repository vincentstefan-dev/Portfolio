import { cutSheets } from './sheets.js';
import { startMotion } from './motion.js';
import { startTheme } from './theme.js';
import { startCarousel } from './carousel.js';
import { startInquiry } from './inquiry.js';
import { startHosts } from './hosts.js';
import { startLevels } from './levels.js';
import { startSpeech } from './speech.js';
import { startCharacters } from './characters.js';
import { startWater } from './water.js';

const menu = document.querySelector('.menu');
const nav = document.querySelector('.nav');
const toggleMenu = open => {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
};
menu.addEventListener('click', () => toggleMenu(!nav.classList.contains('open')));
nav.addEventListener('click', event => { if (event.target.closest('a')) toggleMenu(false); });

// What the visitor can touch comes first; scenery waits until the page is idle.
startTheme();
cutSheets();
startMotion();
startCarousel();
startInquiry();
startLevels();
startSpeech();
const whenIdle = window.requestIdleCallback || (task => setTimeout(task, 200));
whenIdle(() => { startWater(); startHosts(); startCharacters(); }, { timeout:1500 });
