// ================= MENU DATA =================
let MENU = [];
const DEFAULT_MENU = [
  {
    id: "cappuccino", name: "Cappuccino", tag: "Coffee", price: 180,
    desc: "Bold espresso meets velvety steamed milk with a thick, creamy cap of foam — the daily classic.",
    ingredients: ["Espresso shot", "Steamed whole milk", "Microfoam", "Cocoa dust"],
    img: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=800&auto=format&fit=crop",
    isVeg: true, isPopular: true, isSugarFree: true, isHighCaffeine: false,
    calories: 120, caffeine: 85, rating: 4.8, prepTime: 4
  },
  {
    id: "latte", name: "Caffè Latte", tag: "Coffee", price: 200,
    desc: "Soft, smooth, and slightly sweet — twin shots of espresso melted into silky steamed milk.",
    ingredients: ["Double espresso", "Steamed milk", "Light foam"],
    img: "https://images.unsplash.com/photo-1561882468-9110e03e0f78?w=800&auto=format&fit=crop",
    isVeg: true, isPopular: false, isSugarFree: true, isHighCaffeine: false,
    calories: 150, caffeine: 80, rating: 4.7, prepTime: 4
  },
  {
    id: "cold-coffee", name: "Cold Coffee", tag: "Coffee", price: 220,
    desc: "Chilled, blended and crowned with whipped cream — the long afternoon's best friend.",
    ingredients: ["Espresso", "Cold milk", "Cane sugar", "Whipped cream"],
    img: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=800&auto=format&fit=crop",
    isVeg: true, isPopular: true, isSugarFree: false, isHighCaffeine: true,
    calories: 280, caffeine: 130, rating: 4.9, prepTime: 5
  },
  {
    id: "brownie", name: "Walnut Brownie", tag: "Dessert", price: 150,
    desc: "Fudgy chocolate brownie with toasted walnuts, served warm with a dusting of cocoa.",
    ingredients: ["Dark chocolate", "Butter", "Eggs", "Walnuts", "Vanilla"],
    img: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=800&auto=format&fit=crop",
    isVeg: true, isPopular: true, isSugarFree: false, isHighCaffeine: false,
    calories: 340, caffeine: 0, rating: 4.9, prepTime: 3
  },
  {
    id: "sandwich", name: "Grilled Sandwich", tag: "Snack", price: 180,
    desc: "Toasted sourdough stacked with cheddar, tomato, basil and a brush of pesto.",
    ingredients: ["Sourdough", "Cheddar", "Tomato", "Basil pesto"],
    img: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=800&auto=format&fit=crop",
    isVeg: true, isPopular: false, isSugarFree: true, isHighCaffeine: false,
    calories: 260, caffeine: 0, rating: 4.5, prepTime: 6
  },
  {
    id: "pasta", name: "Creamy Alfredo Pasta", tag: "Mains", price: 320,
    desc: "Fettuccine in a slow-simmered parmesan cream sauce, finished with cracked black pepper.",
    ingredients: ["Fettuccine", "Cream", "Parmesan", "Garlic", "Black pepper"],
    img: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=800&auto=format&fit=crop",
    isVeg: true, isPopular: true, isSugarFree: true, isHighCaffeine: false,
    calories: 520, caffeine: 0, rating: 4.8, prepTime: 10
  },
  {
    id: "pizza", name: "Margherita Pizza", tag: "Mains", price: 360,
    desc: "Wood-fired thin crust with San Marzano tomato, fresh mozzarella and torn basil.",
    ingredients: ["Sourdough crust", "Tomato", "Mozzarella", "Basil", "Olive oil"],
    img: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=800&auto=format&fit=crop",
    isVeg: true, isPopular: true, isSugarFree: true, isHighCaffeine: false,
    calories: 490, caffeine: 0, rating: 4.9, prepTime: 12
  },
  {
    id: "fries", name: "Cheesy Fries", tag: "Snack", price: 160,
    desc: "Hand-cut potatoes fried golden, smothered in molten cheddar and chives.",
    ingredients: ["Potatoes", "Cheddar sauce", "Chives", "Sea salt"],
    img: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=800&auto=format&fit=crop",
    isVeg: true, isPopular: false, isSugarFree: true, isHighCaffeine: false,
    calories: 310, caffeine: 0, rating: 4.6, prepTime: 5
  },
  {
    id: "mojito", name: "Virgin Mojito", tag: "Cooler", price: 140,
    desc: "Crushed mint, fresh lime, cane sugar and sparkling soda — bright and zingy.",
    ingredients: ["Mint", "Lime", "Cane sugar", "Soda water", "Crushed ice"],
    img: "https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=800&auto=format&fit=crop",
    isVeg: true, isPopular: false, isSugarFree: false, isHighCaffeine: false,
    calories: 95, caffeine: 0, rating: 4.7, prepTime: 4
  },
  {
    id: "affogato", name: "Aroma Affogato", tag: "Dessert", price: 210,
    desc: "A hot shot of house-roasted espresso poured over a scoop of premium vanilla bean gelato.",
    ingredients: ["Espresso shot", "Vanilla gelato", "Cocoa powder", "Amaretti crumble"],
    img: "https://images.unsplash.com/photo-1541532713592-79a0317b6b77?w=800&auto=format&fit=crop",
    isVeg: true, isPopular: true, isSugarFree: false, isHighCaffeine: true,
    calories: 180, caffeine: 85, rating: 4.9, prepTime: 3
  },
  {
    id: "matcha-latte", name: "Zen Matcha Latte", tag: "Coffee", price: 240,
    desc: "Organic stone-ground Uji matcha whisked smooth with oat milk and a touch of maple syrup.",
    ingredients: ["Uji Matcha", "Oat milk", "Maple syrup", "Hot water"],
    img: "https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=800&auto=format&fit=crop",
    isVeg: true, isPopular: true, isSugarFree: true, isHighCaffeine: false,
    calories: 110, caffeine: 60, rating: 4.8, prepTime: 5
  },
  {
    id: "biscoff-frappe", name: "Lotus Biscoff Frappe", tag: "Cooler", price: 260,
    desc: "Blended double espresso, Lotus Biscoff cookie spread, milk, and ice, topped with whipped cream and crushed cookies.",
    ingredients: ["Double espresso", "Biscoff spread", "Milk", "Whipped cream", "Biscoff cookie"],
    img: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=800&auto=format&fit=crop",
    isVeg: true, isPopular: true, isSugarFree: false, isHighCaffeine: true,
    calories: 420, caffeine: 110, rating: 4.9, prepTime: 6
  },
  {
    id: "mushroom-toast", name: "Truffle Mushroom Sourdough", tag: "Snack", price: 240,
    desc: "Sautéed wild mushrooms in truffle oil, garlic, and fresh thyme, piled high on toasted artisanal sourdough.",
    ingredients: ["Sourdough", "Wild mushrooms", "Truffle oil", "Garlic", "Thyme"],
    img: "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?w=800&auto=format&fit=crop",
    isVeg: true, isPopular: false, isSugarFree: true, isHighCaffeine: false,
    calories: 290, caffeine: 0, rating: 4.7, prepTime: 8
  },
  {
    id: "tiramisu", name: "Tiramisu Classico", tag: "Dessert", price: 220,
    desc: "Layers of light ladyfingers soaked in our house espresso and rum, layered with rich whipped mascarpone.",
    ingredients: ["Ladyfingers", "Espresso", "Mascarpone", "Cocoa powder", "Egg yolks"],
    img: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=800&auto=format&fit=crop",
    isVeg: true, isPopular: true, isSugarFree: false, isHighCaffeine: false,
    calories: 380, caffeine: 25, rating: 4.9, prepTime: 4
  },
  {
    id: "taro-bubble", name: "Taro Bubble Tea", tag: "Cooler", price: 220,
    desc: "Sweet, creamy taro root milk tea served iced with slow-cooked chewy brown sugar tapioca pearls.",
    ingredients: ["Taro extract", "Jasmine green tea", "Milk", "Tapioca pearls", "Brown sugar"],
    img: "https://images.unsplash.com/photo-1541658016709-82535e94bc69?w=800&auto=format&fit=crop",
    isVeg: true, isPopular: false, isSugarFree: false, isHighCaffeine: false,
    calories: 260, caffeine: 30, rating: 4.6, prepTime: 5
  }
];

// Initialize Menu from localStorage
if (localStorage.getItem("aroma_menu")) {
  try {
    MENU = JSON.parse(localStorage.getItem("aroma_menu"));
    // Ensure all items are present, have prepTime property, and matching images
    let needsReset = false;
    if (MENU.length !== DEFAULT_MENU.length) {
      needsReset = true;
    } else {
      for (let i = 0; i < DEFAULT_MENU.length; i++) {
        if (!MENU[i].hasOwnProperty("prepTime") || MENU[i].img !== DEFAULT_MENU[i].img) {
          needsReset = true;
          break;
        }
      }
    }
    if (needsReset) {
      MENU = DEFAULT_MENU;
      localStorage.setItem("aroma_menu", JSON.stringify(MENU));
    }
  } catch (e) {
    MENU = DEFAULT_MENU;
    localStorage.setItem("aroma_menu", JSON.stringify(MENU));
  }
} else {
  MENU = DEFAULT_MENU;
  localStorage.setItem("aroma_menu", JSON.stringify(MENU));
}

const GALLERY = [
  { src: "https://images.unsplash.com/photo-1453614512568-c4024d13c247?w=900&auto=format&fit=crop", cls: "wide" },
  { src: "https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=600&auto=format&fit=crop", cls: "tall" },
  { src: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=600&auto=format&fit=crop", cls: "" },
  { src: "https://images.unsplash.com/photo-1521017432531-fbd92d768814?w=900&auto=format&fit=crop", cls: "" },
  { src: "https://images.unsplash.com/photo-1559925393-8be0ec4767c8?w=900&auto=format&fit=crop", cls: "wide" },
  { src: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=600&auto=format&fit=crop", cls: "" },
  { src: "https://images.unsplash.com/photo-1525629444612-2bd5d2c80e7c?w=600&auto=format&fit=crop", cls: "tall" },
  { src: "https://images.unsplash.com/photo-1493857671505-72967e2e2760?w=900&auto=format&fit=crop", cls: "" },
  { src: "https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?w=600&auto=format&fit=crop", cls: "" }
];

const TABLE_ZONES = {
  bar: "Espresso Bar",
  fireplace: "Cozy Fireplace",
  window: "Window Side",
  garden: "Outdoor Garden"
};

// ================= GLOBAL STATE =================
let currentUser = null;
let cart = [];
let activeCategoryFilter = "all";
let activeDietFilters = {
  veg: false,
  "sugar-free": false,
  "high-caffeine": false
};

let customizerState = {
  base: "espresso",
  size: "grande",
  milk: "whole",
  sweetness: "medium",
  toppings: [],
  name: "Signature Barista Special",
  strength: 2,
  temp: 2,
  price: 150
};

let bookingState = {
  date: "",
  time: "",
  guests: 2,
  occasion: "casual",
  decor: "none",
  notes: "",
  table: null,
  zone: null,
  capacity: 2
};

let couponApplied = null;
let trackerTimer = null;
let activeOrderInterval = null;

// Web Audio ambient mixer state
let audioCtx = null;
let masterGain = null;
let isSoundscapePlaying = false;

// Channel nodes
let channelHum = { osc: null, gainNode: null };
let channelRain = { source: null, filter: null, gainNode: null, interval: null };
let channelFire = { source: null, filter: null, gainNode: null, interval: null };
let channelChatter = { source: null, filter: null, gainNode: null, lfo: null, lfoGain: null };
let channelJazz = { gainNode: null, interval: null, chordIndex: 0 };

// Brew Master Minigame state variables
let gameHighScore = 0;
let gameAttemptsCount = 0;
let gameWeight = 0;
let gameTime = 0;
let isGrinding = false;
let isExtracting = false;
let grindInterval = null;
let extractionInterval = null;

// ================= HELPERS =================
const $ = (q, p = document) => p.querySelector(q);
const $$ = (q, p = document) => Array.from(p.querySelectorAll(q));
const inr = (n) => "₹" + n.toLocaleString("en-IN");

// Save state helpers
function saveCart() {
  localStorage.setItem("aroma_cart", JSON.stringify(cart));
}

function saveUser() {
  if (currentUser) {
    localStorage.setItem("aroma_user", JSON.stringify(currentUser));
  }
}

// Toast Notifications
function toast(msg, type = "success") {
  const t = $("#toast");
  if (!t) return;
  t.textContent = msg;
  t.className = "toast show";
  if (type === "error") t.style.background = "var(--error)";
  else t.style.background = "var(--coffee-2)";
  
  clearTimeout(t._t);
  t._t = setTimeout(() => t.classList.remove("show"), 2200);
}

// Refresh SVG icons using Lucide
function refreshIcons() {
  if (window.lucide) {
    window.lucide.createIcons();
  }
}

// ================= WEB AUDIO AMBIENCE HUM =================
// ================= WEB AUDIO AMBIENCE MIXER =================
function createPinkNoiseBuffer(ctx) {
  const bufferSize = 2 * ctx.sampleRate;
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  let b0, b1, b2, b3, b4, b5, b6;
  b0 = b1 = b2 = b3 = b4 = b5 = b6 = 0.0;
  for (let i = 0; i < bufferSize; i++) {
    const white = Math.random() * 2.0 - 1.0;
    b0 = 0.99886 * b0 + white * 0.0555179;
    b1 = 0.99332 * b1 + white * 0.0750759;
    b2 = 0.96900 * b2 + white * 0.1538520;
    b3 = 0.86650 * b3 + white * 0.3104856;
    b4 = 0.55000 * b4 + white * 0.5329522;
    b5 = -0.7616 * b5 - white * 0.0168980;
    data[i] = b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362;
    data[i] *= 0.11; // estimate
    b6 = white * 0.115926;
  }
  return buffer;
}

function createWhiteNoiseBuffer(ctx) {
  const bufferSize = 2 * ctx.sampleRate;
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    data[i] = Math.random() * 2.0 - 1.0;
  }
  return buffer;
}

function startHum() {
  channelHum.osc = audioCtx.createOscillator();
  channelHum.osc.type = "sine";
  channelHum.osc.frequency.value = 52;
  channelHum.gainNode = audioCtx.createGain();
  
  const vol = (parseInt($("#slider-vol-hum").value) / 100) * 0.15;
  channelHum.gainNode.gain.setValueAtTime(vol, audioCtx.currentTime);
  
  channelHum.osc.connect(channelHum.gainNode);
  channelHum.gainNode.connect(masterGain);
  channelHum.osc.start();
}

function scheduleDroplet(time, intensity) {
  if (!audioCtx || audioCtx.state === 'suspended') return;
  const osc = audioCtx.createOscillator();
  const gainNode = audioCtx.createGain();
  
  osc.type = "sine";
  const startFreq = 1200 + Math.random() * 800;
  osc.frequency.setValueAtTime(startFreq, time);
  osc.frequency.exponentialRampToValueAtTime(800, time + 0.02);
  
  gainNode.gain.setValueAtTime(0, time);
  gainNode.gain.linearRampToValueAtTime(0.02 * intensity * (0.6 + Math.random() * 0.4), time + 0.003);
  gainNode.gain.exponentialRampToValueAtTime(0.0001, time + 0.025);
  
  osc.connect(gainNode);
  gainNode.connect(masterGain);
  osc.start(time);
  osc.stop(time + 0.03);
}

function startRain() {
  const pinkNoise = createPinkNoiseBuffer(audioCtx);
  channelRain.source = audioCtx.createBufferSource();
  channelRain.source.buffer = pinkNoise;
  channelRain.source.loop = true;
  
  channelRain.filter = audioCtx.createBiquadFilter();
  channelRain.filter.type = "bandpass";
  channelRain.filter.frequency.value = 900;
  channelRain.filter.Q.value = 0.7;
  
  channelRain.gainNode = audioCtx.createGain();
  const vol = (parseInt($("#slider-vol-rain").value) / 100) * 0.25;
  channelRain.gainNode.gain.setValueAtTime(vol, audioCtx.currentTime);
  
  channelRain.source.connect(channelRain.filter);
  channelRain.filter.connect(channelRain.gainNode);
  channelRain.gainNode.connect(masterGain);
  channelRain.source.start();
  
  channelRain.interval = setInterval(() => {
    const rVol = parseInt($("#slider-vol-rain").value);
    if (rVol === 0 || !isSoundscapePlaying) return;
    
    const count = Math.floor(Math.random() * 3) + 1;
    for (let i = 0; i < count; i++) {
      const delay = Math.random() * 0.3;
      scheduleDroplet(audioCtx.currentTime + delay, rVol / 100);
    }
  }, 350);
}

function scheduleFireCrack(time, intensity) {
  if (!audioCtx || audioCtx.state === 'suspended') return;
  const whiteNoise = createWhiteNoiseBuffer(audioCtx);
  const source = audioCtx.createBufferSource();
  source.buffer = whiteNoise;
  
  const filter = audioCtx.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.setValueAtTime(2500 + Math.random() * 2000, time);
  filter.Q.setValueAtTime(4.0, time);
  
  const gainNode = audioCtx.createGain();
  gainNode.gain.setValueAtTime(0, time);
  gainNode.gain.linearRampToValueAtTime(0.08 * intensity * (0.5 + Math.random() * 0.5), time + 0.001);
  gainNode.gain.exponentialRampToValueAtTime(0.0001, time + 0.015);
  
  source.connect(filter);
  filter.connect(gainNode);
  gainNode.connect(masterGain);
  
  source.start(time);
  source.stop(time + 0.02);
}

function startFire() {
  const pinkNoise = createPinkNoiseBuffer(audioCtx);
  channelFire.source = audioCtx.createBufferSource();
  channelFire.source.buffer = pinkNoise;
  channelFire.source.loop = true;
  
  channelFire.filter = audioCtx.createBiquadFilter();
  channelFire.filter.type = "lowpass";
  channelFire.filter.frequency.value = 350;
  
  channelFire.gainNode = audioCtx.createGain();
  const vol = (parseInt($("#slider-vol-fire").value) / 100) * 0.20;
  channelFire.gainNode.gain.setValueAtTime(vol, audioCtx.currentTime);
  
  channelFire.source.connect(channelFire.filter);
  channelFire.filter.connect(channelFire.gainNode);
  channelFire.gainNode.connect(masterGain);
  channelFire.source.start();
  
  channelFire.interval = setInterval(() => {
    const fVol = parseInt($("#slider-vol-fire").value);
    if (fVol === 0 || !isSoundscapePlaying) return;
    
    if (Math.random() < 0.4) {
      scheduleFireCrack(audioCtx.currentTime, fVol / 100);
    }
  }, 400);
}

function startChatter() {
  const pinkNoise = createPinkNoiseBuffer(audioCtx);
  channelChatter.source = audioCtx.createBufferSource();
  channelChatter.source.buffer = pinkNoise;
  channelChatter.source.loop = true;
  
  channelChatter.filter = audioCtx.createBiquadFilter();
  channelChatter.filter.type = "bandpass";
  channelChatter.filter.frequency.value = 550;
  channelChatter.filter.Q.value = 1.0;
  
  channelChatter.gainNode = audioCtx.createGain();
  const vol = (parseInt($("#slider-vol-chatter").value) / 100) * 0.18;
  channelChatter.gainNode.gain.setValueAtTime(vol, audioCtx.currentTime);
  
  channelChatter.lfo = audioCtx.createOscillator();
  channelChatter.lfo.type = "sine";
  channelChatter.lfo.frequency.value = 0.08;
  
  channelChatter.lfoGain = audioCtx.createGain();
  channelChatter.lfoGain.gain.value = 0.04;
  
  channelChatter.lfo.connect(channelChatter.lfoGain);
  channelChatter.lfoGain.connect(channelChatter.gainNode.gain);
  
  channelChatter.source.connect(channelChatter.filter);
  channelChatter.filter.connect(channelChatter.gainNode);
  channelChatter.gainNode.connect(masterGain);
  
  channelChatter.source.start();
  channelChatter.lfo.start();
}

const JAZZ_CHORDS = [
  [130.81, 164.81, 196.00, 246.94, 293.66],
  [110.00, 130.81, 164.81, 196.00, 246.94],
  [146.83, 174.61, 220.00, 261.63, 329.63],
  [98.00, 246.94, 293.66, 349.23, 415.30]
];

function playJazzNote(freq, time, intensity) {
  if (!audioCtx || audioCtx.state === 'suspended') return;
  const osc = audioCtx.createOscillator();
  const filter = audioCtx.createBiquadFilter();
  const gainNode = audioCtx.createGain();
  
  osc.type = "triangle";
  osc.frequency.setValueAtTime(freq, time);
  
  filter.type = "lowpass";
  filter.frequency.setValueAtTime(500, time);
  filter.frequency.exponentialRampToValueAtTime(300, time + 4.5);
  
  gainNode.gain.setValueAtTime(0, time);
  gainNode.gain.linearRampToValueAtTime(0.03 * intensity, time + 0.15);
  gainNode.gain.setValueAtTime(0.03 * intensity, time + 1.5);
  gainNode.gain.exponentialRampToValueAtTime(0.0001, time + 5.0);
  
  osc.connect(filter);
  filter.connect(gainNode);
  gainNode.connect(channelJazz.gainNode);
  
  osc.start(time);
  osc.stop(time + 5.5);
}

function startJazz() {
  channelJazz.gainNode = audioCtx.createGain();
  const vol = (parseInt($("#slider-vol-jazz").value) / 100) * 0.35;
  channelJazz.gainNode.gain.setValueAtTime(vol, audioCtx.currentTime);
  channelJazz.gainNode.connect(masterGain);
  
  channelJazz.chordIndex = 0;
  
  const playNextChord = () => {
    const jVol = parseInt($("#slider-vol-jazz").value);
    if (jVol === 0 || !isSoundscapePlaying) return;
    
    const freqs = JAZZ_CHORDS[channelJazz.chordIndex];
    const now = audioCtx.currentTime;
    
    freqs.forEach((freq, idx) => {
      const noteDelay = idx * 0.06;
      playJazzNote(freq, now + noteDelay, jVol / 100);
    });
    
    channelJazz.chordIndex = (channelJazz.chordIndex + 1) % JAZZ_CHORDS.length;
  };
  
  playNextChord();
  channelJazz.interval = setInterval(playNextChord, 6000);
}

function startSoundscape() {
  if (isSoundscapePlaying) return;
  
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  
  masterGain = audioCtx.createGain();
  masterGain.connect(audioCtx.destination);
  
  isSoundscapePlaying = true;
  
  startHum();
  startRain();
  startFire();
  startChatter();
  startJazz();
  
  updateSoundscapeUI();
}

function stopSoundscape() {
  if (!isSoundscapePlaying) return;
  
  if (channelRain.interval) { clearInterval(channelRain.interval); channelRain.interval = null; }
  if (channelFire.interval) { clearInterval(channelFire.interval); channelFire.interval = null; }
  if (channelJazz.interval) { clearInterval(channelJazz.interval); channelJazz.interval = null; }
  
  try { if (channelHum.osc) channelHum.osc.stop(); } catch(e) {}
  try { if (channelRain.source) channelRain.source.stop(); } catch(e) {}
  try { if (channelFire.source) channelFire.source.stop(); } catch(e) {}
  try { if (channelChatter.source) channelChatter.source.stop(); } catch(e) {}
  try { if (channelChatter.lfo) channelChatter.lfo.stop(); } catch(e) {}
  
  channelHum.osc = null;
  channelRain.source = null;
  channelFire.source = null;
  channelChatter.source = null;
  channelChatter.lfo = null;
  
  if (audioCtx) {
    audioCtx.close().then(() => {
      audioCtx = null;
    });
  } else {
    audioCtx = null;
  }
  
  isSoundscapePlaying = false;
  updateSoundscapeUI();
}

function updateSoundscapeUI() {
  const offIcon = $(".sound-icon-off");
  const onIcon = $(".sound-icon-on");
  const masterBtn = $("#soundscape-master-btn");
  
  if (!offIcon || !onIcon || !masterBtn) return;
  
  if (isSoundscapePlaying) {
    offIcon.classList.add("hidden");
    onIcon.classList.remove("hidden");
    masterBtn.textContent = "Mute";
    masterBtn.classList.add("active");
  } else {
    offIcon.classList.remove("hidden");
    onIcon.classList.add("hidden");
    masterBtn.textContent = "Enable";
    masterBtn.classList.remove("active");
  }
}

function handleSliderChange(channelName, value) {
  const scale = {
    hum: 0.15,
    rain: 0.25,
    fire: 0.20,
    chatter: 0.18,
    jazz: 0.35
  };
  const vol = (value / 100) * scale[channelName];
  
  let nodeToUpdate = null;
  if (channelName === 'hum') nodeToUpdate = channelHum.gainNode;
  else if (channelName === 'rain') nodeToUpdate = channelRain.gainNode;
  else if (channelName === 'fire') nodeToUpdate = channelFire.gainNode;
  else if (channelName === 'chatter') nodeToUpdate = channelChatter.gainNode;
  else if (channelName === 'jazz') nodeToUpdate = channelJazz.gainNode;
  
  if (nodeToUpdate && audioCtx) {
    nodeToUpdate.gain.setValueAtTime(vol, audioCtx.currentTime);
  }
  localStorage.setItem(`aroma_vol_${channelName}`, value);
}

function initSoundscapeCustomizer() {
  const trigger = $("#soundscape-btn-trigger");
  const panel = $("#soundscape-dropdown-panel");
  const masterBtn = $("#soundscape-master-btn");
  
  if (trigger && panel) {
    trigger.onclick = (e) => {
      e.stopPropagation();
      panel.classList.toggle("hidden");
    };
    
    document.addEventListener("click", (e) => {
      if (!panel.contains(e.target) && e.target !== trigger && !trigger.contains(e.target)) {
        panel.classList.add("hidden");
      }
    });
  }
  
  if (masterBtn) {
    masterBtn.onclick = () => {
      if (isSoundscapePlaying) {
        stopSoundscape();
        toast("Ambient soundscape muted 🔇");
      } else {
        startSoundscape();
        toast("Ambient soundscape enabled! 🎧");
      }
    };
  }
  
  const channels = ['hum', 'rain', 'fire', 'chatter', 'jazz'];
  channels.forEach(ch => {
    const slider = $(`#slider-vol-${ch}`);
    if (slider) {
      const savedVol = localStorage.getItem(`aroma_vol_${ch}`);
      if (savedVol !== null) {
        slider.value = savedVol;
      }
      slider.oninput = () => {
        handleSliderChange(ch, parseInt(slider.value));
      };
    }
  });
}

// ================= AUTHENTICATION =================
function showAuth() {
  $("#auth-screen").classList.remove("hidden");
  $("#app").classList.add("hidden");
  document.body.style.background = "var(--coffee)";
}

function showApp() {
  $("#auth-screen").classList.add("hidden");
  $("#app").classList.remove("hidden");
  document.body.style.background = "var(--bg)";
  
  // Set default values for booking date (today onwards)
  const today = new Date().toISOString().split("T")[0];
  $("#booking-date").setAttribute("min", today);
  $("#booking-date").value = today;
  bookingState.date = today;
  
  updateUserNavBadge();
  updateAvatarDisplay();
  renderCarouselSpecials();
  navigate("home");
  refreshIcons();
}

function updateUserNavBadge() {
  if (!currentUser) return;
  $("#user-nav-profile").classList.remove("hidden");
  $("#user-nav-avatar").textContent = currentUser.name.charAt(0).toUpperCase();
  $("#user-nav-points").textContent = `${currentUser.loyaltyPoints || 0} pts`;
}

function bindAuth() {
  $$(".auth-tab").forEach(b => b.addEventListener("click", () => switchAuthTab(b.dataset.tab)));
  $$("[data-switch]").forEach(a => a.addEventListener("click", (e) => {
    e.preventDefault();
    switchAuthTab(a.dataset.switch);
  }));

  $("#login-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target));
    
    // Retrieve or create user record
    let storedUser = localStorage.getItem(`aroma_user_${data.email}`);
    if (storedUser) {
      currentUser = JSON.parse(storedUser);
    } else {
      currentUser = {
        name: data.email.split("@")[0].replace(/[._-]/g, " "),
        email: data.email,
        loyaltyPoints: 120, // Starting loyalty points
        orders: [],
        bookings: [],
        favorites: [],
        favoriteBrews: [],
        rewardHistory: []
      };
      localStorage.setItem(`aroma_user_${data.email}`, JSON.stringify(currentUser));
    }
    
    // Ensure arrays exist
    currentUser.favorites = currentUser.favorites || [];
    currentUser.favoriteBrews = currentUser.favoriteBrews || [];
    currentUser.rewardHistory = currentUser.rewardHistory || [];
    currentUser.bookings = currentUser.bookings || [];
    currentUser.orders = currentUser.orders || [];
    
    localStorage.setItem("aroma_active_email", data.email);
    saveUser();
    toast("Welcome back to Cafe Aroma ☕");
    showApp();
  });

  $("#signup-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target));
    
    currentUser = {
      name: data.name,
      email: data.email,
      loyaltyPoints: 200, // Gift sign up loyalty points
      orders: [],
      bookings: [],
      favorites: [],
      favoriteBrews: [],
      rewardHistory: []
    };
    
    localStorage.setItem(`aroma_user_${data.email}`, JSON.stringify(currentUser));
    localStorage.setItem("aroma_active_email", data.email);
    saveUser();
    toast(`Welcome to the family, ${data.name.split(" ")[0]}!`);
    showApp();
  });

  // Simulated Google Sign-in Modal Trigger
  const googleBtn = $("#google-login-btn");
  const googleModal = $("#google-auth-modal");
  if (googleBtn && googleModal) {
    googleBtn.onclick = () => {
      googleModal.classList.remove("hidden");
    };
    
    // Google Modal Close handler
    googleModal.querySelectorAll("[data-close]").forEach(btn => {
      btn.onclick = () => {
        googleModal.classList.add("hidden");
      };
    });
    
    // Google account options click handler
    googleModal.querySelectorAll(".google-account-row").forEach(row => {
      row.onclick = () => {
        const email = row.dataset.email;
        const name = row.dataset.name;
        
        let storedUser = localStorage.getItem(`aroma_user_${email}`);
        if (storedUser) {
          currentUser = JSON.parse(storedUser);
        } else {
          currentUser = {
            name: name,
            email: email,
            loyaltyPoints: 150, // Google authentication starting reward
            orders: [],
            bookings: [],
            favorites: [],
            favoriteBrews: [],
            rewardHistory: []
          };
          localStorage.setItem(`aroma_user_${email}`, JSON.stringify(currentUser));
        }
        
        currentUser.favorites = currentUser.favorites || [];
        currentUser.favoriteBrews = currentUser.favoriteBrews || [];
        currentUser.rewardHistory = currentUser.rewardHistory || [];
        currentUser.bookings = currentUser.bookings || [];
        currentUser.orders = currentUser.orders || [];
        
        localStorage.setItem("aroma_active_email", email);
        saveUser();
        googleModal.classList.add("hidden");
        toast(`Signed in with Google as ${name}! ☕`);
        showApp();
      };
    });
  }
}

function switchAuthTab(tab) {
  $$(".auth-tab").forEach(b => b.classList.toggle("active", b.dataset.tab === tab));
  $$(".auth-form").forEach(f => f.classList.remove("active"));
  $(`#${tab}-form`).classList.add("active");
}

// ================= NAVIGATION =================
function navigate(name) {
  if (name === "cart") {
    openCartDrawer();
    return;
  }
  
  $$(".page").forEach(p => p.classList.toggle("active", p.id === name));
  $$(".navlink").forEach(l => l.classList.toggle("active", l.dataset.link === name));
  window.scrollTo({ top: 0, behavior: "smooth" });
  
  if (name === "menu") renderMenu();
  if (name === "dashboard") renderDashboard();
  if (name === "brew-lab") initBrewLab();
  if (name === "book-table") initTableBooking();
  if (name === "admin-portal") renderAdminPortal();
  
  refreshIcons();
}

function bindNav() {
  $$("[data-link]").forEach(el => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      navigate(el.dataset.link);
    });
  });
  
  $("#logout-btn").addEventListener("click", () => {
    localStorage.removeItem("aroma_active_email");
    currentUser = null;
    toast("See you soon!");
    showAuth();
  });
  
  $("#user-nav-profile").addEventListener("click", () => {
    navigate("dashboard");
  });
}

// ================= THEME SYSTEM =================
function bindTheme() {
  const saved = localStorage.getItem("aroma_theme");
  if (saved === "dark") {
    document.body.classList.add("dark");
  }
  updateThemeIcon();
  
  $("#theme-toggle").addEventListener("click", () => {
    document.body.classList.toggle("dark");
    localStorage.setItem("aroma_theme", document.body.classList.contains("dark") ? "dark" : "light");
    updateThemeIcon();
    applyRoastAccent();
  });
}

function updateThemeIcon() {
  const isDark = document.body.classList.contains("dark");
  if (isDark) {
    $(".theme-icon-dark").classList.add("hidden");
    $(".theme-icon-light").classList.remove("hidden");
  } else {
    $(".theme-icon-dark").classList.remove("hidden");
    $(".theme-icon-light").classList.add("hidden");
  }
}

// ================= ROAST ACCENT CUSTOMIZER =================
const ROAST_PALETTES = {
  espresso: {
    light: {
      "--caramel": "#b87333",
      "--caramel-2": "#d98e4d",
      "--accent": "#d4a373",
      "--shadow-sm": "0 4px 12px rgba(184, 115, 51, 0.05)",
      "--shadow": "0 16px 36px -12px rgba(184, 115, 51, 0.12)",
      "--shadow-lg": "0 30px 60px -15px rgba(184, 115, 51, 0.18)",
      "--border": "rgba(44, 26, 17, 0.08)"
    },
    dark: {
      "--caramel": "#e29578",
      "--caramel-2": "#ecc29a",
      "--accent": "#ddbdf6",
      "--shadow-sm": "0 4px 12px rgba(226, 149, 120, 0.08)",
      "--shadow": "0 16px 36px -12px rgba(226, 149, 120, 0.15)",
      "--shadow-lg": "0 30px 60px -15px rgba(226, 149, 120, 0.22)",
      "--border": "rgba(250, 237, 205, 0.08)"
    }
  },
  caramel: {
    light: {
      "--caramel": "#c17b2b",
      "--caramel-2": "#e09f4b",
      "--accent": "#f2bc79",
      "--shadow-sm": "0 4px 12px rgba(193, 123, 43, 0.05)",
      "--shadow": "0 16px 36px -12px rgba(193, 123, 43, 0.12)",
      "--shadow-lg": "0 30px 60px -15px rgba(193, 123, 43, 0.18)",
      "--border": "rgba(44, 26, 17, 0.08)"
    },
    dark: {
      "--caramel": "#f4a261",
      "--caramel-2": "#f4b27a",
      "--accent": "#f5cb98",
      "--shadow-sm": "0 4px 12px rgba(244, 162, 97, 0.08)",
      "--shadow": "0 16px 36px -12px rgba(244, 162, 97, 0.15)",
      "--shadow-lg": "0 30px 60px -15px rgba(244, 162, 97, 0.22)",
      "--border": "rgba(244, 162, 97, 0.08)"
    }
  },
  matcha: {
    light: {
      "--caramel": "#4f6f52",
      "--caramel-2": "#739072",
      "--accent": "#86a789",
      "--shadow-sm": "0 4px 12px rgba(79, 111, 82, 0.05)",
      "--shadow": "0 16px 36px -12px rgba(79, 111, 82, 0.12)",
      "--shadow-lg": "0 30px 60px -15px rgba(79, 111, 82, 0.18)",
      "--border": "rgba(79, 111, 82, 0.08)"
    },
    dark: {
      "--caramel": "#86a789",
      "--caramel-2": "#a3b18a",
      "--accent": "#cad2c5",
      "--shadow-sm": "0 4px 12px rgba(134, 167, 137, 0.08)",
      "--shadow": "0 16px 36px -12px rgba(134, 167, 137, 0.15)",
      "--shadow-lg": "0 30px 60px -15px rgba(134, 167, 137, 0.22)",
      "--border": "rgba(134, 167, 137, 0.08)"
    }
  },
  taro: {
    light: {
      "--caramel": "#7469b6",
      "--caramel-2": "#ad88c6",
      "--accent": "#e1afd1",
      "--shadow-sm": "0 4px 12px rgba(116, 105, 182, 0.05)",
      "--shadow": "0 16px 36px -12px rgba(116, 105, 182, 0.12)",
      "--shadow-lg": "0 30px 60px -15px rgba(116, 105, 182, 0.18)",
      "--border": "rgba(116, 105, 182, 0.08)"
    },
    dark: {
      "--caramel": "#b19ffb",
      "--caramel-2": "#cbb2fe",
      "--accent": "#e8d7ff",
      "--shadow-sm": "0 4px 12px rgba(177, 159, 251, 0.08)",
      "--shadow": "0 16px 36px -12px rgba(177, 159, 251, 0.15)",
      "--shadow-lg": "0 30px 60px -15px rgba(177, 159, 251, 0.22)",
      "--border": "rgba(177, 159, 251, 0.08)"
    }
  }
};

function applyRoastAccent(accent = null) {
  if (!accent) {
    accent = localStorage.getItem("aroma_roast_accent") || "espresso";
  }
  const isDark = document.body.classList.contains("dark");
  const mode = isDark ? "dark" : "light";
  const palette = ROAST_PALETTES[accent] || ROAST_PALETTES.espresso;
  const variables = palette[mode];
  
  for (const [key, value] of Object.entries(variables)) {
    document.documentElement.style.setProperty(key, value);
  }
  
  $$(".accent-opt-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.accent === accent);
  });
}

function initRoastAccentCustomizer() {
  const trigger = $("#accent-btn-trigger");
  const panel = $("#accent-dropdown-panel");
  
  if (trigger && panel) {
    trigger.onclick = (e) => {
      e.stopPropagation();
      panel.classList.toggle("hidden");
    };
    
    document.addEventListener("click", (e) => {
      if (!panel.contains(e.target) && e.target !== trigger && !trigger.contains(e.target)) {
        panel.classList.add("hidden");
      }
    });
  }
  
  $$(".accent-opt-btn").forEach(btn => {
    btn.onclick = () => {
      const accent = btn.dataset.accent;
      localStorage.setItem("aroma_roast_accent", accent);
      applyRoastAccent(accent);
      toast(`Roast Theme changed: ${accent.charAt(0).toUpperCase() + accent.slice(1)}! ✨`);
    };
  });
  
  applyRoastAccent();
}

// ================= TODAY'S SPECIALS CAROUSEL =================
function renderCarouselSpecials() {
  const track = $("#carousel-track");
  if (!track) return;
  
  const specials = MENU.filter(it => it.isPopular);
  
  track.innerHTML = specials.map(it => `
    <div class="carousel-item" data-id="${it.id}">
      <div class="carousel-item-img" style="background-image: url('${it.img}')"></div>
      <div class="carousel-item-info">
        <h4>${it.name}</h4>
        <p>${it.desc}</p>
        <div class="carousel-item-footer">
          <strong>${inr(it.price)}</strong>
          <button class="btn-primary btn-sm add-special-btn" data-id="${it.id}">Add</button>
        </div>
      </div>
    </div>
  `).join("");
  
  track.querySelectorAll(".add-special-btn").forEach(btn => {
    btn.onclick = (e) => {
      e.stopPropagation();
      const item = MENU.find(m => m.id === btn.dataset.id);
      addToCart(item);
    };
  });
}

function bindCarouselNav() {
  const prevBtn = $("#carousel-prev");
  const nextBtn = $("#carousel-next");
  const track = $("#carousel-track");
  
  if (prevBtn && nextBtn && track) {
    prevBtn.onclick = () => {
      track.scrollBy({ left: -280, behavior: 'smooth' });
    };
    nextBtn.onclick = () => {
      track.scrollBy({ left: 280, behavior: 'smooth' });
    };
  }
}

// ================= MENU COMPONENT =================
function isFavorite(id) {
  return currentUser && currentUser.favorites && currentUser.favorites.includes(id);
}

function toggleFavorite(id) {
  if (!currentUser) {
    toast("Please sign in to favorite items", "error");
    return;
  }
  currentUser.favorites = currentUser.favorites || [];
  const idx = currentUser.favorites.indexOf(id);
  if (idx > -1) {
    currentUser.favorites.splice(idx, 1);
    toast("Removed from favorites");
  } else {
    currentUser.favorites.push(id);
    toast("Added to favorites ❤️");
  }
  saveUser();
  localStorage.setItem(`aroma_user_${currentUser.email}`, JSON.stringify(currentUser));
  renderMenu();
}

function renderMenu() {
  const grid = $("#menu-grid");
  if (!grid) return;
  const searchInput = $("#menu-search");
  const q = searchInput.value.trim().toLowerCase();
  
  const filtered = MENU.filter(it => {
    const matchesSearch = !q || it.name.toLowerCase().includes(q) || it.tag.toLowerCase().includes(q) || it.desc.toLowerCase().includes(q);
    const matchesCategory = activeCategoryFilter === "all" || it.tag.toLowerCase() === activeCategoryFilter.toLowerCase();
    
    // Diet Filters matching
    const matchesVeg = !activeDietFilters.veg || it.isVeg;
    const matchesSugarFree = !activeDietFilters["sugar-free"] || it.isSugarFree;
    const matchesHighCaff = !activeDietFilters["high-caffeine"] || it.isHighCaffeine;
    
    return matchesSearch && matchesCategory && matchesVeg && matchesSugarFree && matchesHighCaff;
  });
  
  if (!filtered.length) {
    grid.innerHTML = `
      <div style="grid-column: 1/-1; text-align: center; padding: 60px 20px; color: var(--muted);">
        <i data-lucide="help-circle" style="width: 48px; height: 48px; margin-bottom: 12px; opacity: 0.5;"></i>
        <p>No delicious items match your filters. Try another query!</p>
      </div>
    `;
    refreshIcons();
    return;
  }
  
  grid.innerHTML = filtered.map(it => {
    const tags = [];
    if (it.isVeg) tags.push(`<span class="tag-veg" title="Vegetarian">🌿 Veg</span>`);
    if (it.isPopular) tags.push(`<span class="tag-popular" title="Popular choice">★ Popular</span>`);
    tags.push(`<span class="tag-prep" title="Prep time"><i data-lucide="clock" style="width:11px; height:11px; display:inline-block; vertical-align:middle; margin-right:3px;"></i>${it.prepTime}m</span>`);
    
    const favClass = isFavorite(it.id) ? "active" : "";
    
    return `
      <article class="item-card" data-id="${it.id}">
        <div class="item-thumb" style="background-image:url('${it.img}')">
          <span class="item-tag">${it.tag}</span>
          <button class="fav-btn ${favClass}" data-id="${it.id}" title="Toggle Favorite">
            <i data-lucide="heart" style="width:16px;height:16px;"></i>
          </button>
        </div>
        <div class="item-body">
          <div style="display:flex; justify-content:space-between; align-items:flex-start;">
            <h3>${it.name}</h3>
            <div style="display:flex; gap: 4px;">${tags.join("")}</div>
          </div>
          <p class="item-desc">${it.desc}</p>
          <div class="item-foot">
            <span class="item-price">${inr(it.price)}</span>
            <div class="item-actions">
              <button class="view" data-action="view" data-id="${it.id}">Details</button>
              <button class="add" data-action="add" data-id="${it.id}"><i data-lucide="plus" style="width:12px; height:12px;"></i> Add</button>
            </div>
          </div>
        </div>
      </article>
    `;
  }).join("");
  
  // Bind actions
  grid.querySelectorAll("button[data-action]").forEach(b => {
    b.addEventListener("click", (e) => {
      e.stopPropagation();
      const item = MENU.find(m => m.id === b.dataset.id);
      if (b.dataset.action === "view") {
        openItemModal(item);
      } else {
        addToCart(item);
      }
    });
  });
  
  grid.querySelectorAll(".fav-btn").forEach(btn => {
    btn.onclick = (e) => {
      e.stopPropagation();
      toggleFavorite(btn.dataset.id);
    };
  });
  
  refreshIcons();
}

function bindMenuSearch() {
  const search = $("#menu-search");
  if (search) {
    search.addEventListener("input", () => renderMenu());
  }
  
  // Category tabs click handlers
  $$(".menu-tab").forEach(tab => {
    tab.addEventListener("click", () => {
      $$(".menu-tab").forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      activeCategoryFilter = tab.dataset.filter;
      renderMenu();
    });
  });
}

function bindDietFilters() {
  const container = $("#diet-filters");
  if (!container) return;
  
  container.querySelectorAll(".diet-tab").forEach(btn => {
    btn.addEventListener("click", () => {
      const diet = btn.dataset.diet;
      activeDietFilters[diet] = !activeDietFilters[diet];
      btn.classList.toggle("active", activeDietFilters[diet]);
      renderMenu();
    });
  });
}

// ================= ITEM DETAIL MODAL =================
function openItemModal(item) {
  const modalImg = $("#modal-image");
  if (modalImg) modalImg.style.backgroundImage = `url('${item.img}')`;
  
  const tag = $("#modal-tag");
  if (tag) tag.textContent = item.tag;
  
  const name = $("#modal-name");
  if (name) name.textContent = item.name;
  
  const desc = $("#modal-desc");
  if (desc) desc.textContent = item.desc;
  
  const price = $("#modal-price");
  if (price) price.textContent = inr(item.price);
  
  const ingredientsList = $("#modal-ingredients");
  if (ingredientsList) {
    ingredientsList.innerHTML = item.ingredients.map(i => `<li>${i}</li>`).join("");
  }
  
  // Custom nutritional elements
  const cal = $("#modal-cal");
  if (cal) cal.textContent = item.calories ? `${item.calories} kcal` : "N/A";
  
  const caff = $("#modal-caff");
  if (caff) caff.textContent = item.caffeine ? `${item.caffeine} mg` : "N/A";
  
  const rating = $("#modal-rating");
  if (rating) rating.textContent = `★ ${item.rating || '4.8'}`;
  
  const prep = $("#modal-prep");
  if (prep) prep.textContent = item.prepTime ? `${item.prepTime} mins` : "N/A";
  
  const modal = $("#item-modal");
  modal.classList.remove("hidden");
  modal.setAttribute("aria-hidden", "false");
  
  $("#modal-add").onclick = () => {
    addToCart(item);
    closeItemModal();
  };
  
  refreshIcons();
}

function closeItemModal() {
  const modal = $("#item-modal");
  modal.classList.add("hidden");
  modal.setAttribute("aria-hidden", "true");
}

function bindItemModal() {
  $$("#item-modal [data-close]").forEach(el => el.addEventListener("click", closeItemModal));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeItemModal();
      closeLightbox();
      closeCheckoutModal();
      closeQuizModal();
    }
  });
}

function closeQuizModal() {
  const modal = $("#quiz-modal");
  if (modal) modal.classList.add("hidden");
}

// ================= BREW LAB (CUSTOMIZER) =================
function initBrewLab() {
  const controls = $(".brew-controls");
  if (!controls) return;
  
  controls.addEventListener("change", updateBrewCustomizer);
  
  const nameInput = $("#custom-brew-name");
  if (nameInput) {
    nameInput.addEventListener("input", updateBrewCustomizer);
  }
  
  $("#add-custom-brew").onclick = addCustomBrewToCart;
  
  // Advanced parameters sliders
  const strengthSlider = $("#param-strength");
  const tempSlider = $("#param-temp");
  
  if (strengthSlider) {
    strengthSlider.addEventListener("input", () => {
      const val = parseInt(strengthSlider.value);
      const labels = {
        1: "Light (Single Shot)",
        2: "Medium (Double Shot)",
        3: "Bold (Triple Shot)",
        4: "Extra Bold (Quad Shot)"
      };
      $("#strength-val").textContent = labels[val];
      $("#label-strength-val").textContent = labels[val];
      $("#strength-bar").style.width = `${val * 25}%`;
      updateBrewCustomizer();
    });
  }
  
  if (tempSlider) {
    tempSlider.addEventListener("input", () => {
      const val = parseInt(tempSlider.value);
      const labels = {
        1: "Warm (65°C)",
        2: "Hot (85°C)",
        3: "Extra Hot (95°C)"
      };
      $("#label-temp-val").textContent = labels[val];
      updateBrewCustomizer();
    });
  }
  
  // AI drink name generator trigger
  const aiNameBtn = $("#btn-ai-name");
  if (aiNameBtn) {
    aiNameBtn.onclick = () => {
      const base = $('input[name="brew-base"]:checked').value;
      const size = $('input[name="brew-size"]:checked').value;
      const milk = $('input[name="brew-milk"]:checked').value;
      const strengthVal = strengthSlider ? parseInt(strengthSlider.value) : 2;
      
      const baseNames = { espresso: "Espresso", matcha: "Matcha", taro: "Taro", cocoa: "Cocoa" };
      const sizeNames = { solo: "Mini", grande: "Classic", supremo: "Grand" };
      const milkNames = { whole: "Velvet", oat: "Oaten", almond: "Nutty", soy: "Silky" };
      const strengthNames = { 1: "Whisper", 2: "Zen", 3: "Storm", 4: "Volcano" };
      const adjs = ["Delight", "Elixir", "Mist", "Brew", "Cream", "Luxe", "Symphony"];
      
      const randomAdj = adjs[Math.floor(Math.random() * adjs.length)];
      const generatedName = `${strengthNames[strengthVal]} ${milkNames[milk]} ${baseNames[base]} ${randomAdj}`;
      
      nameInput.value = generatedName;
      toast(`AI generated name: "${generatedName}"! ✨`);
      updateBrewCustomizer();
    };
  }
  
  // Save favorite brew
  const saveFavBrewBtn = $("#btn-save-favorite-brew");
  if (saveFavBrewBtn) {
    saveFavBrewBtn.onclick = () => {
      if (!currentUser) {
        toast("Please sign in to save favorite brews", "error");
        return;
      }
      
      const customName = nameInput.value.trim() || "Signature Barista Special";
      
      currentUser.favoriteBrews = currentUser.favoriteBrews || [];
      if (currentUser.favoriteBrews.some(b => b.name === customName)) {
        toast("This custom name is already saved!", "error");
        return;
      }
      
      const brewObj = {
        name: customName,
        base: $('input[name="brew-base"]:checked').value,
        size: $('input[name="brew-size"]:checked').value,
        milk: $('input[name="brew-milk"]:checked').value,
        strength: strengthSlider ? parseInt(strengthSlider.value) : 2,
        temp: tempSlider ? parseInt(tempSlider.value) : 2,
        toppings: $$('input[name="brew-toppings"]:checked').map(cb => cb.value),
        price: customizerState.price
      };
      
      currentUser.favoriteBrews.push(brewObj);
      saveUser();
      localStorage.setItem(`aroma_user_${currentUser.email}`, JSON.stringify(currentUser));
      
      toast(`Saved "${customName}" to your favorite brews! ❤️`);
    };
  }
  
  updateBrewCustomizer();
}

function updateBrewCustomizer() {
  const baseEl = $('input[name="brew-base"]:checked');
  const sizeEl = $('input[name="brew-size"]:checked');
  const milkEl = $('input[name="brew-milk"]:checked');
  
  if (!baseEl || !sizeEl || !milkEl) return;
  
  const base = baseEl.value;
  const size = sizeEl.value;
  const milk = milkEl.value;
  const toppings = $$('input[name="brew-toppings"]:checked').map(cb => cb.value);
  const name = $("#custom-brew-name").value.trim() || "Signature Barista Special";
  
  let basePrice = 120; // espresso
  let fluidColor = "#3a1e12"; // dark espresso brown
  
  if (base === "matcha") {
    basePrice = 140;
    fluidColor = "#557a46"; // matcha green
  } else if (base === "taro") {
    basePrice = 150;
    fluidColor = "#8e7cc3"; // lavender taro
  } else if (base === "cocoa") {
    basePrice = 130;
    fluidColor = "#4d3227"; // deep chocolate
  }
  
  let sizePremium = size === "grande" ? 30 : size === "supremo" ? 50 : 0;
  let milkPremium = milk === "oat" ? 30 : milk === "almond" ? 35 : milk === "soy" ? 25 : 0;
  
  let toppingsPremium = toppings.reduce((sum, top) => {
    if (top === "cream") return sum + 20;
    if (top === "caramel" || top === "shavings") return sum + 15;
    if (top === "cinnamon") return sum + 5;
    return sum;
  }, 0);
  
  const totalPrice = basePrice + sizePremium + milkPremium + toppingsPremium;
  $("#customizer-price").textContent = inr(totalPrice);
  customizerState.price = totalPrice;
  
  // Render Badge description
  const baseLabel = baseEl.closest(".option-card").querySelector(".label").textContent;
  const sizeLabel = sizeEl.closest(".option-btn").textContent.split(" ·")[0].trim();
  $("#customizer-badge").textContent = `${baseLabel} (${sizeLabel})`;
  
  // Dynamic Cup scaling representation
  const cup = $("#liquid-cup");
  if (cup) {
    cup.className = `canvas-cup size-${size}`;
  }
  
  // Dynamic Liquid layer heights mapping
  const layerBase = $("#layer-base");
  const layerMilk = $("#layer-milk");
  const layerTopping = $("#layer-topping");
  
  if (layerBase && layerMilk && layerTopping) {
    layerBase.style.backgroundColor = fluidColor;
    
    if (milk === "whole" || milk === "oat" || milk === "almond" || milk === "soy") {
      layerBase.style.height = "55%";
      layerMilk.style.height = "35%";
    } else {
      layerBase.style.height = "90%";
      layerMilk.style.height = "0%";
    }
    
    // Toppings floats overlay
    $("#foam-topping-cream").classList.toggle("hidden", !toppings.includes("cream"));
    $("#foam-topping-caramel").classList.toggle("hidden", !toppings.includes("caramel"));
    $("#foam-topping-shavings").classList.toggle("hidden", !toppings.includes("shavings"));
    $("#foam-topping-cinnamon").classList.toggle("hidden", !toppings.includes("cinnamon"));
    
    if (toppings.includes("cream")) {
      layerTopping.style.height = "20px";
    } else {
      layerTopping.style.height = "0px";
    }
  }
  
  // Custom classes for highlighting active cards/options
  $$('.customizer-options[data-group="base"] .option-card').forEach(card => {
    const radio = card.querySelector('input');
    card.classList.toggle("active", radio.checked);
  });
  $$('.customizer-options[data-group="milk"] .option-card').forEach(card => {
    const radio = card.querySelector('input');
    card.classList.toggle("active", radio.checked);
  });
  $$('.customizer-options[data-group="size"] .option-btn').forEach(btn => {
    const radio = btn.querySelector('input');
    btn.classList.toggle("active", radio.checked);
  });
  $$('.customizer-options[data-group="toppings"] .option-card').forEach(card => {
    const cb = card.querySelector('input');
    card.classList.toggle("active", cb.checked);
  });
}

function addCustomBrewToCart() {
  const finalName = $("#custom-brew-name").value.trim() || "Custom Brew Specialty";
  const finalPrice = customizerState.price;
  
  const baseLab = $('input[name="brew-base"]:checked').closest(".option-card").querySelector(".label").textContent;
  const milkLab = $('input[name="brew-milk"]:checked').closest(".option-card").querySelector(".label").textContent;
  const sizeLab = $('input[name="brew-size"]:checked').closest(".option-btn").textContent.split(" ·")[0].trim();
  
  const strengthSlider = $("#param-strength");
  const tempSlider = $("#param-temp");
  const strengthVal = strengthSlider ? parseInt(strengthSlider.value) : 2;
  const tempVal = tempSlider ? parseInt(tempSlider.value) : 2;
  
  const strengthLabels = { 1: "Light", 2: "Medium", 3: "Bold", 4: "Extra Bold" };
  const tempLabels = { 1: "Warm", 2: "Hot", 3: "Extra Hot" };
  
  let description = `${sizeLab} custom cup: ${strengthLabels[strengthVal]} strength base of ${baseLab}, steamed ${milkLab} (${tempLabels[tempVal]}).`;
  
  const toppings = $$('input[name="brew-toppings"]:checked').map(cb => cb.closest(".option-card").querySelector(".label").textContent);
  if (toppings.length) {
    description += ` Topped with: ${toppings.join(", ")}.`;
  }
  
  const customItem = {
    id: `custom-brew-${Date.now()}`,
    name: finalName,
    price: finalPrice,
    desc: description,
    img: "https://images.unsplash.com/photo-1541167760496-1628856ab772?w=800&auto=format&fit=crop",
    qty: 1,
    isCustomBrew: true
  };
  
  cart.push(customItem);
  saveCart();
  updateCartBadge(true);
  toast(`${finalName} added to cart! ☕`);
  
  // Reset fields
  $("#custom-brew-name").value = "Signature Barista Special";
  $$('input[name="brew-toppings"]').forEach(cb => cb.checked = false);
  updateBrewCustomizer();
  
  openCartDrawer();
}

// ================= COFFEE PERSONALITY QUIZ =================
let quizCurrentStep = 0;
let quizAnswers = [];
const quizQuestions = [
  {
    question: "How do you usually start your mornings?",
    options: [
      { text: "Quiet meditation or reading in soft light.", score: "A" },
      { text: "A brisk run, quick emails, ready to conquer.", score: "B" },
      { text: "Slow breakfast, looking out at the gardens.", score: "C" }
    ]
  },
  {
    question: "Choose your ideal scent profile:",
    options: [
      { text: "Rich woodfire and dark cacao.", score: "A" },
      { text: "Fresh cut grass and green tea leaves.", score: "B" },
      { text: "Warm vanilla, caramel, and sweet honey.", score: "C" }
    ]
  },
  {
    question: "What is your ideal work or study environment?",
    options: [
      { text: "A quiet library corner at midnight.", score: "A" },
      { text: "A bustling, high-energy coffee shop floor.", score: "B" },
      { text: "A sunny outdoor patio with gentle wind.", score: "C" }
    ]
  }
];

function bindQuiz() {
  const startBtn = $("#btn-start-quiz");
  const quizModal = $("#quiz-modal");
  if (!startBtn || !quizModal) return;
  
  startBtn.onclick = () => {
    quizCurrentStep = 0;
    quizAnswers = [];
    quizModal.classList.remove("hidden");
    $("#quiz-question-box").classList.remove("hidden");
    $("#quiz-result-box").classList.add("hidden");
    renderQuizStep();
  };
  
  quizModal.querySelectorAll("[data-close]").forEach(el => {
    el.onclick = () => quizModal.classList.add("hidden");
  });
  
  $("#quiz-order-suggestion-btn").onclick = () => {
    const drinkId = $("#quiz-order-suggestion-btn").dataset.drinkId;
    const drinkItem = MENU.find(m => m.id === drinkId);
    const brownieItem = MENU.find(m => m.id === "brownie");
    
    if (drinkItem) addToCart(drinkItem);
    if (brownieItem) addToCart(brownieItem);
    
    quizModal.classList.add("hidden");
    openCartDrawer();
  };
}

function renderQuizStep() {
  const qBox = $("#quiz-question-box");
  const progress = $("#quiz-progress");
  if (!qBox || !progress) return;
  
  const percent = (quizCurrentStep / quizQuestions.length) * 100;
  progress.style.width = `${percent}%`;
  
  const q = quizQuestions[quizCurrentStep];
  qBox.innerHTML = `
    <h3 class="quiz-question-title" style="margin-bottom:12px; font-weight:700;">Question ${quizCurrentStep + 1} of ${quizQuestions.length}</h3>
    <p class="quiz-question-text" style="font-size:1.1rem; margin-bottom:20px;">${q.question}</p>
    <div class="quiz-options-list" style="display:flex; flex-direction:column; gap:10px;">
      ${q.options.map((opt, idx) => `
        <button class="quiz-option-btn" data-score="${opt.score}" style="text-align:left; padding:14px; border:1px solid var(--border); border-radius:8px; background:var(--card-bg); color:var(--text); cursor:pointer; transition:all 0.2s;">${opt.text}</button>
      `).join("")}
    </div>
  `;
  
  qBox.querySelectorAll(".quiz-option-btn").forEach(btn => {
    btn.onclick = () => {
      quizAnswers.push(btn.dataset.score);
      quizCurrentStep++;
      if (quizCurrentStep < quizQuestions.length) {
        renderQuizStep();
      } else {
        showQuizResult();
      }
    };
  });
}

function showQuizResult() {
  $("#quiz-question-box").classList.add("hidden");
  const resultBox = $("#quiz-result-box");
  if (!resultBox) return;
  resultBox.classList.remove("hidden");
  $("#quiz-progress").style.width = "100%";
  
  const counts = { A: 0, B: 0, C: 0 };
  quizAnswers.forEach(ans => counts[ans]++);
  
  let archetype = "";
  let icon = "☕";
  let desc = "";
  let pairing = "";
  let drinkId = "cappuccino";
  
  if (counts.A >= counts.B && counts.A >= counts.C) {
    archetype = "Midnight Espresso Soul";
    icon = "🖤";
    desc = "You thrive in focused, quiet hours and value rich, uncompromised depth in your brew.";
    pairing = "Cappuccino & Walnut Brownie";
    drinkId = "cappuccino";
  } else if (counts.B >= counts.A && counts.B >= counts.C) {
    archetype = "Mindful Latte Master";
    icon = "🌿";
    desc = "You seek balanced, smooth energy, clean focus, and cozy comfort in every hour.";
    pairing = "Caffè Latte & Grilled Sandwich";
    drinkId = "latte";
  } else {
    archetype = "Sweet Cooler Explorer";
    icon = "🍹";
    desc = "You adore vibrant colors, refreshing flavors, and sweet notes that bring summer alive.";
    pairing = "Virgin Mojito & Cheesy Fries";
    drinkId = "mojito";
  }
  
  $("#quiz-result-icon").textContent = icon;
  $("#quiz-result-title").textContent = archetype;
  $("#quiz-result-desc").textContent = desc;
  $("#quiz-result-drink").textContent = pairing;
  
  const orderBtn = $("#quiz-order-suggestion-btn");
  orderBtn.textContent = `Order ${pairing} Pair`;
  orderBtn.dataset.drinkId = drinkId;
}

// ================= RESERVATION & SEATING PLAN =================
function initTableBooking() {
  const dateInput = $("#booking-date");
  const timeSelect = $("#booking-time");
  
  if (!dateInput || !timeSelect) return;
  
  dateInput.addEventListener("change", refreshSeatingMap);
  timeSelect.addEventListener("change", refreshSeatingMap);
  
  $("#reservation-form").onsubmit = confirmReservation;
  
  refreshSeatingMap();
}

function getSimulatedBookedTables(date, slot) {
  if (!date || !slot) return [];
  const booked = [];
  const tables = ["B1", "B2", "B3", "B4", "F1", "F2", "W1", "W2", "W3", "G1", "G2", "G3"];
  
  // Stable hashing seed
  const seedString = date + slot;
  let hash = 0;
  for (let i = 0; i < seedString.length; i++) {
    hash = seedString.charCodeAt(i) + ((hash << 5) - hash);
  }
  
  const count = 3 + Math.abs(hash % 4); 
  for (let j = 0; j < count; j++) {
    const tableIndex = Math.abs((hash + j * 17) % tables.length);
    const chosenTable = tables[tableIndex];
    if (!booked.includes(chosenTable)) {
      booked.push(chosenTable);
    }
  }
  return booked;
}

function refreshSeatingMap() {
  const date = $("#booking-date").value;
  const slot = $("#booking-time").value;
  
  bookingState.table = null;
  bookingState.zone = null;
  bookingState.capacity = 2;
  
  $("#selected-table-name").textContent = "None";
  $("#selected-table-zone-badge").classList.add("hidden");
  $("#booking-summary-text").textContent = "Select a table from the seating map and fill out details.";
  $("#booking-summary").classList.add("hidden");
  
  const pane = $("#table-preview-pane");
  if (pane) pane.classList.add("hidden");
  
  const bookedTables = getSimulatedBookedTables(date, slot);
  
  const totalTablesCount = 12;
  const occupancy = Math.round((bookedTables.length / totalTablesCount) * 100);
  
  const liveLabel = $("#live-occupancy-label");
  const liveFill = $("#occupancy-indicator-fill");
  if (liveLabel) {
    const status = occupancy > 70 ? "Busy" : occupancy > 45 ? "Moderate" : "Quiet";
    liveLabel.textContent = `${occupancy}% [${status}]`;
  }
  if (liveFill) {
    liveFill.style.width = `${occupancy}%`;
    if (occupancy > 70) {
      liveFill.style.backgroundColor = "var(--error)";
    } else if (occupancy > 45) {
      liveFill.style.backgroundColor = "var(--caramel)";
    } else {
      liveFill.style.backgroundColor = "var(--success)";
    }
  }
  
  $$(".table-node").forEach(node => {
    const tableId = node.dataset.table;
    node.classList.remove("booked", "selected");
    
    if (bookedTables.includes(tableId)) {
      node.classList.add("booked");
      node.setAttribute("disabled", "true");
      node.onclick = null;
    } else {
      node.removeAttribute("disabled");
      node.onclick = (e) => {
        e.preventDefault();
        selectSeatingTable(node);
      };
    }
  });
}

function selectSeatingTable(node) {
  const tableId = node.dataset.table;
  const zoneKey = node.closest(".floorplan-zone").dataset.zone;
  const zoneName = TABLE_ZONES[zoneKey];
  
  const capacities = {
    B: 1,
    F: { F1: 2, F2: 4 },
    W: { W1: 2, W2: 2, W3: 4 },
    G: { G1: 4, G2: 6, G3: 2 }
  };
  
  let capacity = 2;
  const prefix = tableId.charAt(0);
  if (prefix === 'B') capacity = 1;
  else if (prefix === 'F') capacity = capacities.F[tableId] || 2;
  else if (prefix === 'W') capacity = capacities.W[tableId] || 2;
  else if (prefix === 'G') capacity = capacities.G[tableId] || 2;
  
  $$(".table-node").forEach(n => n.classList.remove("selected"));
  node.classList.add("selected");
  
  bookingState.table = tableId;
  bookingState.zone = zoneName;
  bookingState.capacity = capacity;
  
  $("#selected-table-name").textContent = `${tableId} (${capacity} Seat${capacity > 1 ? 's' : ''})`;
  const badge = $("#selected-table-zone-badge");
  badge.textContent = zoneName;
  badge.classList.remove("hidden");
  
  updateBookingSummary();
}

function updateBookingSummary() {
  const date = $("#booking-date").value;
  const slot = $("#booking-time").value;
  const guests = $("#booking-guests").value;
  const occasion = $("#booking-occasion").value;
  const decor = $("#booking-decor").value;
  const table = bookingState.table;
  const zone = bookingState.zone;
  
  if (!table || !date || !slot) {
    $("#booking-summary").classList.add("hidden");
    return;
  }
  
  const occasionLabel = occasion.charAt(0).toUpperCase() + occasion.slice(1);
  const decorLabels = {
    none: "Standard Setup (Free)",
    anniversary: "Anniversary Setup (+₹300)",
    birthday: "Birthday Kit (+₹250)",
    business: "Co-working Bundle (+₹100)"
  };
  
  $("#booking-summary-text").innerHTML = `
    <strong>Spot:</strong> Table ${table} (${zone})<br>
    <strong>Schedule:</strong> ${date} during ${slot}<br>
    <strong>Guests:</strong> ${guests} guests (${occasionLabel})<br>
    <strong>Theme Decor:</strong> ${decorLabels[decor]}
  `;
  $("#booking-summary").classList.remove("hidden");
  
  if (table) {
    renderTablePreviewSVG(table, decor);
  }
}

function renderTablePreviewSVG(tableId, decorType) {
  const svg = $("#table-preview-svg");
  const pane = $("#table-preview-pane");
  if (!svg || !pane) return;
  
  pane.classList.remove("hidden");
  
  const prefix = tableId.charAt(0);
  let svgContent = "";
  
  const accentColor = "var(--caramel)";
  const darkColor = "var(--coffee)";
  const leafColor = "#557a46";
  
  if (prefix === "B") {
    svgContent += `
      <rect x="10" y="10" width="80" height="15" rx="4" fill="${darkColor}" opacity="0.85"/>
      <rect x="10" y="25" width="80" height="4" fill="${accentColor}"/>
      <circle cx="50" cy="65" r="18" fill="var(--bg-2)" stroke="${darkColor}" stroke-width="2.5"/>
      <circle cx="50" cy="65" r="12" fill="${accentColor}" opacity="0.7"/>
      <line x1="50" y1="83" x2="50" y2="95" stroke="${darkColor}" stroke-width="2" />
      <line x1="38" y1="88" x2="62" y2="88" stroke="${darkColor}" stroke-width="1.5" />
    `;
  } else if (prefix === "F") {
    const chairsCount = tableId === "F1" ? 2 : 4;
    svgContent += `
      <rect x="30" y="5" width="40" height="12" rx="2" fill="${darkColor}"/>
      <rect x="35" y="10" width="30" height="7" fill="#e76f51" opacity="0.9"/>
      <path d="M 42 17 L 46 12 L 50 17 L 54 12 L 58 17 Z" fill="#f4a261"/>
      <circle cx="50" cy="60" r="16" fill="${darkColor}" opacity="0.9"/>
      <circle cx="50" cy="60" r="14" fill="var(--bg-2)"/>
    `;
    
    if (chairsCount === 2) {
      svgContent += `
        <rect x="12" y="50" width="18" height="20" rx="6" fill="${accentColor}" opacity="0.8" stroke="${darkColor}" stroke-width="2"/>
        <rect x="70" y="50" width="18" height="20" rx="6" fill="${accentColor}" opacity="0.8" stroke="${darkColor}" stroke-width="2"/>
      `;
    } else {
      svgContent += `
        <rect x="12" y="50" width="16" height="18" rx="5" fill="${accentColor}" opacity="0.8" stroke="${darkColor}" stroke-width="1.5"/>
        <rect x="72" y="50" width="16" height="18" rx="5" fill="${accentColor}" opacity="0.8" stroke="${darkColor}" stroke-width="1.5"/>
        <rect x="42" y="80" width="16" height="15" rx="5" fill="${accentColor}" opacity="0.8" stroke="${darkColor}" stroke-width="1.5"/>
      `;
    }
  } else if (prefix === "W") {
    const isW3 = tableId === "W3";
    svgContent += `
      <rect x="2" y="10" width="6" height="80" rx="2" fill="#8ecae6" opacity="0.7"/>
      <line x1="5" y1="10" x2="5" y2="90" stroke="#0077b6" stroke-width="1.5" stroke-dasharray="10 5" />
      <rect x="35" y="35" width="30" height="30" rx="4" fill="${darkColor}"/>
      <rect x="38" y="38" width="24" height="24" rx="2" fill="var(--bg-2)"/>
    `;
    
    if (!isW3) {
      svgContent += `
        <circle cx="50" cy="22" r="8" fill="${accentColor}" stroke="${darkColor}" stroke-width="1.5"/>
        <circle cx="50" cy="78" r="8" fill="${accentColor}" stroke="${darkColor}" stroke-width="1.5"/>
      `;
    } else {
      svgContent += `
        <circle cx="50" cy="22" r="8" fill="${accentColor}" stroke="${darkColor}" stroke-width="1.5"/>
        <circle cx="50" cy="78" r="8" fill="${accentColor}" stroke="${darkColor}" stroke-width="1.5"/>
        <circle cx="24" cy="50" r="8" fill="${accentColor}" stroke="${darkColor}" stroke-width="1.5"/>
        <circle cx="76" cy="50" r="8" fill="${accentColor}" stroke="${darkColor}" stroke-width="1.5"/>
      `;
    }
  } else if (prefix === "G") {
    const seats = tableId === "G1" ? 4 : tableId === "G2" ? 6 : 2;
    svgContent += `
      <path d="M 5 5 C 15 10, 10 20, 5 30 Z" fill="${leafColor}" opacity="0.4" />
      <path d="M 95 5 C 85 10, 90 20, 95 30 Z" fill="${leafColor}" opacity="0.4" />
      <path d="M 5 95 C 15 90, 10 80, 5 70 Z" fill="${leafColor}" opacity="0.4" />
      <path d="M 95 95 C 85 90, 90 80, 95 70 Z" fill="${leafColor}" opacity="0.4" />
    `;
    
    if (seats === 2) {
      svgContent += `
        <circle cx="50" cy="50" r="18" fill="#a0522d" stroke="${darkColor}" stroke-width="2"/>
        <circle cx="50" cy="50" r="15" fill="#cd853f"/>
        <circle cx="50" cy="24" r="7" fill="${accentColor}" stroke="${darkColor}" stroke-width="1.5"/>
        <circle cx="50" cy="76" r="7" fill="${accentColor}" stroke="${darkColor}" stroke-width="1.5"/>
      `;
    } else if (seats === 4) {
      svgContent += `
        <circle cx="50" cy="50" r="22" fill="#a0522d" stroke="${darkColor}" stroke-width="2"/>
        <circle cx="50" cy="50" r="19" fill="#cd853f"/>
        <circle cx="50" cy="20" r="7" fill="${accentColor}" stroke="${darkColor}" stroke-width="1.5"/>
        <circle cx="50" cy="80" r="7" fill="${accentColor}" stroke="${darkColor}" stroke-width="1.5"/>
        <circle cx="20" cy="50" r="7" fill="${accentColor}" stroke="${darkColor}" stroke-width="1.5"/>
        <circle cx="80" cy="50" r="7" fill="${accentColor}" stroke="${darkColor}" stroke-width="1.5"/>
      `;
    } else {
      svgContent += `
        <ellipse cx="50" cy="50" rx="28" ry="20" fill="#a0522d" stroke="${darkColor}" stroke-width="2"/>
        <ellipse cx="50" cy="50" rx="25" ry="17" fill="#cd853f"/>
        <circle cx="30" cy="22" r="6" fill="${accentColor}" stroke="${darkColor}" stroke-width="1"/>
        <circle cx="50" cy="22" r="6" fill="${accentColor}" stroke="${darkColor}" stroke-width="1"/>
        <circle cx="70" cy="22" r="6" fill="${accentColor}" stroke="${darkColor}" stroke-width="1"/>
        <circle cx="30" cy="78" r="6" fill="${accentColor}" stroke="${darkColor}" stroke-width="1"/>
        <circle cx="50" cy="78" r="6" fill="${accentColor}" stroke="${darkColor}" stroke-width="1"/>
        <circle cx="70" cy="78" r="6" fill="${accentColor}" stroke="${darkColor}" stroke-width="1"/>
      `;
    }
  }

  const centerX = 50;
  const centerY = prefix === "B" ? 25 : (prefix === "F" ? 60 : 50);
  
  if (decorType === "anniversary") {
    svgContent += `
      <circle cx="${centerX}" cy="${centerY}" r="5" fill="#d90429" stroke="#9b2226" stroke-width="0.5"/>
      <circle cx="${centerX - 3}" cy="${centerY + 2}" r="4" fill="#ef233c" stroke="#9b2226" stroke-width="0.5"/>
      <circle cx="${centerX + 3}" cy="${centerY + 1}" r="4" fill="#ff4d6d" stroke="#9b2226" stroke-width="0.5"/>
      <path d="M ${centerX - 5} ${centerY + 5} Q ${centerX - 10} ${centerY + 8} ${centerX - 7} ${centerY + 12}" stroke="${leafColor}" fill="none" stroke-width="1.5"/>
      <path d="M ${centerX + 5} ${centerY + 5} Q ${centerX + 10} ${centerY + 8} ${centerX + 7} ${centerY + 12}" stroke="${leafColor}" fill="none" stroke-width="1.5"/>
      <rect x="${centerX - 12}" y="${centerY - 10}" width="4" height="12" fill="#fff" stroke="#ffb703" stroke-width="0.5" />
      <polygon points="${centerX - 10},${centerY - 14} ${centerX - 12},${centerY - 10} ${centerX - 8},${centerY - 10}" fill="#ffbe0b" />
      <rect x="${centerX + 8}" y="${centerY - 10}" width="4" height="12" fill="#fff" stroke="#ffb703" stroke-width="0.5" />
      <polygon points="${centerX + 10},${centerY - 14} ${centerX + 8},${centerY - 10} ${centerX + 12},${centerY - 10}" fill="#ffbe0b" />
    `;
  } else if (decorType === "birthday") {
    svgContent += `
      <rect x="${centerX - 8}" y="${centerY - 3}" width="16" height="8" rx="1" fill="#ffe5ec" stroke="#fb6f92" stroke-width="1" />
      <rect x="${centerX - 6}" y="${centerY - 8}" width="12" height="5" rx="1" fill="#ffb3c1" stroke="#fb6f92" stroke-width="1" />
      <circle cx="${centerX - 4}" cy="${centerY - 1}" r="1.2" fill="#ff758f"/>
      <circle cx="${centerX}" cy="${centerY - 1}" r="1.2" fill="#ff758f"/>
      <circle cx="${centerX + 4}" cy="${centerY - 1}" r="1.2" fill="#ff758f"/>
      <line x1="${centerX}" y1="${centerY - 8}" x2="${centerX}" y2="${centerY - 12}" stroke="#7209b7" stroke-width="1.5"/>
      <circle cx="${centerX}" cy="${centerY - 14}" r="1.5" fill="#ffbe0b"/>
      
      <polygon points="5,5 15,5 10,12" fill="#ff595e" />
      <polygon points="15,5 25,5 20,12" fill="#ffca3a" />
      <polygon points="25,5 35,5 30,12" fill="#8ac926" />
      <polygon points="65,5 75,5 70,12" fill="#1982c4" />
      <polygon points="75,5 85,5 80,12" fill="#6a4c93" />
      <polygon points="85,5 95,5 90,12" fill="#ff595e" />
      <path d="M 5 5 Q 50 15 95 5" fill="none" stroke="#ddd" stroke-width="0.8" />
    `;
  } else if (decorType === "business") {
    svgContent += `
      <rect x="${centerX - 10}" y="${centerY - 8}" width="20" height="12" rx="1.5" fill="#a3a3a3" stroke="#525252" stroke-width="1"/>
      <polygon points="${centerX - 8},${centerY - 3} ${centerX + 8},${centerY - 3} ${centerX + 5},${centerY + 2} ${centerX - 5},${centerY + 2}" fill="#d4d4d4"/>
      <rect x="${centerX - 8}" y="${centerY - 7}" width="16" height="8" rx="0.5" fill="#e0f2fe"/>
      <rect x="${centerX - 15}" y="${centerY + 2}" width="8" height="10" rx="1" fill="#264653" stroke="${darkColor}" stroke-width="0.5" transform="rotate(-15 ${centerX - 15} ${centerY + 2})" />
      <circle cx="${centerX + 12}" cy="${centerY + 2}" r="3.5" fill="${darkColor}" />
      <path d="M ${centerX + 15.5} ${centerY} Q ${centerX + 18} ${centerY + 2} ${centerX + 15.5} ${centerY + 4}" stroke="${darkColor}" stroke-width="1" fill="none"/>
      <path d="M ${centerX + 11} ${centerY - 3} Q ${centerX + 12} ${centerY - 6} ${centerX + 13} ${centerY - 3}" stroke="#bbb" stroke-width="0.5" fill="none"/>
    `;
  } else {
    svgContent += `
      <ellipse cx="${centerX}" cy="${centerY + 3}" rx="3" ry="5" fill="#e2eafc" stroke="#b6ccfe" stroke-width="1"/>
      <ellipse cx="${centerX}" cy="${centerY + 4}" rx="2.5" ry="3" fill="#d7e3fc"/>
      <path d="M ${centerX} ${centerY - 2} Q ${centerX - 4} ${centerY - 8} ${centerX - 2} ${centerY - 12}" stroke="${leafColor}" stroke-width="1" fill="none"/>
      <circle cx="${centerX - 2}" cy="${centerY - 12}" r="2" fill="${accentColor}"/>
      <circle cx="${centerX - 4}" cy="${centerY - 13}" r="1.5" fill="#fff"/>
      <circle cx="${centerX}" cy="${centerY - 13}" r="1.5" fill="#fff"/>
      <circle cx="${centerX - 3}" cy="${centerY - 10}" r="1.5" fill="#fff"/>
      <circle cx="${centerX - 1}" cy="${centerY - 11}" r="1.5" fill="#fff"/>
    `;
  }
  
  svg.innerHTML = svgContent;
  refreshIcons();
}

const bookingGuests = $("#booking-guests");
const bookingOccasion = $("#booking-occasion");
const bookingDecor = $("#booking-decor");

if (bookingGuests) bookingGuests.addEventListener("input", updateBookingSummary);
if (bookingOccasion) bookingOccasion.addEventListener("change", updateBookingSummary);
if (bookingDecor) bookingDecor.addEventListener("change", updateBookingSummary);

function confirmReservation(e) {
  e.preventDefault();
  
  if (!currentUser) {
    toast("You must be logged in to reserve a table", "error");
    navigate("dashboard");
    return;
  }
  
  if (!bookingState.table) {
    toast("Please select an available table from the floor map", "error");
    return;
  }
  
  const date = $("#booking-date").value;
  const slot = $("#booking-time").value;
  const guests = parseInt($("#booking-guests").value);
  const occasion = $("#booking-occasion").value;
  const decor = $("#booking-decor").value;
  const notes = $("#booking-notes").value;
  const table = bookingState.table;
  const zone = bookingState.zone;
  
  const bookingObj = {
    id: `bk-${Date.now()}`,
    table,
    zone,
    date,
    slot,
    guests,
    occasion,
    decor,
    notes
  };
  
  currentUser.bookings = currentUser.bookings || [];
  currentUser.bookings.push(bookingObj);
  
  saveUser();
  localStorage.setItem(`aroma_user_${currentUser.email}`, JSON.stringify(currentUser));
  
  toast(`Table ${table} reserved successfully! 🏷️`);
  
  bookingState.table = null;
  bookingState.zone = null;
  $("#reservation-form").reset();
  refreshSeatingMap();
  
  navigate("dashboard");
}

// ================= USER PROFILE & DASHBOARD =================
function renderDashboard() {
  if (!currentUser) return;
  
  $("#dash-username").textContent = currentUser.name;
  $("#dash-email").textContent = currentUser.email;
  
  // Check active order widget state
  const activeOrder = JSON.parse(localStorage.getItem("active_brew_order"));
  const activeCard = $("#dash-active-order");
  if (activeCard) {
    if (activeOrder) {
      activeCard.classList.remove("hidden");
      $("#dash-active-order-items").textContent = activeOrder.cartItems.map(c => `${c.name} x${c.qty}`).join(", ");
      // Immediately trigger a UI update for the active widgets
      tickActiveOrderTracker();
    } else {
      activeCard.classList.add("hidden");
    }
  }
  
  const pts = currentUser.loyaltyPoints || 0;
  $("#loyalty-points").textContent = pts;
  
  const progressPercent = Math.min(100, Math.round((pts % 200) / 200 * 100));
  $("#progress-percent").textContent = `${progressPercent}%`;
  
  let tier = "Bronze Member";
  let tierIcon = "☕";
  let benefits = ["Earn 10 points for every ₹100 spent", "Access custom brewing in the Brew Lab"];
  
  if (pts >= 500) {
    tier = "Gold Club Member";
    tierIcon = "🌟";
    benefits = [
      "Earn 12 points for every ₹100 spent (20% bonus)",
      "Free priority table reservation slots",
      "Complimentary dessert on birthdays",
      "Access to secret master barista customized menu"
    ];
  } else if (pts >= 200) {
    tier = "Silver Lounge Member";
    tierIcon = "🥈";
    benefits = [
      "Earn 11 points for every ₹100 spent (10% bonus)",
      "Complimentary cookie on your coffee customizer order",
      "Priority checkouts at counter"
    ];
  }
  
  $("#loyalty-tier").textContent = tier;
  $("#tier-badge-icon").textContent = tierIcon;
  
  const benefitsList = $("#tier-benefits-list");
  if (benefitsList) {
    benefitsList.innerHTML = benefits.map(b => `<li><i data-lucide="check" style="width:12px;height:12px;display:inline-block;margin-right:6px;color:var(--success)"></i> ${b}</li>`).join("");
  }
  
  const ordersList = currentUser.orders || [];
  const bookingsList = currentUser.bookings || [];
  
  $("#stat-orders").textContent = ordersList.length;
  $("#stat-spend").textContent = inr(ordersList.reduce((sum, o) => sum + o.total, 0));
  $("#stat-bookings").textContent = bookingsList.length;
  
  // Render Bookings List
  const bookingsContainer = $("#dash-bookings-list");
  if (bookingsContainer) {
    if (!bookingsList.length) {
      bookingsContainer.innerHTML = `
        <div class="empty-msg">
          <i data-lucide="calendar"></i>
          <p>No active reservations. Find a warm corner and reserve it!</p>
        </div>
      `;
    } else {
      bookingsContainer.innerHTML = bookingsList.map(bk => `
        <div class="dash-booking-row">
          <div class="dash-booking-info">
            <h4>Table ${bk.table} · ${bk.zone}</h4>
            <p>${bk.date} · Slot: ${bk.slot}</p>
            <p style="font-size:0.75rem; color:var(--muted);">${bk.guests} Guests · Decor: ${bk.decor.toUpperCase()}</p>
          </div>
          <button class="btn-cancel-booking" data-id="${bk.id}">Cancel</button>
        </div>
      `).join("");
      
      bookingsContainer.querySelectorAll(".btn-cancel-booking").forEach(b => {
        b.onclick = () => {
          cancelReservation(b.dataset.id);
        };
      });
    }
  }
  
  // Render Order History List
  const ordersContainer = $("#dash-orders-list");
  if (ordersContainer) {
    if (!ordersList.length) {
      ordersContainer.innerHTML = `
        <div class="empty-msg">
          <i data-lucide="clock"></i>
          <p>No order history found. Visit the menu to place your first order!</p>
        </div>
      `;
    } else {
      ordersContainer.innerHTML = ordersList.map(o => `
        <div class="dash-order-row">
          <div class="dash-order-header">
            <span class="dash-order-id">Order #${o.id.slice(-6)}</span>
            <span class="dash-order-status delivered">${o.status}</span>
          </div>
          <div class="dash-order-body">
            <span class="dash-order-items">${o.summary}</span>
            <span class="dash-order-total">${inr(o.total)}</span>
          </div>
        </div>
      `).join("");
    }
  }
  
  renderLoyaltyProgress();
  renderSpendingChart();
  renderRewardHistory();
  updateAvatarDisplay();
  refreshIcons();
}

function cancelReservation(bookingId) {
  if (!currentUser) return;
  
  currentUser.bookings = currentUser.bookings.filter(bk => bk.id !== bookingId);
  saveUser();
  localStorage.setItem(`aroma_user_${currentUser.email}`, JSON.stringify(currentUser));
  
  toast("Reservation cancelled successfully");
  renderDashboard();
}

function renderLoyaltyProgress() {
  if (!currentUser) return;
  const pts = currentUser.loyaltyPoints || 0;
  const ring = $("#loyalty-progress-ring");
  if (ring) {
    const progressPercent = Math.min(100, Math.round((pts % 200) / 200 * 100));
    // Circumference of radius 50 is 314.16
    const offset = 314.16 - (progressPercent / 100) * 314.16;
    ring.style.strokeDashoffset = offset;
  }
}

function renderSpendingChart() {
  const box = $("#spending-chart-box");
  if (!box) return;
  
  const history = currentUser.orders || [];
  const months = ["Jan", "Feb", "Mar", "Apr", "May"];
  const values = [320, 480, 290, 640, 150]; // default simulated data
  
  // Aggregate current month spendings
  const currentMonthSpend = history.reduce((sum, o) => sum + o.total, 0);
  values[4] += currentMonthSpend;
  
  const maxVal = Math.max(...values, 800);
  
  const width = 360;
  const height = 140;
  const padding = 20;
  
  const points = values.map((val, idx) => {
    const x = padding + (idx * (width - padding * 2) / (values.length - 1));
    const y = height - padding - (val / maxVal * (height - padding * 2));
    return { x, y, val };
  });
  
  const dPath = points.map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(" ");
  const areaPath = `${dPath} L ${points[points.length - 1].x} ${height - padding} L ${points[0].x} ${height - padding} Z`;
  
  box.innerHTML = `
    <svg viewBox="0 0 ${width} ${height}" style="width:100%; height:100%; display:block;">
      <defs>
        <linearGradient id="chart-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="var(--caramel)" stop-opacity="0.3"/>
          <stop offset="100%" stop-color="var(--caramel)" stop-opacity="0"/>
        </linearGradient>
      </defs>
      <line x1="${padding}" y1="${height - padding}" x2="${width - padding}" y2="${height - padding}" stroke="var(--border)" stroke-width="1" />
      <line x1="${padding}" y1="${padding}" x2="${width - padding}" y2="${padding}" stroke="var(--border)" stroke-dasharray="3 3" stroke-width="1" />
      
      <path d="${areaPath}" fill="url(#chart-grad)" />
      <path d="${dPath}" fill="none" stroke="var(--caramel)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
      
      ${points.map((p, idx) => `
        <circle cx="${p.x}" cy="${p.y}" r="3.5" fill="var(--coffee-2)" stroke="var(--card-bg)" stroke-width="1.5" />
        <text x="${p.x}" y="${p.y - 7}" font-size="8" fill="var(--text)" text-anchor="middle" font-weight="600">₹${p.val}</text>
        <text x="${p.x}" y="${height - 4}" font-size="8" fill="var(--muted)" text-anchor="middle">${months[idx]}</text>
      `).join("")}
    </svg>
  `;
}

function renderRewardHistory() {
  const container = $("#reward-history-box");
  if (!container) return;
  
  currentUser.rewardHistory = currentUser.rewardHistory || [];
  if (!currentUser.rewardHistory.length) {
    container.innerHTML = `<p class="empty-msg" style="padding:10px 0;">No reward coupons redeemed yet.</p>`;
  } else {
    container.innerHTML = currentUser.rewardHistory.map(h => `
      <div style="display:flex; justify-content:space-between; padding:8px 0; border-bottom:1px solid var(--border); color:var(--text); font-size:0.85rem;">
        <span>Redeemed ${h.points} pts (Saved ${inr(h.saved)})</span>
        <span style="color:var(--muted); font-size:0.75rem;">${h.date}</span>
      </div>
    `).join("");
  }
}

// Custom photo avatar and editable name logic
function bindProfileSettings() {
  const avatarWrapper = $(".avatar-wrapper");
  const avatarInput = $("#user-avatar-upload");
  
  if (avatarWrapper && avatarInput) {
    avatarWrapper.onclick = () => {
      avatarInput.click();
    };
    
    avatarInput.onchange = (e) => {
      const file = e.target.files[0];
      if (!file) return;
      
      const reader = new FileReader();
      reader.onload = function(evt) {
        const base64 = evt.target.result;
        currentUser.avatar = base64;
        saveUser();
        localStorage.setItem(`aroma_user_${currentUser.email}`, JSON.stringify(currentUser));
        updateAvatarDisplay();
        toast("Profile avatar uploaded!");
      };
      reader.readAsDataURL(file);
    };
  }
  
  const editBtn = $("#btn-edit-profile-toggle");
  const editForm = $("#edit-profile-form");
  if (editBtn && editForm) {
    editBtn.onclick = () => {
      editForm.classList.toggle("hidden");
      $("#edit-profile-name").value = currentUser.name;
    };
    
    editForm.onsubmit = (e) => {
      e.preventDefault();
      const newName = $("#edit-profile-name").value.trim();
      if (newName) {
        currentUser.name = newName;
        saveUser();
        localStorage.setItem(`aroma_user_${currentUser.email}`, JSON.stringify(currentUser));
        toast("Name updated successfully!");
        editForm.classList.add("hidden");
        renderDashboard();
        updateUserNavBadge();
      }
    };
  }
}

function updateAvatarDisplay() {
  if (!currentUser) return;
  const navAvatar = $("#user-nav-avatar");
  const dashAvatar = $("#dash-avatar");
  
  if (currentUser.avatar) {
    if (navAvatar) {
      navAvatar.textContent = "";
      navAvatar.style.backgroundImage = `url('${currentUser.avatar}')`;
      navAvatar.style.backgroundSize = "cover";
      navAvatar.style.backgroundPosition = "center";
    }
    if (dashAvatar) {
      dashAvatar.textContent = "";
      dashAvatar.style.backgroundImage = `url('${currentUser.avatar}')`;
      dashAvatar.style.backgroundSize = "cover";
      dashAvatar.style.backgroundPosition = "center";
    }
  } else {
    const initial = currentUser.name.charAt(0).toUpperCase();
    if (navAvatar) {
      navAvatar.textContent = initial;
      navAvatar.style.backgroundImage = "none";
    }
    if (dashAvatar) {
      dashAvatar.textContent = initial;
      dashAvatar.style.backgroundImage = "none";
    }
  }
}

// ================= CART DRAWER & CHECKOUT =================
function bindCartDrawer() {
  const trigger = $("#cart-drawer-trigger");
  const closeBtn = $("#cart-drawer-close");
  const bgClose = $("#cart-drawer-close-bg");
  const shopBtn = $("#cart-drawer-shop-btn");
  
  if (trigger) trigger.onclick = (e) => { e.preventDefault(); openCartDrawer(); };
  if (closeBtn) closeBtn.onclick = closeCartDrawer;
  if (bgClose) bgClose.onclick = closeCartDrawer;
  if (shopBtn) {
    shopBtn.onclick = () => {
      closeCartDrawer();
      navigate("menu");
    };
  }
  
  // Dine in vs Pickup selector tabs
  const serviceTabs = $$(".service-tab");
  serviceTabs.forEach(tab => {
    tab.onclick = () => {
      serviceTabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      
      const type = tab.dataset.type;
      const etaText = $("#eta-text");
      if (etaText) {
        if (type === "pickup") {
          etaText.textContent = "Ready in 10-15 mins (Pickup)";
        } else {
          etaText.textContent = "Table setup ready in 15 mins (Dine-in)";
        }
      }
    };
  });
}

function openCartDrawer() {
  const dr = $("#cart-drawer");
  if (dr) {
    dr.classList.remove("hidden");
    dr.offsetHeight; // force paint
    dr.classList.add("open");
  }
  renderCart();
}

function closeCartDrawer() {
  const dr = $("#cart-drawer");
  if (dr) {
    dr.classList.remove("open");
    setTimeout(() => {
      if (!dr.classList.contains("open")) {
        dr.classList.add("hidden");
      }
    }, 300);
  }
}

function addToCart(item) {
  const found = cart.find(c => c.id === item.id);
  if (found) {
    found.qty += 1;
  } else {
    cart.push({
      id: item.id,
      name: item.name,
      price: item.price,
      img: item.img,
      qty: 1,
      isCustomBrew: item.isCustomBrew || false,
      desc: item.desc || ""
    });
  }
  saveCart();
  updateCartBadge(true);
  toast(`${item.name} added to cart! 🛍️`);
}

function updateCartBadge(bump = false) {
  const b = $("#cart-badge");
  if (!b) return;
  const count = cart.reduce((sum, c) => sum + c.qty, 0);
  b.textContent = count;
  if (bump) {
    b.classList.add("bump");
    setTimeout(() => b.classList.remove("bump"), 250);
  }
}

function renderCart() {
  const itemsContainer = $("#cart-items-drawer");
  const wrap = $("#cart-wrap-drawer");
  const emptyState = $("#cart-empty-state");
  
  if (!itemsContainer) return;
  
  if (!cart.length) {
    if (wrap) wrap.classList.add("hidden");
    if (emptyState) emptyState.classList.remove("hidden");
    return;
  }
  
  if (wrap) wrap.classList.remove("hidden");
  if (emptyState) emptyState.classList.add("hidden");
  
  itemsContainer.innerHTML = cart.map(c => `
    <div class="cart-row" data-id="${c.id}">
      <div class="cart-thumb" style="background-image:url('${c.img}')"></div>
      <div class="cart-meta">
        <h4>${c.name}</h4>
        <p>${c.isCustomBrew ? c.desc : inr(c.price) + " each"}</p>
        <p style="font-weight: 700; margin-top:4px;">Subtotal: ${inr(c.price * c.qty)}</p>
      </div>
      <div class="cart-controls">
        <div class="qty">
          <button data-act="dec" data-id="${c.id}">−</button>
          <span>${c.qty}</span>
          <button data-act="inc" data-id="${c.id}">+</button>
        </div>
        <button class="remove" data-act="rm" data-id="${c.id}">Remove</button>
      </div>
    </div>
  `).join("");
  
  // Bind qty controls
  itemsContainer.querySelectorAll("button[data-act]").forEach(b => {
    b.addEventListener("click", () => {
      const id = b.dataset.id;
      const row = cart.find(c => c.id === id);
      if (!row) return;
      
      if (b.dataset.act === "inc") row.qty += 1;
      else if (b.dataset.act === "dec") row.qty = Math.max(1, row.qty - 1);
      else if (b.dataset.act === "rm") cart = cart.filter(c => c.id !== id);
      
      saveCart();
      updateCartBadge();
      renderCart();
    });
  });
  
  calculateCartSummary();
}

function calculateCartSummary() {
  const subtotal = cart.reduce((sum, c) => sum + c.qty * c.price, 0);
  
  const pointsBox = $("#loyalty-redeem-box");
  if (currentUser && currentUser.loyaltyPoints > 0) {
    if (pointsBox) {
      pointsBox.classList.remove("hidden");
      $("#redeemable-points-amount").textContent = currentUser.loyaltyPoints;
      // 1 point = 0.50 INR savings
      const maxSavings = currentUser.loyaltyPoints * 0.5;
      $("#redeem-savings-value").textContent = inr(maxSavings);
    }
  } else {
    if (pointsBox) pointsBox.classList.add("hidden");
  }
  
  let discountAmount = 0;
  
  if (couponApplied) {
    if (couponApplied.type === "percent") {
      discountAmount = Math.round(subtotal * (couponApplied.value / 100));
    } else {
      discountAmount = couponApplied.value;
    }
  }
  
  const redeemChecked = $("#redeem-points-cb") ? $("#redeem-points-cb").checked : false;
  if (redeemChecked && currentUser) {
    const redeemedPointsDiscount = currentUser.loyaltyPoints * 0.5;
    discountAmount += redeemedPointsDiscount;
  }
  
  discountAmount = Math.min(subtotal, discountAmount);
  
  const tax = Math.round((subtotal - discountAmount) * 0.05);
  const total = subtotal - discountAmount + tax;
  
  $("#sum-sub").textContent = inr(subtotal);
  $("#sum-tax").textContent = inr(tax);
  
  if (discountAmount > 0) {
    $("#discount-summary-row").classList.remove("hidden");
    $("#sum-discount").textContent = `-${inr(discountAmount)}`;
  } else {
    $("#discount-summary-row").classList.add("hidden");
  }
  
  $("#sum-total").textContent = inr(total);
}

function bindCartSettings() {
  // Clearing cart
  const clearBtn = $("#clear-cart");
  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      cart = [];
      saveCart();
      updateCartBadge();
      renderCart();
      toast("Cart cleared successfully");
    });
  }
  
  // Apply coupon
  const couponBtn = $("#apply-coupon-btn");
  if (couponBtn) {
    couponBtn.addEventListener("click", () => {
      const code = $("#coupon-code").value.trim().toUpperCase();
      const msg = $("#coupon-msg");
      if (!msg) return;
      
      if (!code) {
        msg.textContent = "Please enter a promo code";
        msg.className = "coupon-status-msg error";
        return;
      }
      
      if (code === "AROMA10") {
        couponApplied = { code, type: "percent", value: 10 };
        msg.textContent = "10% discount applied!";
        msg.className = "coupon-status-msg success";
      } else if (code === "FIRSTBREW") {
        couponApplied = { code, type: "percent", value: 15 };
        msg.textContent = "15% discount applied!";
        msg.className = "coupon-status-msg success";
      } else if (code === "WELCOME") {
        couponApplied = { code, type: "amount", value: 50 };
        msg.textContent = "₹50 discount applied!";
        msg.className = "coupon-status-msg success";
      } else if (code === "GOLDENCREMA") {
        couponApplied = { code, type: "percent", value: 12 };
        msg.textContent = "12% Brew Master discount applied! 🌟";
        msg.className = "coupon-status-msg success";
      } else {
        msg.textContent = "Invalid coupon code";
        msg.className = "coupon-status-msg error";
        couponApplied = null;
      }
      
      calculateCartSummary();
    });
  }
  
  // Redeem loyalty points toggle
  const redeemCb = $("#redeem-points-cb");
  if (redeemCb) {
    redeemCb.addEventListener("change", () => {
      calculateCartSummary();
    });
  }
  
  // Checkout button triggers checkout modal
  const chkBtn = $("#checkout-btn");
  if (chkBtn) {
    chkBtn.onclick = openCheckoutModal;
  }
}

// ================= CHECKOUT & BREWING TRACKER =================
function openCheckoutModal() {
  if (!currentUser) {
    toast("Please log in to complete your purchase", "error");
    navigate("dashboard");
    return;
  }
  
  if (!cart.length) return;

  // Check if there is already an active brewing order
  if (localStorage.getItem("active_brew_order")) {
    toast("You have an active order brewing! Please pick it up first.", "warning");
    openCheckoutModalToTracker();
    return;
  }
  
  // Calc pricing
  const subtotal = cart.reduce((sum, c) => sum + c.qty * c.price, 0);
  let discountAmount = 0;
  
  if (couponApplied) {
    if (couponApplied.type === "percent") {
      discountAmount = Math.round(subtotal * (couponApplied.value / 100));
    } else {
      discountAmount = couponApplied.value;
    }
  }
  
  const redeemCb = $("#redeem-points-cb");
  if (redeemCb && redeemCb.checked) {
    discountAmount += currentUser.loyaltyPoints * 0.5;
  }
  discountAmount = Math.min(subtotal, discountAmount);
  
  const tax = Math.round((subtotal - discountAmount) * 0.05);
  const total = subtotal - discountAmount + tax;
  
  $("#chk-sub").textContent = inr(subtotal);
  if (discountAmount > 0) {
    $("#chk-discount-row").classList.remove("hidden");
    $("#chk-discount").textContent = `-${inr(discountAmount)}`;
  } else {
    $("#chk-discount-row").classList.add("hidden");
  }
  $("#chk-tax").textContent = inr(tax);
  $("#chk-total").textContent = inr(total);
  
  // Steps display resets
  $("#step-payment").classList.add("active");
  $("#step-processing").classList.remove("active");
  $("#step-tracker").classList.remove("active");

  // Reset card inputs & preview
  $("#cc-num").value = "";
  $("#cc-name").value = "";
  $("#cc-exp").value = "";
  $("#cc-cvv").value = "";
  $("#card-preview-num").textContent = "•••• •••• •••• ••••";
  $("#card-preview-name").textContent = "Cardholder Name";
  $("#card-preview-exp").textContent = "MM/YY";
  $("#card-preview-cvv").textContent = "•••";
  $("#card-preview-brand").textContent = "Card";
  $("#credit-card-preview").classList.remove("flipped");
  
  // Payment methods radio toggling
  $$(".payment-option").forEach(opt => {
    opt.onclick = () => {
      $$(".payment-option").forEach(o => o.classList.remove("active"));
      opt.classList.add("active");
      const val = opt.querySelector('input').value;
      opt.querySelector('input').checked = true;
      
      $("#panel-upi").classList.toggle("hidden", val !== "upi");
      $("#panel-card").classList.toggle("hidden", val !== "card");
    };
  });
  
  $("#confirm-payment-btn").onclick = confirmAndStartBrewTracker;
  
  const checkoutModal = $("#checkout-modal");
  checkoutModal.classList.remove("hidden");
  checkoutModal.setAttribute("aria-hidden", "false");
  
  refreshIcons();
}

function closeCheckoutModal() {
  const modal = $("#checkout-modal");
  if (modal) {
    modal.classList.add("hidden");
    modal.setAttribute("aria-hidden", "true");
  }
  // Do NOT stop order tracking on modal close! Let it run in the background.
}

function confirmAndStartBrewTracker() {
  const paymentMethod = $('input[name="payment-method"]:checked').value;
  
  if (paymentMethod === "card") {
    const ccName = $("#cc-name").value.trim();
    const ccNum = $("#cc-num").value.trim();
    const ccExp = $("#cc-exp").value.trim();
    const ccCvv = $("#cc-cvv").value.trim();
    
    if (!ccName || ccNum.length < 19 || ccExp.length < 5 || ccCvv.length < 3) {
      toast("Please enter valid credit card details", "error");
      return;
    }
  }

  // Show processing step
  $("#step-payment").classList.remove("active");
  $("#step-processing").classList.add("active");

  const logPanel = $("#processing-logs");
  logPanel.innerHTML = "";

  const appendLog = (text, type = "info") => {
    const p = document.createElement("div");
    p.className = `terminal-log-line ${type}`;
    p.innerHTML = `<span>[${type.toUpperCase()}]</span> <span>${text}</span>`;
    logPanel.appendChild(p);
    logPanel.scrollTop = logPanel.scrollHeight;
  };

  const logs = [
    { type: 'info', msg: "Connecting to Cafe Aroma API Secure Gateway..." },
    { type: 'info', msg: "Session token exchange initiated: TOKEN_EA" + Math.floor(Math.random() * 900000 + 100000) },
    { type: 'info', msg: "Encrypting credentials with AES-256..." },
    { type: 'info', msg: "Requesting authorization from bank..." },
    { type: 'success', msg: "Transaction Authorized. Ref: TXN_" + Math.floor(Math.random() * 80000000 + 10000000) },
    { type: 'success', msg: "Payment status: APPROVED. Registering order..." }
  ];

  let currentLogIdx = 0;
  const printNextLog = () => {
    if (currentLogIdx < logs.length) {
      const log = logs[currentLogIdx];
      appendLog(log.msg, log.type);
      currentLogIdx++;
      setTimeout(printNextLog, 600 + Math.random() * 200);
    } else {
      // Completed processing!
      playSuccessChime();
      
      // Calculate order timing & values
      const subtotal = cart.reduce((sum, c) => sum + c.qty * c.price, 0);
      let discountAmount = 0;
      if (couponApplied) {
        discountAmount += couponApplied.type === "percent" ? Math.round(subtotal * (couponApplied.value / 100)) : couponApplied.value;
      }
      const redeemCb = $("#redeem-points-cb");
      if (redeemCb && redeemCb.checked) {
        discountAmount += currentUser.loyaltyPoints * 0.5;
      }
      discountAmount = Math.min(subtotal, discountAmount);
      const total = subtotal - discountAmount + Math.round((subtotal - discountAmount) * 0.05);
      
      const gainedPoints = Math.round(total / 10);
      
      // Calculate prep time (max item prep time + 2 minutes)
      const maxPrep = cart.reduce((max, c) => Math.max(max, c.prepTime || 5), 5);
      const totalPrepSeconds = (maxPrep + 2) * 60; // total prep time in seconds

      const activeOrder = {
        orderId: `ord-${Date.now()}`,
        startTime: Date.now(),
        totalPrepSeconds: totalPrepSeconds,
        pointsGained: gainedPoints,
        totalPaid: total,
        cartItems: cart.map(c => ({ name: c.name, qty: c.qty, price: c.price })),
        redeemedPoints: (redeemCb && redeemCb.checked) ? (currentUser.loyaltyPoints || 0) : 0
      };

      localStorage.setItem("active_brew_order", JSON.stringify(activeOrder));

      // Clean cart drawer states
      cart = [];
      saveCart();
      couponApplied = null;
      $("#coupon-code").value = "";
      $("#coupon-msg").textContent = "";
      if (redeemCb) redeemCb.checked = false;
      updateCartBadge();
      updateUserNavBadge();

      // Transition to Tracker step
      $("#step-processing").classList.remove("active");
      openCheckoutModalToTracker();
      
      // Start live tracker loop
      updateActiveOrderTracker();
      
      // Refresh dashboard view if it's active
      renderDashboard();
    }
  };

  setTimeout(printNextLog, 400);
}

function openCheckoutModalToTracker() {
  const activeOrder = JSON.parse(localStorage.getItem("active_brew_order"));
  if (!activeOrder) return;

  const checkoutModal = $("#checkout-modal");
  checkoutModal.classList.remove("hidden");
  checkoutModal.setAttribute("aria-hidden", "false");
  
  $("#step-payment").classList.remove("active");
  $("#step-processing").classList.remove("active");
  $("#step-tracker").classList.add("active");

  $("#receipt-paid").textContent = inr(activeOrder.totalPaid);
  $("#receipt-points").textContent = `+${activeOrder.pointsGained} pts`;
  
  $("#receipt-items-list").innerHTML = activeOrder.cartItems.map(c => `
    <div class="receipt-row" style="display:flex; justify-content:space-between; margin-bottom:4px; font-size:0.85rem;">
      <span>${c.name} x${c.qty}</span>
      <span>${inr(c.price * c.qty)}</span>
    </div>
  `).join("");

  // Bind confirmation pickup button
  const trackerCloseBtn = $("#tracker-close-btn");
  trackerCloseBtn.onclick = completePickupActiveOrder;

  // Render initial timer/progress state
  tickActiveOrderTracker();

  refreshIcons();
}

function tickActiveOrderTracker() {
  const activeOrder = JSON.parse(localStorage.getItem("active_brew_order"));
  if (!activeOrder) {
    if (activeOrderInterval) {
      clearInterval(activeOrderInterval);
      activeOrderInterval = null;
    }
    hideActiveOrderWidgets();
    return;
  }

  const elapsedRealSeconds = (Date.now() - activeOrder.startTime) / 1000;
  const elapsedMockSeconds = elapsedRealSeconds * 5; // 5x speed
  const remainingMockSeconds = Math.max(0, activeOrder.totalPrepSeconds - elapsedMockSeconds);
  const progressPercent = Math.min(100, Math.round((elapsedMockSeconds / activeOrder.totalPrepSeconds) * 100));

  updateTrackerUI(remainingMockSeconds, progressPercent, activeOrder);

  if (remainingMockSeconds <= 0) {
    if (activeOrderInterval) {
      clearInterval(activeOrderInterval);
      activeOrderInterval = null;
    }
    handleActiveOrderCompletion(activeOrder);
  }
}

function updateActiveOrderTracker() {
  tickActiveOrderTracker();
  if (activeOrderInterval) clearInterval(activeOrderInterval);
  activeOrderInterval = setInterval(tickActiveOrderTracker, 1000);
}

function updateTrackerUI(remainingSeconds, progress, order) {
  const mins = Math.floor(remainingSeconds / 60);
  const secs = Math.floor(remainingSeconds % 60);
  const timeText = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;

  // 1. Update Checkout Tracker Modal
  const timerTextEl = $("#tracker-timer-text");
  if (timerTextEl) timerTextEl.textContent = timeText;

  const progressFillEl = $("#tracker-progress-fill");
  if (progressFillEl) progressFillEl.style.width = `${progress}%`;

  const nodes = $$(".tracker-node");
  nodes.forEach((node, idx) => {
    const step = idx + 1;
    if (progress >= step * 25) {
      node.className = "tracker-node completed";
    } else if (progress >= (step - 1) * 25) {
      node.className = "tracker-node active";
    } else {
      node.className = "tracker-node";
    }
  });

  const trackerCloseBtn = $("#tracker-close-btn");
  if (trackerCloseBtn) {
    if (progress < 100) {
      trackerCloseBtn.setAttribute("disabled", "true");
      let activeMsg = "Preparing your custom coffee...";
      if (progress < 25) activeMsg = "Preparing ingredients...";
      else if (progress < 50) activeMsg = "Grinding selected beans...";
      else if (progress < 75) activeMsg = "Extracting golden crema espresso...";
      else if (progress < 100) activeMsg = "Frothing milk and adding garnishes...";
      trackerCloseBtn.textContent = `${activeMsg} (${timeText})`;
    } else {
      trackerCloseBtn.removeAttribute("disabled");
      trackerCloseBtn.textContent = "Confirm Pickup & Enjoy Coffee!";
    }
  }

  // 2. Update Floating Widget
  const floatWidget = $("#active-order-float");
  const floatTimer = $("#active-order-float-timer");
  if (floatWidget && floatTimer) {
    floatWidget.classList.remove("hidden");
    if (progress < 100) {
      floatTimer.textContent = timeText;
      floatWidget.querySelector(".active-order-float-pill").style.borderColor = "rgba(255, 248, 236, 0.2)";
    } else {
      floatTimer.textContent = "Ready!";
      floatWidget.querySelector(".active-order-float-pill").style.borderColor = "var(--success)";
    }
  }

  // 3. Update Dashboard Widget
  const dashWidget = $("#dash-active-order");
  if (dashWidget) {
    dashWidget.classList.remove("hidden");
    const dashTimeLeft = $("#dash-active-order-time-left");
    if (dashTimeLeft) dashTimeLeft.textContent = timeText;

    const dashProgress = $("#dash-active-order-progress");
    if (dashProgress) dashProgress.style.width = `${progress}%`;

    const dashStatus = $("#dash-active-order-status");
    if (dashStatus) {
      if (progress < 100) {
        dashStatus.textContent = "Brewing";
        dashStatus.style.background = "var(--caramel)";
      } else {
        dashStatus.textContent = "Ready";
        dashStatus.style.background = "var(--success)";
      }
    }

    const dashStepName = $("#dash-active-order-step-name");
    if (dashStepName) {
      let stepName = "Ready!";
      if (progress < 25) stepName = "Order Received...";
      else if (progress < 50) stepName = "Grinding Beans...";
      else if (progress < 75) stepName = "Espresso Extraction...";
      else if (progress < 100) stepName = "Frothing & Garnish...";
      dashStepName.textContent = stepName;
    }
  }
}

function handleActiveOrderCompletion(order) {
  // Update final elements to green success state
  const trackerCloseBtn = $("#tracker-close-btn");
  if (trackerCloseBtn) {
    trackerCloseBtn.removeAttribute("disabled");
    trackerCloseBtn.textContent = "Confirm Pickup & Enjoy Coffee!";
    trackerCloseBtn.onclick = completePickupActiveOrder;
  }
  
  const floatTimer = $("#active-order-float-timer");
  if (floatTimer) floatTimer.textContent = "Ready!";
  
  const dashStatus = $("#dash-active-order-status");
  if (dashStatus) {
    dashStatus.textContent = "Ready";
    dashStatus.style.background = "var(--success)";
  }
  
  const dashStepName = $("#dash-active-order-step-name");
  if (dashStepName) dashStepName.textContent = "Ready for Pickup!";
}

function completePickupActiveOrder() {
  const activeOrder = JSON.parse(localStorage.getItem("active_brew_order"));
  if (!activeOrder) return;

  if (activeOrderInterval) {
    clearInterval(activeOrderInterval);
    activeOrderInterval = null;
  }

  let finalPoints = currentUser.loyaltyPoints || 0;

  // Deduct points if checked
  if (activeOrder.redeemedPoints > 0) {
    currentUser.rewardHistory = currentUser.rewardHistory || [];
    currentUser.rewardHistory.push({
      id: `rew-${Date.now()}`,
      points: activeOrder.redeemedPoints,
      saved: Math.round(activeOrder.redeemedPoints * 0.5),
      date: new Date().toLocaleDateString("en-IN", { day: 'numeric', month: 'short' })
    });
    finalPoints = Math.max(0, finalPoints - activeOrder.redeemedPoints);
  }

  // Gain points
  finalPoints += activeOrder.pointsGained;
  currentUser.loyaltyPoints = finalPoints;

  const orderRecord = {
    id: activeOrder.orderId,
    date: new Date().toLocaleDateString("en-IN", { day: 'numeric', month: 'short', year: 'numeric' }),
    summary: activeOrder.cartItems.map(c => `${c.name} x${c.qty}`).join(", "),
    total: activeOrder.totalPaid,
    status: "Delivered"
  };

  currentUser.orders = currentUser.orders || [];
  currentUser.orders.push(orderRecord);

  saveUser();
  localStorage.setItem(`aroma_user_${currentUser.email}`, JSON.stringify(currentUser));

  // Clear active order state
  localStorage.removeItem("active_brew_order");

  // Hide active order elements
  hideActiveOrderWidgets();

  closeCheckoutModal();
  closeCartDrawer();

  toast("Enjoy your fresh brew! ☕");
  
  // Refresh UI
  renderDashboard();
  updateUserNavBadge();
  navigate("dashboard");
}

function hideActiveOrderWidgets() {
  const activeCard = $("#dash-active-order");
  if (activeCard) activeCard.classList.add("hidden");
  
  const floatWidget = $("#active-order-float");
  if (floatWidget) floatWidget.classList.add("hidden");
}

function checkActiveOrder() {
  const activeOrder = JSON.parse(localStorage.getItem("active_brew_order"));
  if (activeOrder) {
    const elapsedRealSeconds = (Date.now() - activeOrder.startTime) / 1000;
    const elapsedMockSeconds = elapsedRealSeconds * 5;
    
    if (elapsedMockSeconds >= activeOrder.totalPrepSeconds) {
      tickActiveOrderTracker();
    } else {
      updateActiveOrderTracker();
    }
  } else {
    hideActiveOrderWidgets();
  }
}

function playSuccessChime() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    
    const now = ctx.currentTime;
    osc.frequency.setValueAtTime(523.25, now); // C5 note
    osc.frequency.setValueAtTime(659.25, now + 0.15); // E5 note
    
    gain.gain.setValueAtTime(0.15, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.6);
    
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.6);
  } catch (err) {
    console.log("AudioContext chime error:", err);
  }
}

function bindCheckoutModal() {
  $$("#checkout-modal [data-close]").forEach(el => el.addEventListener("click", closeCheckoutModal));

  // Credit Card Input formatters & preview updating
  const ccNumInput = $("#cc-num");
  const ccNameInput = $("#cc-name");
  const ccExpInput = $("#cc-exp");
  const ccCvvInput = $("#cc-cvv");
  const cardPreview = $("#credit-card-preview");

  if (ccNumInput) {
    ccNumInput.addEventListener("input", () => {
      let value = ccNumInput.value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
      let formatted = "";
      for (let i = 0; i < value.length; i++) {
        if (i > 0 && i % 4 === 0) formatted += " ";
        formatted += value[i];
      }
      ccNumInput.value = formatted;
      
      const previewText = formatted.padEnd(19, "•");
      $("#card-preview-num").textContent = previewText;

      const brandEl = $("#card-preview-brand");
      if (value.startsWith("4")) {
        brandEl.textContent = "Visa";
      } else if (/^5[1-5]/.test(value) || value.startsWith("2")) {
        brandEl.textContent = "Mastercard";
      } else if (value.startsWith("3")) {
        brandEl.textContent = "Amex";
      } else if (value.startsWith("6")) {
        brandEl.textContent = "RuPay";
      } else {
        brandEl.textContent = "Card";
      }
    });
  }

  if (ccNameInput) {
    ccNameInput.addEventListener("input", () => {
      let value = ccNameInput.value;
      $("#card-preview-name").textContent = value.trim() ? value : "Cardholder Name";
    });
  }

  if (ccExpInput) {
    ccExpInput.addEventListener("input", () => {
      let value = ccExpInput.value.replace(/\D/g, '');
      if (value.length > 2) {
        ccExpInput.value = value.substring(0, 2) + "/" + value.substring(2, 4);
      } else {
        ccExpInput.value = value;
      }
      $("#card-preview-exp").textContent = ccExpInput.value ? ccExpInput.value : "MM/YY";
    });
  }

  if (ccCvvInput) {
    ccCvvInput.addEventListener("input", () => {
      let value = ccCvvInput.value.replace(/\D/g, '');
      ccCvvInput.value = value;
      $("#card-preview-cvv").textContent = value.padEnd(3, "•");
    });

    ccCvvInput.addEventListener("focus", () => {
      if (cardPreview) cardPreview.classList.add("flipped");
    });

    ccCvvInput.addEventListener("blur", () => {
      if (cardPreview) cardPreview.classList.remove("flipped");
    });
  }

  // Float Widget click handler
  const floatWidget = $("#active-order-float");
  if (floatWidget) {
    floatWidget.onclick = () => {
      openCheckoutModalToTracker();
    };
  }

  // Dashboard active order button handler
  const dashViewBtn = $("#btn-view-live-tracker");
  if (dashViewBtn) {
    dashViewBtn.onclick = () => {
      openCheckoutModalToTracker();
    };
  }
}

// ================= GALLERY & LIGHTBOX =================
function renderGallery() {
  const grid = $("#gallery-grid");
  if (!grid) return;
  grid.innerHTML = GALLERY.map(g => `
    <div class="tile ${g.cls}" style="background-image:url('${g.src}')" data-src="${g.src}"></div>
  `).join("");
  
  grid.querySelectorAll(".tile").forEach(t => {
    t.addEventListener("click", () => openLightbox(t.dataset.src));
  });
}

function openLightbox(src) {
  const img = $("#lightbox-img");
  if (img) img.src = src;
  const lb = $("#lightbox");
  lb.classList.remove("hidden");
  lb.setAttribute("aria-hidden", "false");
  refreshIcons();
}

function closeLightbox() {
  const lb = $("#lightbox");
  if (lb) {
    lb.classList.add("hidden");
    lb.setAttribute("aria-hidden", "true");
  }
}

function bindLightbox() {
  $$("#lightbox [data-close]").forEach(el => el.addEventListener("click", closeLightbox));
  const lb = $("#lightbox");
  if (lb) {
    lb.addEventListener("click", (e) => {
      if (e.target.id === "lightbox") {
        closeLightbox();
      }
    });
  }
}

// ================= FLOATING CHATBOT BARISTA =================
function bindChatbot() {
  const widget = $("#chatbot-widget");
  const toggleBtn = $("#chatbot-toggle");
  const windowEl = $("#chatbot-window");
  const chatForm = $("#chatbot-form");
  const chatInput = $("#chatbot-input");
  const messagesBox = $("#chatbot-messages");
  
  if (!toggleBtn || !windowEl || !chatForm) return;
  
  toggleBtn.onclick = () => {
    windowEl.classList.toggle("hidden");
    const isOpen = !windowEl.classList.contains("hidden");
    toggleBtn.querySelector(".chat-icon-open").classList.toggle("hidden", isOpen);
    toggleBtn.querySelector(".chat-icon-close").classList.toggle("hidden", !isOpen);
  };
  
  chatForm.onsubmit = (e) => {
    e.preventDefault();
    const msg = chatInput.value.trim();
    if (!msg) return;
    
    appendChatMsg(msg, "user");
    chatInput.value = "";
    
    setTimeout(() => {
      const response = generateAIBaristaResponse(msg);
      appendChatMsg(response, "barista");
    }, 600);
  };
  
  function appendChatMsg(text, sender) {
    const d = document.createElement("div");
    d.className = `chat-msg ${sender}`;
    d.innerHTML = text;
    messagesBox.appendChild(d);
    messagesBox.scrollTop = messagesBox.scrollHeight;
    
    d.querySelectorAll(".recommend-add-btn").forEach(btn => {
      btn.onclick = () => {
        const item = MENU.find(m => m.id === btn.dataset.id);
        if (item) {
          addToCart(item);
          toast(`${item.name} added from Chat!`);
        }
      };
    });
  }
  
  function generateAIBaristaResponse(input) {
    const q = input.toLowerCase();
    
    if (q.includes("hi") || q.includes("hello") || q.includes("hey")) {
      return "Hello! I'm your digital barista. ☕ How are you feeling today? (e.g. tired, sweet, relaxed, cold, hungry)";
    }
    if (q.includes("tired") || q.includes("exhausted") || q.includes("sleepy") || q.includes("energy") || q.includes("fatigue")) {
      return `Need a boost? ⚡ I highly recommend our double-shot <strong>Cappuccino</strong>! It packs a punch. <br><button class="btn-primary btn-sm recommend-add-btn" data-id="cappuccino" style="margin-top:6px;">Add Cappuccino (₹180)</button>`;
    }
    if (q.includes("sweet") || q.includes("sugar") || q.includes("chocolate") || q.includes("treat") || q.includes("dessert")) {
      return `Craving sugar? 🍬 Try our warm, fudgy <strong>Walnut Brownie</strong>! It melts in your mouth. <br><button class="btn-primary btn-sm recommend-add-btn" data-id="brownie" style="margin-top:6px;">Add Brownie (₹150)</button>`;
    }
    if (q.includes("hungry") || q.includes("eat") || q.includes("food") || q.includes("lunch") || q.includes("dinner") || q.includes("starving")) {
      return `Hungry? 🍕 Our wood-fired <strong>Margherita Pizza</strong> or <strong>Creamy Alfredo Pasta</strong> are perfect! <br><div style="display:flex;gap:6px;margin-top:6px;"><button class="btn-primary btn-sm recommend-add-btn" data-id="pizza">Add Pizza (₹360)</button><button class="btn-primary btn-sm recommend-add-btn" data-id="pasta">Add Pasta (₹320)</button></div>`;
    }
    if (q.includes("vegan") || q.includes("veg") || q.includes("vegetarian") || q.includes("healthy")) {
      return `Our entire menu is 100% vegetarian! 🌿 For a clean bite, try our <strong>Grilled Sandwich</strong> with pesto and mozzarella. <br><button class="btn-primary btn-sm recommend-add-btn" data-id="sandwich" style="margin-top:6px;">Add Sandwich (₹180)</button>`;
    }
    if (q.includes("custom") || q.includes("make") || q.includes("create") || q.includes("brew lab")) {
      return `Did you know you can customize your own drink? Go to the <strong>Brew Lab</strong> tab, adjust the sliders, choose toppings, and give it an AI name! 🧪`;
    }
    if (q.includes("cold") || q.includes("hot day") || q.includes("refreshing") || q.includes("summer")) {
      return `Cool down with our refreshing <strong>Virgin Mojito</strong> or a tall glass of blended <strong>Cold Coffee</strong>! <br><div style="display:flex;gap:6px;margin-top:6px;"><button class="btn-primary btn-sm recommend-add-btn" data-id="mojito">Add Mojito (₹140)</button><button class="btn-primary btn-sm recommend-add-btn" data-id="cold-coffee">Add Cold Coffee (₹220)</button></div>`;
    }
    
    return `Hmm, that sounds interesting! Why not try our customer favorite <strong>Walnut Brownie</strong> to sweeten your mood? 🍰 <br><button class="btn-primary btn-sm recommend-add-btn" data-id="brownie" style="margin-top:6px;">Add Brownie (₹150)</button>`;
  }
}

// ================= INTERACTIVE ADMIN DASHBOARD =================
let isAdminMode = false;

function bindAdminPortal() {
  const adminToggle = $("#admin-mode-toggle");
  const adminLink = $("#nav-admin-link");
  
  if (adminToggle && adminLink) {
    adminToggle.onclick = () => {
      isAdminMode = !isAdminMode;
      adminLink.classList.toggle("hidden", !isAdminMode);
      if (isAdminMode) {
        toast("Admin Mode enabled 🔑");
        navigate("admin-portal");
      } else {
        toast("Admin Mode disabled 🔒");
        const activePage = $(".page.active");
        if (activePage && activePage.id === "admin-portal") {
          navigate("home");
        }
      }
    };
  }
  
  // Toggle Admin add item form
  const formToggle = $("#btn-add-item-form-toggle");
  const addForm = $("#add-menu-item-form");
  if (formToggle && addForm) {
    formToggle.onclick = () => {
      addForm.classList.toggle("hidden");
    };
  }
  
  if (addForm) {
    addForm.onsubmit = (e) => {
      e.preventDefault();
      
      const name = $("#new-item-name").value.trim();
      const tag = $("#new-item-tag").value;
      const price = parseInt($("#new-item-price").value);
      const img = $("#new-item-img").value.trim() || "https://images.unsplash.com/photo-1541167760496-1628856ab772?w=800&auto=format&fit=crop";
      const desc = $("#new-item-desc").value.trim() || `${name} - hand-crafted choice.`;
      const isVeg = $("#new-item-veg").checked;
      const isPopular = $("#new-item-popular").checked;
      
      const newItem = {
        id: `item-${Date.now()}`,
        name,
        tag,
        price,
        img,
        desc,
        isVeg,
        isPopular,
        isSugarFree: true,
        isHighCaffeine: tag === "Coffee",
        calories: tag === "Coffee" ? 110 : 220,
        caffeine: tag === "Coffee" ? 80 : 0,
        rating: 4.8,
        ingredients: ["Handpicked local ingredients"]
      };
      
      MENU.push(newItem);
      localStorage.setItem("aroma_menu", JSON.stringify(MENU));
      
      toast(`Added "${name}" to the menu! 🧁`);
      addForm.reset();
      addForm.classList.add("hidden");
      
      renderMenu();
      renderAdminPortal();
    };
  }
}

function renderAdminPortal() {
  if (!isAdminMode) return;
  
  let totalRevenue = 0;
  let totalBookings = [];
  let totalBrewsPrepared = 0;
  
  // Collect aggregations from all mock user records in localStorage
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key.startsWith("aroma_user_")) {
      try {
        const u = JSON.parse(localStorage.getItem(key));
        if (u.orders) {
          u.orders.forEach(o => {
            totalRevenue += o.total;
            totalBrewsPrepared += 1;
          });
        }
        if (u.bookings) {
          u.bookings.forEach(b => {
            totalBookings.push({
              ...b,
              userEmail: u.email,
              userName: u.name
            });
          });
        }
      } catch(e) {}
    }
  }
  
  $("#admin-stat-revenue").textContent = inr(totalRevenue);
  $("#admin-stat-bookings").textContent = totalBookings.length;
  $("#admin-stat-sold").textContent = totalBrewsPrepared;
  
  // Manage menu list
  const menuList = $("#admin-menu-list");
  if (menuList) {
    menuList.innerHTML = MENU.map(it => `
      <div style="display:flex; align-items:center; justify-content:space-between; padding:10px 0; border-bottom:1px solid var(--border);">
        <div style="display:flex; align-items:center; gap:10px;">
          <div style="width:40px; height:40px; border-radius:6px; background-image:url('${it.img}'); background-size:cover; background-position:center;"></div>
          <div>
            <strong style="display:block; color:var(--text);">${it.name}</strong>
            <span style="font-size:0.75rem; color:var(--muted);">${it.tag} · ${inr(it.price)}</span>
          </div>
        </div>
        <button class="btn-cancel-booking delete-menu-item-btn" data-id="${it.id}" style="background:var(--error); font-size:0.75rem; padding:4px 8px;">Delete</button>
      </div>
    `).join("");
    
    menuList.querySelectorAll(".delete-menu-item-btn").forEach(btn => {
      btn.onclick = () => {
        const id = btn.dataset.id;
        MENU = MENU.filter(m => m.id !== id);
        localStorage.setItem("aroma_menu", JSON.stringify(MENU));
        toast("Menu item deleted");
        renderMenu();
        renderAdminPortal();
      };
    });
  }
  
  // Customers reservations list
  const bookingsList = $("#admin-bookings-list");
  if (bookingsList) {
    if (!totalBookings.length) {
      bookingsList.innerHTML = `<p class="empty-msg">No customer table reservations.</p>`;
    } else {
      bookingsList.innerHTML = totalBookings.map(b => `
        <div class="dash-booking-row" style="margin-bottom:10px;">
          <div class="dash-booking-info">
            <h4>Table ${b.table} · ${b.zone}</h4>
            <p>${b.date} · Slot: ${b.slot}</p>
            <p style="font-size:0.75rem; color:var(--muted);">${b.guests} Guests · Decor: ${b.decor.toUpperCase()}</p>
            <p style="font-size:0.75rem; color:var(--caramel);">Booked by: ${b.userName} (${b.userEmail})</p>
          </div>
          <button class="btn-cancel-booking admin-cancel-booking-btn" data-id="${b.id}" data-email="${b.userEmail}">Cancel</button>
        </div>
      `).join("");
      
      bookingsList.querySelectorAll(".admin-cancel-booking-btn").forEach(btn => {
        btn.onclick = () => {
          const bid = btn.dataset.id;
          const uemail = btn.dataset.email;
          
          let userRec = JSON.parse(localStorage.getItem(`aroma_user_${uemail}`));
          if (userRec && userRec.bookings) {
            userRec.bookings = userRec.bookings.filter(b => b.id !== bid);
            localStorage.setItem(`aroma_user_${uemail}`, JSON.stringify(userRec));
            if (currentUser && currentUser.email === uemail) {
              currentUser = userRec;
              saveUser();
            }
          }
          toast("Reservation cancelled by Admin");
          renderAdminPortal();
        };
      });
    }
  }
}

// ================= BREW MASTER ESPRESSO GAME SOUNDS & LOGIC =================
let grinderOsc = null;
let grinderNoise = null;
let grinderGain = null;
let grinderInterval = null;

function startGrinderSound() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  
  grinderGain = audioCtx.createGain();
  grinderGain.gain.setValueAtTime(0.08, audioCtx.currentTime);
  grinderGain.connect(audioCtx.destination);
  
  grinderOsc = audioCtx.createOscillator();
  grinderOsc.type = "sawtooth";
  grinderOsc.frequency.setValueAtTime(95, audioCtx.currentTime);
  
  const motorFilter = audioCtx.createBiquadFilter();
  motorFilter.type = "bandpass";
  motorFilter.frequency.setValueAtTime(220, audioCtx.currentTime);
  motorFilter.Q.setValueAtTime(1.5, audioCtx.currentTime);
  
  grinderOsc.connect(motorFilter);
  motorFilter.connect(grinderGain);
  grinderOsc.start();
  
  const whiteNoise = createWhiteNoiseBuffer(audioCtx);
  grinderNoise = audioCtx.createBufferSource();
  grinderNoise.buffer = whiteNoise;
  grinderNoise.loop = true;
  
  const noiseFilter = audioCtx.createBiquadFilter();
  noiseFilter.type = "highpass";
  noiseFilter.frequency.setValueAtTime(1500, audioCtx.currentTime);
  
  const noiseGainNode = audioCtx.createGain();
  noiseGainNode.gain.setValueAtTime(0.03, audioCtx.currentTime);
  
  grinderNoise.connect(noiseFilter);
  noiseFilter.connect(noiseGainNode);
  noiseGainNode.connect(grinderGain);
  grinderNoise.start();
  
  grinderInterval = setInterval(() => {
    if (noiseGainNode) {
      const mod = 0.01 + Math.random() * 0.04;
      noiseGainNode.gain.setValueAtTime(mod, audioCtx.currentTime);
    }
  }, 60);
}

function stopGrinderSound() {
  if (grinderOsc) {
    try { grinderOsc.stop(); } catch(e) {}
    grinderOsc = null;
  }
  if (grinderNoise) {
    try { grinderNoise.stop(); } catch(e) {}
    grinderNoise = null;
  }
  if (grinderInterval) {
    clearInterval(grinderInterval);
    grinderInterval = null;
  }
  grinderGain = null;
}

let pumpOsc = null;
let pumpNoise = null;
let pumpGain = null;

function startPumpSound() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  
  pumpGain = audioCtx.createGain();
  pumpGain.gain.setValueAtTime(0.06, audioCtx.currentTime);
  pumpGain.connect(audioCtx.destination);
  
  pumpOsc = audioCtx.createOscillator();
  pumpOsc.type = "square";
  pumpOsc.frequency.setValueAtTime(55, audioCtx.currentTime);
  
  const vibrationFilter = audioCtx.createBiquadFilter();
  vibrationFilter.type = "lowpass";
  vibrationFilter.frequency.setValueAtTime(100, audioCtx.currentTime);
  
  pumpOsc.connect(vibrationFilter);
  vibrationFilter.connect(pumpGain);
  pumpOsc.start();
  
  const whiteNoise = createWhiteNoiseBuffer(audioCtx);
  pumpNoise = audioCtx.createBufferSource();
  pumpNoise.buffer = whiteNoise;
  pumpNoise.loop = true;
  
  const hissFilter = audioCtx.createBiquadFilter();
  hissFilter.type = "bandpass";
  hissFilter.frequency.setValueAtTime(600, audioCtx.currentTime);
  hissFilter.Q.setValueAtTime(1.2, audioCtx.currentTime);
  
  const hissGain = audioCtx.createGain();
  hissGain.gain.setValueAtTime(0.02, audioCtx.currentTime);
  
  pumpNoise.connect(hissFilter);
  hissFilter.connect(hissGain);
  hissGain.connect(pumpGain);
  pumpNoise.start();
}

function stopPumpSound() {
  if (pumpOsc) {
    try { pumpOsc.stop(); } catch(e) {}
    pumpOsc = null;
  }
  if (pumpNoise) {
    try { pumpNoise.stop(); } catch(e) {}
    pumpNoise = null;
  }
  pumpGain = null;
}

function getLiquidColorForTime(time) {
  if (time < 8) return "#1c0d02";
  if (time < 18) return "#3a1a05";
  if (time < 28) return "#6b421a";
  if (time < 35) return "#966f45";
  return "#c2a688";
}

function initBrewMasterGame() {
  gameHighScore = parseInt(localStorage.getItem("aroma_game_highscore") || "0");
  gameAttemptsCount = parseInt(localStorage.getItem("aroma_game_attempts") || "0");
  
  const highscoreEl = $("#game-highscore");
  const attemptsEl = $("#game-attempts");
  if (highscoreEl) highscoreEl.textContent = `${gameHighScore} pts`;
  if (attemptsEl) attemptsEl.textContent = gameAttemptsCount;

  $$(".brew-mode-tab").forEach(tab => {
    tab.onclick = () => {
      $$(".brew-mode-tab").forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      
      const mode = tab.dataset.mode;
      if (mode === "customizer") {
        $("#brew-customizer-panel").classList.remove("hidden");
        $("#brew-minigame-panel").classList.add("hidden");
      } else {
        $("#brew-customizer-panel").classList.add("hidden");
        $("#brew-minigame-panel").classList.remove("hidden");
        resetBrewGame();
      }
    };
  });

  const grindBtn = $("#btn-grind-hold");
  if (grindBtn) {
    const startGrind = (e) => {
      e.preventDefault();
      if (gameWeight >= 22.0) return;
      isGrinding = true;
      startGrinderSound();
      
      grindInterval = setInterval(() => {
        if (!isGrinding) return;
        gameWeight += 0.1 + Math.random() * 0.1;
        if (gameWeight > 24.0) gameWeight = 24.0;
        
        $("#grind-weight").textContent = gameWeight.toFixed(1);
        
        const percent = Math.min(100, (gameWeight / 18.0) * 100);
        $("#portafilter-fill").style.height = `${percent}%`;
        
        const particles = $("#grind-particles");
        if (particles) {
          particles.style.opacity = "1";
        }
      }, 50);
    };

    const stopGrind = (e) => {
      e.preventDefault();
      if (!isGrinding) return;
      isGrinding = false;
      stopGrinderSound();
      if (grindInterval) {
        clearInterval(grindInterval);
        grindInterval = null;
      }
      
      const particles = $("#grind-particles");
      if (particles) {
        particles.style.opacity = "0";
      }

      setTimeout(() => {
        advanceToStage2();
      }, 800);
    };

    grindBtn.addEventListener("mousedown", startGrind);
    grindBtn.addEventListener("mouseup", stopGrind);
    grindBtn.addEventListener("mouseleave", stopGrind);
    
    grindBtn.addEventListener("touchstart", startGrind, { passive: false });
    grindBtn.addEventListener("touchend", stopGrind, { passive: false });
    grindBtn.addEventListener("touchcancel", stopGrind, { passive: false });
  }

  const extractBtn = $("#btn-extract-trigger");
  if (extractBtn) {
    extractBtn.onclick = () => {
      if (!isExtracting) {
        isExtracting = true;
        extractBtn.textContent = "Stop Extraction";
        extractBtn.style.background = "var(--error)";
        startPumpSound();
        
        const stream = $("#espresso-liquid-stream");
        if (stream) stream.style.display = "block";
        
        gameTime = 0;
        extractionInterval = setInterval(() => {
          if (!isExtracting) return;
          gameTime += 0.05;
          $("#extraction-timer").textContent = `${gameTime.toFixed(2)}s`;
          
          const needle = $("#pressure-needle");
          if (needle) {
            let deg = -60;
            if (gameTime < 4) {
              deg = -60 + (gameTime / 4) * 100;
            } else if (gameTime >= 4 && gameTime <= 25) {
              deg = 40 + Math.sin(gameTime * 6) * 4;
            } else {
              deg = 40 - ((gameTime - 25) / 10) * 80;
            }
            deg = Math.max(-90, Math.min(90, deg));
            needle.style.transform = `rotate(${deg}deg)`;
          }
          
          const beakerLiq = $("#beaker-liquid");
          if (beakerLiq) {
            const h = Math.min(90, (gameTime / 30) * 90);
            beakerLiq.style.height = `${h}%`;
            beakerLiq.style.backgroundColor = getLiquidColorForTime(gameTime);
          }
          
          const beakerCrema = $("#beaker-crema-foam");
          if (beakerCrema) {
            const ch = Math.min(25, (gameTime / 30) * 20);
            beakerCrema.style.height = `${ch}%`;
          }
        }, 50);
      } else {
        isExtracting = false;
        stopPumpSound();
        if (extractionInterval) {
          clearInterval(extractionInterval);
          extractionInterval = null;
        }
        
        extractBtn.textContent = "Start Extraction";
        extractBtn.style.background = "";
        
        const stream = $("#espresso-liquid-stream");
        if (stream) stream.style.display = "none";
        
        advanceToStage3();
      }
    };
  }

  const restartBtn = $("#btn-restart-game-challenge");
  if (restartBtn) {
    restartBtn.onclick = () => {
      resetBrewGame();
    };
  }
}

function resetBrewGame() {
  gameWeight = 0;
  gameTime = 0;
  isGrinding = false;
  isExtracting = false;
  
  if (grindInterval) { clearInterval(grindInterval); grindInterval = null; }
  if (extractionInterval) { clearInterval(extractionInterval); extractionInterval = null; }
  
  stopGrinderSound();
  stopPumpSound();
  
  $("#control-stage-1").classList.remove("hidden");
  $("#control-stage-2").classList.add("hidden");
  $("#control-stage-3").classList.add("hidden");
  
  $("#minigame-grinder-view").classList.remove("hidden");
  $("#minigame-extraction-view").classList.add("hidden");
  $("#minigame-result-view").classList.add("hidden");
  
  $("#game-step-node-1").className = "minigame-step-node active";
  $("#game-step-node-2").className = "minigame-step-node";
  $("#game-step-node-3").className = "minigame-step-node";
  
  $("#grind-weight").textContent = "0.0";
  $("#portafilter-fill").style.height = "0%";
  $("#extraction-timer").textContent = "0.00s";
  $("#beaker-liquid").style.height = "0%";
  if ($("#beaker-crema-foam")) $("#beaker-crema-foam").style.height = "0%";
  
  const needle = $("#pressure-needle");
  if (needle) needle.style.transform = "rotate(-60deg)";
  
  const stream = $("#espresso-liquid-stream");
  if (stream) stream.style.display = "none";
}

function advanceToStage2() {
  $("#control-stage-1").classList.add("hidden");
  $("#control-stage-2").classList.remove("hidden");
  
  $("#minigame-grinder-view").classList.add("hidden");
  $("#minigame-extraction-view").classList.remove("hidden");
  
  $("#game-step-node-1").className = "minigame-step-node completed";
  $("#game-step-node-2").className = "minigame-step-node active";
}

function advanceToStage3() {
  $("#control-stage-2").classList.add("hidden");
  $("#control-stage-3").classList.remove("hidden");
  
  $("#minigame-extraction-view").classList.add("hidden");
  $("#minigame-result-view").classList.remove("hidden");
  
  $("#game-step-node-2").className = "minigame-step-node completed";
  $("#game-step-node-3").className = "minigame-step-node active";
  
  evaluateBrewShot();
}

function evaluateBrewShot() {
  gameAttemptsCount++;
  localStorage.setItem("aroma_game_attempts", gameAttemptsCount);
  const attemptsEl = $("#game-attempts");
  if (attemptsEl) attemptsEl.textContent = gameAttemptsCount;
  
  const diffW = Math.abs(gameWeight - 18.0);
  let weightScore = 0;
  if (diffW === 0) {
    weightScore = 100;
  } else {
    weightScore = Math.max(0, 100 - (diffW / 0.1) * 12);
  }
  
  let timeScore = 0;
  if (gameTime >= 25.0 && gameTime <= 30.0) {
    timeScore = 100 - Math.abs(gameTime - 27.5) * 8;
  } else {
    const limit = gameTime < 25.0 ? 25.0 : 30.0;
    timeScore = Math.max(0, 70 - Math.abs(gameTime - limit) * 15);
  }
  
  const overallScore = Math.round(weightScore * 0.4 + timeScore * 0.6);
  
  if (overallScore > gameHighScore) {
    gameHighScore = overallScore;
    localStorage.setItem("aroma_game_highscore", gameHighScore);
    const highscoreEl = $("#game-highscore");
    if (highscoreEl) highscoreEl.textContent = `${gameHighScore} pts`;
  }
  
  const resWeight = $("#res-grind-weight");
  const resTime = $("#res-extract-time");
  const resScore = $("#res-overall-score");
  const gradeBadge = $("#score-grade-badge");
  const fbText = $("#evaluation-feedback-text");
  const rewardCard = $("#minigame-reward-card");
  
  if (resWeight) resWeight.textContent = `${gameWeight.toFixed(1)}g (${Math.round(weightScore)}%)`;
  if (resTime) resTime.textContent = `${gameTime.toFixed(2)}s (${Math.round(timeScore)}%)`;
  if (resScore) resScore.textContent = `${overallScore} / 100`;
  
  let grade = "IMBALANCED ⚖️";
  let gradeClass = "sour";
  let feedback = "";
  let rewardActive = false;
  
  if (overallScore >= 92) {
    grade = "GOLDEN CREMA 🌟";
    gradeClass = "golden";
    feedback = "Incredible extraction! Your crema is thick, velvety, and sweet. A true Master Barista!";
    rewardActive = true;
  } else if (overallScore >= 75) {
    grade = "SWEET SHOT ☕";
    gradeClass = "sweet";
    feedback = "A solid espresso pull. The flavor balance is good, though the grind or extraction time could be slightly tweaked for perfection.";
  } else {
    if (gameTime < 25.0) {
      grade = "SOUR SHOT 🍋";
      gradeClass = "sour";
      feedback = "Too fast! Water gushed through the grounds, resulting in a thin, sour cup. Try grinding finer or letting it extract longer.";
    } else if (gameTime > 30.0) {
      grade = "BITTER SHOT ☠️";
      gradeClass = "bitter";
      feedback = "Too slow! The extraction was overextended, pulling out bitter compounds and woodiness. Stop the pump sooner next time.";
    } else {
      grade = "IMBALANCED ⚖️";
      gradeClass = "bitter";
      feedback = "Your grind weight was too far off. With too few or too many coffee beans, the pressure couldn't stabilize correctly.";
    }
  }
  
  if (gradeBadge) {
    gradeBadge.textContent = grade;
    gradeBadge.className = `score-card-badge ${gradeClass}`;
  }
  if (fbText) fbText.textContent = feedback;
  
  if (rewardActive) {
    if (rewardCard) rewardCard.classList.remove("hidden");
    
    if (currentUser) {
      currentUser.loyaltyPoints = (currentUser.loyaltyPoints || 0) + 15;
      saveUser();
      localStorage.setItem(`aroma_user_${currentUser.email}`, JSON.stringify(currentUser));
      updateUserNavBadge();
      toast("Earned +15 loyalty points! 🌟");
    } else {
      toast("Brew Master challenge completed! Sign in to collect points.");
    }
  } else {
    if (rewardCard) rewardCard.classList.add("hidden");
  }
}

// ================= HTML5 CANVAS FLUID STEAM SIMULATION =================
class SteamSimulator {
  constructor(canvasId, parentSelector) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    this.parent = document.querySelector(parentSelector);
    this.particles = [];
    this.mouseX = -9999;
    this.mouseY = -9999;
    this.repelRadius = 60;
    this.active = true;
    
    this.initEvents();
    this.loop();
  }
  
  initEvents() {
    if (!this.parent) return;
    
    this.parent.addEventListener('mousemove', (e) => {
      const rect = this.canvas.getBoundingClientRect();
      this.mouseX = (e.clientX - rect.left) * (this.canvas.width / rect.width);
      this.mouseY = (e.clientY - rect.top) * (this.canvas.height / rect.height);
    });
    
    this.parent.addEventListener('mouseleave', () => {
      this.mouseX = -9999;
      this.mouseY = -9999;
    });
  }
  
  spawnParticle() {
    const cx = this.canvas.width / 2;
    const cy = this.canvas.height - 50;
    
    this.particles.push({
      x: cx - 40 + Math.random() * 80,
      y: cy + Math.random() * 10,
      vx: -0.2 + Math.random() * 0.4,
      vy: -0.4 - Math.random() * 0.6,
      size: 3 + Math.random() * 3,
      maxSize: 12 + Math.random() * 10,
      alpha: 0,
      life: 0,
      maxLife: 120 + Math.random() * 60,
      driftSeed: Math.random() * 100
    });
  }
  
  update() {
    if (this.particles.length < 40 && Math.random() < 0.25) {
      this.spawnParticle();
    }
    
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.life++;
      
      if (p.life >= p.maxLife) {
        this.particles.splice(i, 1);
        continue;
      }
      
      p.vy *= 0.99;
      p.x += p.vx + Math.sin(p.life * 0.03 + p.driftSeed) * 0.12;
      p.y += p.vy;
      
      const progress = p.life / p.maxLife;
      p.size = 3 + (p.maxSize - 3) * progress;
      
      if (progress < 0.15) {
        p.alpha = progress / 0.15 * 0.25;
      } else {
        p.alpha = 0.25 * (1 - progress);
      }
      
      if (this.mouseX !== -9999) {
        const dx = p.x - this.mouseX;
        const dy = p.y - this.mouseY;
        const dist = Math.sqrt(dx*dx + dy*dy);
        if (dist < this.repelRadius) {
          const force = (this.repelRadius - dist) / this.repelRadius;
          const angle = Math.atan2(dy, dx);
          p.x += Math.cos(angle) * force * 1.5;
          p.y += Math.sin(angle) * force * 0.5;
        }
      }
    }
  }
  
  draw() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    this.ctx.fillStyle = document.body.classList.contains('dark') ? 'rgba(255, 248, 236, 0.4)' : 'rgba(120, 96, 82, 0.2)';
    
    for (let i = 0; i < this.particles.length; i++) {
      const p = this.particles[i];
      const grad = this.ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size);
      
      const smokeColor = document.body.classList.contains('dark') ? '240, 225, 200' : '150, 130, 120';
      grad.addColorStop(0, `rgba(${smokeColor}, ${p.alpha})`);
      grad.addColorStop(0.5, `rgba(${smokeColor}, ${p.alpha * 0.4})`);
      grad.addColorStop(1, `rgba(${smokeColor}, 0)`);
      
      this.ctx.beginPath();
      this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      this.ctx.fillStyle = grad;
      this.ctx.fill();
    }
  }
  
  loop() {
    if (!this.active) return;
    this.update();
    this.draw();
    requestAnimationFrame(() => this.loop());
  }
}

// ================= INITIALIZATION =================
function init() {
  $("#year").textContent = new Date().getFullYear();
  
  bindAuth();
  bindNav();
  bindTheme();
  bindMenuSearch();
  bindItemModal();
  bindLightbox();
  bindCartSettings();
  bindCheckoutModal();
  bindCarouselNav();
  initSoundscapeCustomizer();
  initRoastAccentCustomizer();
  bindDietFilters();
  bindQuiz();
  bindChatbot();
  bindAdminPortal();
  bindProfileSettings();
  bindCartDrawer();
  initBrewMasterGame();
  
  new SteamSimulator("hero-steam-canvas", ".cup-canvas-wrapper");
  new SteamSimulator("customizer-steam-canvas", ".canvas-cup-container");
  
  renderGallery();
  updateCartBadge();
  
  const activeEmail = localStorage.getItem("aroma_active_email");
  if (activeEmail) {
    const storedUser = localStorage.getItem(`aroma_user_${activeEmail}`);
    if (storedUser) {
      currentUser = JSON.parse(storedUser);
      showApp();
    } else {
      showAuth();
    }
  } else {
    showAuth();
  }
  
  const storedCart = localStorage.getItem("aroma_cart");
  if (storedCart) {
    cart = JSON.parse(storedCart);
    updateCartBadge();
  }

  // Resume active order if present
  checkActiveOrder();
}

document.addEventListener("DOMContentLoaded", init);