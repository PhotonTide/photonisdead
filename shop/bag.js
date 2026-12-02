// The bag, shared by /shop and /prints: one list kept in this browser, and checkout hands
// every line (clothes and prints together) to Shopify in one go. Needs catalog.js first;
// each page calls initBag(open) once its markup is in place.
var bag = [];   // [{ v: variant id, q: quantity }]
const MAX_Q = 10, BAG_KEY = 'pt-bag', OUT_KEY = 'pt-bag-out';

// variant id -> what it is, for the bag lines
const VARIANTS = new Map();
MERCH.forEach(item => {
  const sizes = item.sizes || SIZES;
  Object.entries(item.colors).forEach(([color, c]) => c.v.forEach((v, i) =>
    VARIANTS.set(v, { item, name: item.name, opt: `${color.toLowerCase()} · ${sizes[i]}`, price: item.price, thumb: '/media/shop/' + c.img[0] + '.jpg' })));
});
PRINTS.forEach(item => item.sizes.forEach(s =>
  VARIANTS.set(s.v, { item, name: item.name, opt: `print · ${sizeLabel(s)}`, price: s.price, thumb: '/media/prints/thumbs/' + item.slug + '.jpg', art: true })));

// clothes are limited editions; prints are open editions
const limitOf = item => (typeof item.left === 'number' ? item.left : Infinity);
// how many of a piece (all colours and sizes together) are already in the bag
function inBag(item){ return bag.reduce((n, l) => n + (VARIANTS.get(l.v).item === item ? l.q : 0), 0); }

function bagAdd(v){
  const item = VARIANTS.get(v).item;
  if (inBag(item) >= limitOf(item)) return false;   // no more than are left
  const line = bag.find(l => l.v === v);
  if (line) { if (line.q >= MAX_Q) return false; line.q++; } else bag.push({ v, q: 1 });
  bagSave(); bagPaint();
  const btn = document.getElementById('bag-btn'); btn.classList.add('bump'); setTimeout(() => btn.classList.remove('bump'), 700);
  return true;
}
function bagSave(){ try { localStorage.setItem(BAG_KEY, JSON.stringify(bag)); } catch (e) {} }
function bagLoad(){
  try {
    // someone who went to checkout more than an hour ago has most likely paid: start them fresh
    const out = +localStorage.getItem(OUT_KEY);
    if (out && Date.now() - out > 36e5) { localStorage.removeItem(BAG_KEY); localStorage.removeItem(OUT_KEY); }
    const saved = JSON.parse(localStorage.getItem(BAG_KEY) || '[]');
    if (!Array.isArray(saved)) return [];
    // keep only what's still available: drop sold-out pieces and trim to what's left
    const room = new Map([...MERCH, ...PRINTS].map(it => [it, Math.max(0, limitOf(it))]));
    return saved.filter(l => VARIANTS.has(l.v) && l.q > 0).map(l => {
      const it = VARIANTS.get(l.v).item, q = Math.min(MAX_Q, Math.floor(l.q), room.get(it));
      room.set(it, room.get(it) - q);
      return { v: l.v, q };
    }).filter(l => l.q > 0);
  } catch (e) { return []; }
}
function bagPaint(){
  const $ = id => document.getElementById(id);
  const count = bag.reduce((n, l) => n + l.q, 0);
  $('bag-count').textContent = count;
  $('bag-btn').classList.toggle('full', count > 0);
  $('bag-btn').setAttribute('aria-label', `bag, ${count} item${count === 1 ? '' : 's'}`);
  $('bag-empty').hidden = count > 0;
  $('bag-foot').hidden = count === 0;
  $('bag-list').innerHTML = bag.map((l, i) => {
    const p = VARIANTS.get(l.v);
    return `<li class="line" data-i="${i}">
      <div class="thumb${p.art ? ' art' : ''}"><img src="${p.thumb}" alt=""></div>
      <div><p class="line-name">${p.name}</p><p class="line-opt">${p.opt}</p>
        <div class="qty"><button type="button" data-q="-1" aria-label="one fewer"${l.q <= 1 ? ' disabled' : ''}>−</button><span aria-label="quantity">${l.q}</span><button type="button" data-q="1" aria-label="one more"${l.q >= MAX_Q || inBag(p.item) >= limitOf(p.item) ? ' disabled' : ''}>+</button></div></div>
      <div class="line-r">$${p.price * l.q}<button type="button" class="remove" data-rm>remove</button></div>
    </li>`;
  }).join('');
  $('bag-sub').textContent = '$' + bag.reduce((n, l) => n + VARIANTS.get(l.v).price * l.q, 0);
  $('bag-checkout').href = `${STORE}/cart/${bag.map(l => `${l.v}:${l.q}`).join(',')}`;
}
function initBag(open){
  const $ = id => document.getElementById(id), bagEl = $('bag');
  $('bag-list').addEventListener('click', e => {
    const b = e.target.closest('button'), li = e.target.closest('.line'); if (!b || !li) return;
    const line = bag[+li.dataset.i];
    if ('rm' in b.dataset) bag.splice(+li.dataset.i, 1);
    else if (b.dataset.q) {
      const it = VARIANTS.get(line.v).item;
      if (+b.dataset.q < 0) line.q = Math.max(1, line.q - 1);
      else if (line.q < MAX_Q && inBag(it) < limitOf(it)) line.q++;
    }
    bagSave(); bagPaint();
    if (!bag.length) $('bag-close').focus();
  });
  $('bag-btn').addEventListener('click', () => bagEl.showModal());
  $('bag-close').addEventListener('click', () => bagEl.close());
  bagEl.addEventListener('click', e => { if (e.target === bagEl) bagEl.close(); });
  $('bag-checkout').addEventListener('click', () => { try { localStorage.setItem(OUT_KEY, Date.now()); } catch (e) {} });
  bag = bagLoad();
  if (open) { $('bag-btn').hidden = false; bagPaint(); }
}
