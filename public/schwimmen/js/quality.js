// Decides between the full scene and the light one. Force either with ?lite or ?full.
const query = new URLSearchParams(location.search);
const forced = query.has('lite') ? 'lite' : query.has('full') ? 'full' : null;
const listeners = [];
const remembered = () => { try { return sessionStorage.getItem('schwimmen-lite'); } catch { return null; } };

let lite = forced ? forced === 'lite' :
  Boolean(remembered() || navigator.connection?.saveData || navigator.deviceMemory <= 2 || navigator.hardwareConcurrency <= 2);
document.documentElement.classList.toggle('lite', lite);

export const isLite = () => lite;
export const onLite = listener => listeners.push(listener);

function goLite() {
  if (lite || forced) return;
  lite = true;
  document.documentElement.classList.add('lite');
  try { sessionStorage.setItem('schwimmen-lite', '1'); } catch { /* private mode */ }
  listeners.forEach(listener => listener());
}

// The clock reports every frame. Ten slow ones out of sixteen means this phone needs the light scene.
// A late frame only counts while the visitor is using the page: browsers slow covered windows on purpose.
const recent = [];
export function reportFrame(cost, delay) {
  if (lite || forced || performance.now() < 3000) return;
  recent.push(cost > 14 || (delay > 70 && document.hasFocus()));
  if (recent.length > 16) recent.shift();
  if (recent.length === 16 && recent.filter(Boolean).length >= 10) goLite();
}
