// Everything the shop sells, shared by /shop (clothes) and /prints (prints) so both pages
// can show the one bag. Prices here are what the site shows; Shopify charges its own price.
const STORE = 'https://photontide.myshopify.com';

// ── clothes (Tapstitch). Limited editions: `edition` is how many will ever be made and
// `left` is what's still available. Lower `left` as orders come in; at 0 the piece shows
// "sold out" and can't be added to the bag. Each colour has its own variant per size.
const SIZES = ['S', 'M', 'L', 'XL', '2XL'];
const MERCH = [
  { name: 'photontide hoodie', price: 75, edition: 15, left: 7,
    desc: 'A heavyweight hoodie carrying the PHOTON TIDE mark, washed and frayed so it feels like it was found rather than made. Printed on the front and the back, cut loose and thick enough for cold nights spent looking into the unknown.',
    fit: { 'length': [70, 72, 74, 76, 78], 'chest': [66, 68, 70, 72, 74], 'shoulder': [63, 65, 67, 69, 71], 'sleeve': [53.5, 54.5, 55.5, 56.5, 57.5] },
    note: '360 gsm washed fleece · loose fit · printed front and back · allow 3–4 weeks for delivery',
    worn: ['hoodie-worn-3', 'hoodie-worn-2', 'hoodie-worn-1', 'hoodie-worn-4', 'hoodie-worn-5'],
    colors: {
      'Black':       { img: ['hoodie-1', 'hoodie-2'], v: [52443222475047, 52443222507815, 52443222540583, 52443222573351, 52443222606119] },
      'Medium Gray': { img: ['hoodie-3', 'hoodie-4'], v: [52443222311207, 52443222343975, 52443222376743, 52443222409511, 52443222442279] },
    } },
  { name: 'photonisdead spiral zip up', price: 75, edition: 15, left: 10,
    desc: 'A boxy fleece-lined zip up with PHOTONISDEAD across the chest, split by a full-length zipper that runs from hem to hood. On the back, a figure walks into the spiral. Cropped, oversized and warm, made for nights spent somewhere between here and the unknown.',
    fit: { 'length': [61, 63, 65, 66.5, 68], 'chest': [71, 73.5, 76, 78.5, 81], 'shoulder': [69.5, 72, 74.5, 77, 79.5], 'sleeve': [53, 55, 56, 58, 59] },
    note: 'boxy fleece-lined full zip · spiral on the back · allow 3–4 weeks for delivery',
    colors: {
      'Black': { img: ['zip-1', 'zip-2'], v: [52453785076007, 52453785108775, 52453785141543, 52453785174311, 52453785207079] },
    } },
  { name: 'photontide crewneck', price: 50, edition: 15, left: 12,
    desc: 'A washed crewneck with the lone figure standing at the center of a spiral of light. Heavyweight knit cotton with a worn-in vintage wash, cut boxy and loose with raglan sleeves and ribbed collar and cuffs.',
    fit: { 'length': [62, 64, 66, 68, 70], 'chest': [56, 58, 60, 62, 64], 'sleeve': [74, 76, 78, 80, 82] },
    note: 'heavyweight washed crewneck · raglan sleeves · allow 3–4 weeks for delivery',
    colors: {
      'Black': { img: ['crewneck-1', 'crewneck-2'], v: [52443223228711, 52443223261479, 52443223294247, 52443223327015, 52443223359783] },
      'Gray':  { img: ['crewneck-3', 'crewneck-4'], v: [52443223064871, 52443223097639, 52443223130407, 52443223163175, 52443223195943] },
    } },
  { name: 'photontide shirt', price: 38, edition: 12, left: 6,
    desc: 'A snow-washed tee with raw, torn hems and the lone figure standing at the center of a spiral of light. Soft 270 gsm cotton with a faded wash and a loose, drop-shoulder fit, made to look like it has already lived a life.',
    fit: { 'length': [68, 70, 72, 74, 76], 'chest': [57.5, 58, 62, 64, 66], 'shoulder': [56, 57, 59, 60, 62], 'sleeve': [21, 21.5, 22, 22.5, 23] },
    note: 'snow-washed raw-hem cotton tee · loose fit · printed front · allow 3–4 weeks for delivery',
    colors: {
      'Black': { img: ['shirt-1', 'shirt-2'], v: [52443223589159, 52443223621927, 52443223654695, 52443223687463, 52443223720231] },
    } },
  { name: 'photontide spiral tee', price: 38, edition: 15, left: 0, sizes: ['S', 'M', 'L', 'XL', '2XL', '3XL'],
    desc: 'An oversized snow-washed tee with photontide across the chest above the lone figure in a spiral of light. On the back, a figure walks into the vortex. Heavy 250 gsm cotton with a faded vintage wash, cut wide with dropped shoulders.',
    fit: { 'length': [70, 72, 74, 76, 78, 79], 'chest': [56, 58, 60, 62, 64, 67], 'shoulder': [53, 55, 57, 59, 61, 63], 'sleeve': [20.8, 21.5, 22.2, 22.9, 23.6, 23.6] },
    note: 'oversized snow-washed 250 gsm cotton · spiral on the back · allow 3–4 weeks for delivery',
    colors: {
      'Black': { img: ['tee-1', 'tee-2'], v: [52443348664615, 52443348697383, 52443348730151, 52443348762919, 52443348795687, 52443348828455] },
    } },
];

// ── prints (Prodigi): giclée on Hahnemühle German Etching, printed to order, open editions.
// One Shopify variant per size. Only sizes Prodigi rates "good" or better are offered.
const PRINTS = [
  { slug: 'entropy', name: 'Entropy', sizes: [
      { w: 9,  h: 12, price: 35, v: 52680386019623 },
      { w: 12, h: 16, price: 60, v: 52680386052391 },
      { w: 15, h: 20, price: 95, v: 52680386085159 } ] },
  { slug: 'the-void-in-the-sky', name: 'The Void In The Sky', sizes: [
      { w: 8,  h: 10, price: 35, v: 52680221032743 },
      { w: 12, h: 15, price: 60, v: 52680221065511 },
      { w: 16, h: 20, price: 95, v: 52680221098279 } ] },
  { slug: 'synesthesia', name: 'Synesthesia', sizes: [
      { w: 8,  h: 12, price: 35,  v: 52680496939303 },
      { w: 12, h: 18, price: 60,  v: 52680496972071 },
      { w: 16, h: 24, price: 95,  v: 52680497004839 },
      { w: 20, h: 30, price: 150, v: 52680642134311 } ] },
  { slug: 'event-horizon', name: 'Event Horizon', sizes: [
      { w: 8,  h: 10, price: 35, v: 52680200585511 },
      { w: 12, h: 15, price: 60, v: 52680200618279 },
      { w: 16, h: 20, price: 95, v: 52680200651047 } ] },
  { slug: 'lightspeed', name: 'Lightspeed', sizes: [
      { w: 8,  h: 10, price: 35, v: 52680205041959 },
      { w: 12, h: 15, price: 60, v: 52680205074727 },
      { w: 16, h: 20, price: 95, v: 52680205107495 } ] },
  { slug: 'the-night-you-left', name: 'The Night You Left', sizes: [
      { w: 8,  h: 10, price: 35, v: 52680284438823 },
      { w: 12, h: 15, price: 60, v: 52680284471591 } ] },
  { slug: 'a-lifetime-away', name: 'A Lifetime Away', sizes: [
      { w: 8,  h: 10, price: 35,  v: 52692129808679 },
      { w: 12, h: 15, price: 60,  v: 52692129841447 },
      { w: 16, h: 20, price: 95,  v: 52692129874215 },
      { w: 24, h: 30, price: 150, v: 52692129906983 } ] },
  { slug: 'astral-projection', name: 'Astral Projection', sizes: [
      { w: 8,  h: 10, price: 35, v: 52692151959847 },
      { w: 12, h: 15, price: 60, v: 52692151992615 },
      { w: 16, h: 20, price: 95, v: 52692152025383 } ] },
  { slug: 'becoming-light', name: 'Becoming, Light', sizes: [
      { w: 8,  h: 10, price: 35, v: 52692155400487 },
      { w: 12, h: 15, price: 60, v: 52692155433255 },
      { w: 16, h: 20, price: 95, v: 52692155466023 } ] },
  { slug: 'dissociation', name: 'Dissociation', sizes: [
      { w: 8,  h: 10, price: 35, v: 53385520054567 },
      { w: 12, h: 15, price: 60, v: 53385520087335 },
      { w: 16, h: 20, price: 95, v: 53385520120103 } ] },
  { slug: 'acceptance', name: 'Acceptance', sizes: [
      { w: 8,  h: 10, price: 35, v: 53385615704359 },
      { w: 12, h: 15, price: 60, v: 53385615737127 },
      { w: 16, h: 20, price: 95, v: 53385615769895 } ] },
  { slug: 'field-of-dreams', name: 'Field of Dreams', sizes: [
      { w: 9,  h: 12, price: 35, v: 53385653748007 },
      { w: 12, h: 16, price: 60, v: 53385653780775 } ] },
  { slug: 'trapped-in-my-mind', name: 'Trapped In My Mind', sizes: [
      { w: 9,  h: 12, price: 35, v: 53766511558951 },
      { w: 12, h: 16, price: 60, v: 53766511591719 },
      { w: 15, h: 20, price: 95, v: 53766511624487 } ] },
  { slug: 'mind-control', name: 'Mind Control', sizes: [
      { w: 9,  h: 12, price: 35, v: 53766517358887 },
      { w: 12, h: 16, price: 60, v: 53766517391655 },
      { w: 15, h: 20, price: 95, v: 53766517424423 } ] },
  { slug: 'time-to-be-who-you-were-meant-to-be', name: 'Time To Be Who You Were Meant To Be', sizes: [
      { w: 8,  h: 10, price: 35, v: 53766522306855 },
      { w: 12, h: 15, price: 60, v: 53766522339623 },
      { w: 16, h: 20, price: 95, v: 53766522372391 } ] },
];
const sizeLabel = s => `${s.w}×${s.h}″`;
const sizeCm = s => `${Math.round(s.w * 2.54)}×${Math.round(s.h * 2.54)} cm`;
