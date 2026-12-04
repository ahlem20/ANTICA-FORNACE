// Menu data and category colors
const menuData = {
  rosse: [
    ["Margherita", "Tomato, fior di latte, basil, olive oil", 9],
    ["Marinara", "Tomato, garlic, oregano, olive oil", 7],
    ["Diavola", "Spicy salami, tomato, mozzarella", 11],
    ["Napoletana", "Anchovies, capers, olives, tomato", 11]
  ],
  bianche: [
    ["Four Cheese", "Gorgonzola, parmigiano, fontina, mozzarella", 12],
    ["Mushroom and Truffle", "Mushrooms, truffle cream, fior di latte", 14],
    ["Prosciutto and Arugula", "Parma ham, arugula, shaved parmigiano", 13],
    ["Burrata", "Burrata, cherry tomatoes, pesto", 14]
  ],
  dolci: [
    ["Tiramisù", "Mascarpone, espresso, cocoa", 6],
    ["Panna Cotta", "Vanilla cream, berry sauce", 6],
    ["Sicilian Cannoli", "Ricotta, pistachio, candied orange", 5],
    ["Affogato", "Vanilla gelato, hot espresso", 5]
  ]
};

const categoryColors = {
  rosse: "#B3261E",
  bianche: "#F4EBDA",
  dolci: "#B8893B"
};

// Generate category dish SVG icon
function createDishIcon(category) {
  return `
    <svg width="46" height="46" viewBox="0 0 46 46" aria-hidden="true">
      <circle cx="23" cy="23" r="21" fill="#D9A55B" stroke="#B8893B"/>
      <circle cx="23" cy="23" r="16" fill="${categoryColors[category]}"/>
      <circle cx="17" cy="19" r="2.5" fill="#2F5233"/>
      <circle cx="28" cy="25" r="2.5" fill="#2F5233"/>
      <circle cx="20" cy="29" r="2.5" fill="#F4EBDA"/>
    </svg>
  `;
}

// Render menu items for a category tab
function showCategory(tabKey) {
  const container = document.getElementById('menu-cards-wrap');
  if (!container) return;

  const cardSections = tabKey === 'dolci' 
    ? [
        {
          title: 'I Dolci',
          subtitle: 'FATTI IN CASA',
          items: menuData.dolci
        },
        {
          title: 'Le Bevande',
          subtitle: 'VINI & BIRRE ARTIGIANALI',
          items: [
            ['Moretti Baffo d\'Oro', 'Crisp Italian lager 33cl', 5],
            ['Chianti Superiore DOCG', 'Tuscan red wine, glass', 6],
            ['San Pellegrino', 'Sparkling mineral water 75cl', 4],
            ['Limoncello Tradizionale', 'Sorrento lemon liqueur 4cl', 4]
          ]
        }
      ]
    : [
        {
          title: 'Le Pizze Rosse',
          subtitle: 'COTTE NEL FORNO A LEGNA',
          items: menuData.rosse
        },
        {
          title: 'Le Pizze Bianche',
          subtitle: 'SENZA POMODORO',
          items: menuData.bianche
        }
      ];

  const ovenIcon = `
    <div class="menu-card-icon" aria-hidden="true">
    
    </div>
  `;

  container.innerHTML = cardSections.map(function(card) {
    const itemsHtml = card.items.map(function(dish) {
      const isPreset = presetMenuMap && presetMenuMap[dish[0]];
      const clickAttr = isPreset ? ` data-n="${dish[0]}"` : '';
      return `
        <div class="menu-item"${clickAttr}>
          <div class="menu-item-info">
            <span class="menu-item-name">${dish[0]}</span>
            <span class="menu-item-desc">${dish[1]}</span>
          </div>
          <span class="menu-item-price">${dish[2]}</span>
        </div>
      `;
    }).join('');

    return `
      <div class="menu-vintage-card">
        <div class="menu-card-inner-border">
          ${ovenIcon}
          <h3 class="menu-card-title">${card.title}</h3>
          <div class="menu-card-subtitle">${card.subtitle}</div>
          <div class="menu-card-items">
            ${itemsHtml}
          </div>
        </div>
      </div>
    `;
  }).join('');

  document.querySelectorAll('.tab').forEach(function (tab) {
    tab.setAttribute('aria-selected', tab.dataset.t === tabKey);
  });
}

// Pizza Designer Palette Colors
const COLOR_GREEN = '#2F5233';
const COLOR_RED = '#B3261E';
const COLOR_GOLD = '#B8893B';
const COLOR_DARK = '#231F1C';
const COLOR_CREAM = '#F4EBDA';

// Ingredients list definition
// Ingredients list definition
const ingredients = [
  { id: 'pomodoro', c: 'sauce', n: 'San Marzano', g: `<circle r="22" fill="${COLOR_RED}"/><path d="M-12 -4Q0 -14 12 -4M-14 6Q0 -4 14 6" stroke="#cf5a50" stroke-width="2" fill="none"/>`, L: `<circle r="120" fill="${COLOR_RED}"/><path d="M-70 -30Q0 -80 70 -30M-85 20Q0 -40 85 20M-60 65Q0 20 60 65" stroke="#cf5a50" stroke-width="5" fill="none" opacity=".6"/>` },
  { id: 'bianca', c: 'sauce', n: 'Cream base', g: `<circle r="22" fill="#F1E3C0" stroke="${COLOR_GOLD}"/><path d="M-12 -4Q0 -14 12 -4" stroke="#fff" stroke-width="2" fill="none"/>`, L: `<circle r="120" fill="#F1E3C0"/><path d="M-70 -30Q0 -80 70 -30M-85 20Q0 -40 85 20" stroke="#fff" stroke-width="5" fill="none" opacity=".6"/>` },
  { id: 'pesto', c: 'sauce', n: 'Pesto', g: `<circle r="22" fill="#4a7a45"/><path d="M-12 -4Q0 -14 12 -4" stroke="#7fa97a" stroke-width="2" fill="none"/>`, L: `<circle r="120" fill="#4a7a45"/><path d="M-70 -30Q0 -80 70 -30M-85 20Q0 -40 85 20" stroke="#7fa97a" stroke-width="5" fill="none" opacity=".6"/>` },
  { 
    id: 'fiordilatte', 
    c: 'cheese', 
    n: 'Fior di latte', 
    k: 24, 
    g: '<ellipse rx="16" ry="12" fill="#FBF6EA" stroke="#E6D6AE"/>',
    L: `<circle r="116" fill="#FBF6EA" opacity=".88"/><circle r="112" fill="none" stroke="#F1E2BC" stroke-width="6" opacity=".5"/><ellipse cx="-35" cy="-25" rx="30" ry="22" fill="#FFFDF5" opacity=".9"/><ellipse cx="40" cy="30" rx="32" ry="24" fill="#FFFDF5" opacity=".9"/><ellipse cx="-15" cy="45" rx="28" ry="20" fill="#FFFDF5" opacity=".9"/><ellipse cx="30" cy="-40" rx="26" ry="18" fill="#FFFDF5" opacity=".9"/><circle cx="0" cy="0" r="26" fill="#FFFDF5" opacity=".95"/>` 
  },
  { 
    id: 'gorgonzola', 
    c: 'cheese', 
    n: 'Gorgonzola', 
    k: 20, 
    g: '<ellipse rx="13" ry="10" fill="#EFE2B8" stroke="#D9C58A"/><circle cx="-4" cy="-1" r="1.8" fill="#4f7d6f"/><circle cx="4" cy="3" r="1.5" fill="#4f7d6f"/><circle cx="3" cy="-4" r="1.2" fill="#4f7d6f"/>' 
  },
  { 
    id: 'parmigiano', 
    c: 'cheese', 
    n: 'Parmigiano', 
    k: 28, 
    g: '<path d="M-9 -3L9 -5L7 4L-8 5Z" fill="#F0DDA0" stroke="#D1B766"/>' 
  },
  { 
    id: 'burrata', 
    c: 'cheese', 
    n: 'Burrata', 
    k: 1, 
    fix: 1, 
    g: '<circle r="36" fill="#FFFDF5" stroke="#E6D6AE" stroke-width="2"/><ellipse cx="0" cy="6" rx="28" ry="20" fill="#FBF6EA"/><path d="M-18 -10Q0 -24 18 -10" stroke="#fff" stroke-width="4" fill="none"/><circle cx="0" cy="-24" r="5" fill="#E6D6AE"/>' 
  },
  { id: 'basilico', c: 'top', n: 'Basil', k: 14, g: `<path d="M0 -14C11 -8 11 8 0 14C-11 8 -11 -8 0 -14Z" fill="${COLOR_GREEN}"/><path d="M0 -12V12M0 -4L5 -8M0 3L6 -1M0 -4L-5 -8M0 3L-6 -1" stroke="#7fa97a" stroke-width="1.2" fill="none"/>` },
  { id: 'salame', c: 'meat', n: 'Spicy salami', k: 18, g: `<circle r="12" fill="#8f1d17" stroke="#6b130f"/><circle cx="-4" cy="-3" r="1.8" fill="${COLOR_CREAM}" opacity=".8"/><circle cx="3" cy="2" r="1.6" fill="${COLOR_CREAM}" opacity=".8"/><circle cx="-1" cy="6" r="1.2" fill="${COLOR_CREAM}" opacity=".8"/>` },
  { id: 'funghi', c: 'veg', n: 'Mushroom', k: 22, g: `<path d="M-11 0A11 10 0 0 1 11 0Z" fill="#E8D9B5" stroke="${COLOR_GOLD}"/><path d="M-4 0h8v9q-4 3-8 0z" fill="${COLOR_CREAM}" stroke="${COLOR_GOLD}"/>` },
  { id: 'olive', c: 'veg', n: 'Black olive', k: 22, g: `<circle r="6.5" fill="${COLOR_DARK}"/><circle r="2.2" fill="#D9A55B"/>` },
  { id: 'acciuga', c: 'meat', n: 'Anchovy', k: 12, g: '<path d="M-13 2Q-5 -8 3 0T13 -3" stroke="#8a4b1f" stroke-width="4.5" fill="none" stroke-linecap="round"/>' },
  { id: 'capperi', c: 'top', n: 'Capers', k: 24, g: '<circle r="3.8" fill="#4a7a45"/><circle cx="-1" cy="-1" r="1.1" fill="#9cc28f"/>' },
  { id: 'pomodorino', c: 'veg', n: 'Cherry tomato', k: 18, g: `<circle r="9" fill="${COLOR_RED}" stroke="#8f1d17"/><circle cx="-3" cy="-3" r="2.2" fill="${COLOR_CREAM}" opacity=".55"/><path d="M0 -8l2-3" stroke="${COLOR_GREEN}" stroke-width="1.5"/>` },
  { id: 'prosciutto', c: 'meat', n: 'Prosciutto', k: 14, g: '<path d="M-15 -3Q-7 -11 0 -3T15 -3L13 7Q5 14 -1 7T-13 7Z" fill="#D98C86" stroke="#B5605A"/>' },
  { id: 'rucola', c: 'veg', n: 'Arugula', k: 22, g: `<path d="M0 12V-10M0 8L-7 4M0 2L-8 -3M0 -4L-6 -8M0 8L7 4M0 2L8 -3M0 -4L6 -8" stroke="${COLOR_GREEN}" stroke-width="3" stroke-linecap="round" fill="none"/>` },
  { id: 'peperoncino', c: 'top', n: 'Chili', k: 16, g: `<path d="M-10 -4Q0 -8 10 6" stroke="${COLOR_RED}" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M-10 -4l-3-2" stroke="${COLOR_GREEN}" stroke-width="2"/>` },
  { id: 'aglio', c: 'veg', n: 'Garlic', k: 18, g: `<ellipse rx="5.5" ry="3.8" fill="${COLOR_CREAM}" stroke="${COLOR_GOLD}"/>` },
  { id: 'tartufo', c: 'top', n: 'Truffle', k: 18, g: `<circle r="8" fill="${COLOR_DARK}"/><circle r="4.8" fill="none" stroke="#7a6a58" stroke-width=".9"/>` },
  { id: 'origano', c: 'top', n: 'Oregano', k: 30, g: `<g fill="${COLOR_GREEN}"><circle cx="-6" cy="-3" r="1.5"/><circle cx="2" cy="4" r="1.3"/><circle cx="7" cy="-4" r="1.6"/><circle cx="-1" cy="-8" r="1.2"/></g>` },
  { 
    id: 'ricotta', 
    c: 'cheese', 
    n: 'Ricotta', 
    k: 16, 
    g: '<circle r="12" fill="#FFFDF5" stroke="#E6D6AE"/><circle cx="-3" cy="-2" r="3" fill="#fff"/><circle cx="4" cy="3" r="2.5" fill="#F6EFDB"/>' 
  },
  { 
    id: 'scamorza', 
    c: 'cheese', 
    n: 'Smoked scamorza', 
    k: 20, 
    g: '<ellipse rx="14" ry="10" fill="#EBC77A" stroke="#C9A04E"/><path d="M-8 -2Q0 -6 8 -2" stroke="#D9AE5E" stroke-width="2" fill="none"/>' 
  },
  { id: 'nduja', c: 'meat', n: "’Nduja", k: 14, g: '<path d="M-10 -3Q-3 -10 4 -4T12 0Q8 8 0 5T-10 3Z" fill="#C8401F" stroke="#8f1d17"/><circle cx="-2" cy="-1" r="1.5" fill="#E8793F"/>' },
  { id: 'salsiccia', c: 'meat', n: 'Sausage', k: 20, g: '<circle r="7.5" fill="#A86B45" stroke="#7a4a2c"/><circle cx="-2" cy="-2" r="1.4" fill="#E8C9A0"/><circle cx="3" cy="2" r="1.2" fill="#E8C9A0"/>' },
  { id: 'pancetta', c: 'meat', n: 'Pancetta', k: 16, g: '<rect x="-12" y="-5" width="24" height="10" rx="2" fill="#E9B7A8" stroke="#B5605A"/><path d="M-12 -1H12M-12 2.5H12" stroke="#fff" stroke-width="2" opacity=".7"/>' },
  { id: 'mortadella', c: 'meat', n: 'Mortadella', k: 14, g: '<circle r="12" fill="#E8A6A0" stroke="#B5605A"/><circle cx="-4" cy="-3" r="1.6" fill="#FBF6EA"/><circle cx="4" cy="-2" r="1.6" fill="#FBF6EA"/><circle cx="0" cy="5" r="1.6" fill="#FBF6EA"/><circle cx="6" cy="5" r="1.1" fill="#6b8f5a"/>' },
  { id: 'gamberi', c: 'meat', n: 'Prawns', k: 12, g: '<path d="M-10 4Q-12 -8 0 -9Q11 -8 9 3Q6 -2 0 -3Q-6 -2 -10 4Z" fill="#F08A63" stroke="#C4572F"/><path d="M-4 -7L-3 -2M2 -7L3 -2" stroke="#C4572F" fill="none"/>' },
  { id: 'tonno', c: 'meat', n: 'Tuna', k: 16, g: '<path d="M-9 -4L8 -6L10 4L-6 7Z" fill="#D97F6E" stroke="#A8523F"/><path d="M-4 -2L6 -3" stroke="#EDAA9C" stroke-width="1.5"/>' },
  { id: 'peperoni', c: 'veg', n: 'Bell pepper', k: 18, g: '<path d="M-12 3Q0 -10 12 3" stroke="#E0A526" stroke-width="5" fill="none" stroke-linecap="round"/>' },
  { id: 'cipolla', c: 'veg', n: 'Red onion', k: 20, g: '<circle r="9" fill="none" stroke="#B2557A" stroke-width="2.5"/><circle r="5" fill="none" stroke="#E8B8CC" stroke-width="2"/>' },
  { id: 'melanzane', c: 'veg', n: 'Aubergine', k: 16, g: '<circle r="11" fill="#E9DCC0" stroke="#4B2E5A" stroke-width="3"/><circle cx="-2" cy="-1" r=".9" fill="#8a7a5a"/><circle cx="3" cy="2" r=".9" fill="#8a7a5a"/>' },
  { id: 'zucchine', c: 'veg', n: 'Courgette', k: 18, g: `<circle r="9.5" fill="#C8DDA0" stroke="${COLOR_GREEN}" stroke-width="2.5"/><circle r="3" fill="#E7F0CC"/>` },
  { id: 'carciofi', c: 'veg', n: 'Artichoke', k: 14, g: '<path d="M0 -11C9 -6 10 4 0 11C-10 4 -9 -6 0 -11Z" fill="#8A9B5A" stroke="#4d5f2c"/><path d="M0 -9V9M-5 -2Q0 2 5 -2" stroke="#C9D69A" stroke-width="1.3" fill="none"/>' },
  { id: 'secchi', c: 'veg', n: 'Sun-dried tomato', k: 16, g: '<path d="M-10 0Q-8 -9 2 -8Q11 -5 8 4Q2 9 -7 6Z" fill="#8f1d17" stroke="#5e0f0b"/><path d="M-4 -2Q0 -5 4 -1" stroke="#c4574f" fill="none"/>' },
  { id: 'patate', c: 'veg', n: 'Potato', k: 18, g: `<ellipse rx="11" ry="8" fill="#F1D88A" stroke="${COLOR_GOLD}"/><circle cx="-3" cy="-1" r="1" fill="${COLOR_GOLD}"/><circle cx="4" cy="2" r="1" fill="${COLOR_GOLD}"/>` },
  { id: 'spinaci', c: 'veg', n: 'Spinach', k: 16, g: '<path d="M0 12C-12 6 -12 -8 0 -12C12 -8 12 6 0 12Z" fill="#1F4A26"/><path d="M0 -10V10" stroke="#5a8a56" stroke-width="1.2"/>' },
  { id: 'fichi', c: 'veg', n: 'Fig', k: 12, g: '<path d="M0 -10C10 -9 11 6 0 10C-11 6 -10 -9 0 -10Z" fill="#6B3A5B" stroke="#3d1f33"/><path d="M-4 -2Q0 2 4 -2" stroke="#E7A1B8" stroke-width="2" fill="none"/>' },
  { id: 'uovo', c: 'veg', n: 'Egg', k: 1, fix: 1, g: '<circle r="22" fill="#FBF6EA" stroke="#E6D6AE" stroke-width="1.5"/><circle r="10" fill="#F2B21F" stroke="#D18F0A"/><circle cx="-3" cy="-3" r="2.8" fill="#FFE08A"/>' },
  { id: 'pinoli', c: 'top', n: 'Pine nuts', k: 22, g: `<g fill="#F3E0B0" stroke="${COLOR_GOLD}" stroke-width=".6"><ellipse cx="-5" cy="3" rx="3" ry="1.6" transform="rotate(-30 -5 3)"/><ellipse cx="1" cy="-3" rx="3" ry="1.6" transform="rotate(30 1 -3)"/><ellipse cx="6" cy="3" rx="3" ry="1.6"/></g>` },
  { id: 'pistacchio', c: 'top', n: 'Pistachio', k: 24, g: '<g fill="#8fb04e"><circle cx="-5" cy="-2" r="2.2"/><circle cx="2" cy="3" r="2"/><circle cx="6" cy="-3" r="2.3"/><circle cx="-1" cy="-7" r="1.8"/></g>' },
  { id: 'noci', c: 'top', n: 'Walnut', k: 16, g: '<path d="M-8 0Q-6 -8 0 -6Q6 -9 8 -1Q4 7 -2 5Q-6 7 -8 0Z" fill="#B58B5A" stroke="#7a5630"/>' },
  { id: 'miele', c: 'top', n: 'Hot honey', k: 8, g: '<path d="M-15 2Q-8 -6 0 2T15 2" stroke="#E69A2B" stroke-width="2.6" fill="none" opacity=".9" stroke-linecap="round"/>' },
  { id: 'pepe', c: 'top', n: 'Black pepper', k: 28, g: '<g fill="#231F1C"><circle cx="-6" cy="-3" r="1"/><circle cx="1" cy="4" r="1.1"/><circle cx="7" cy="-2" r="1"/><circle cx="-2" cy="-8" r="1"/></g>' },
  { id: 'olio', c: 'top', n: 'Olive oil', k: 8, g: '<path d="M-15 0Q-8 -8 0 0T15 0" stroke="#E8C65A" stroke-width="2.2" fill="none" opacity=".85" stroke-linecap="round"/>' }
];

// Pizza presets
const presets = {
  Margherita: ['pomodoro', 'fiordilatte', 'basilico', 'olio'],
  Marinara: ['pomodoro', 'aglio', 'origano', 'olio'],
  Diavola: ['pomodoro', 'fiordilatte', 'salame', 'peperoncino'],
  'Quattro formaggi': ['bianca', 'fiordilatte', 'gorgonzola', 'parmigiano', 'basilico'],
  Burrata: ['pomodoro', 'burrata', 'pomodorino', 'basilico'],
  'Prosciutto e rucola': ['bianca', 'fiordilatte', 'prosciutto', 'rucola', 'parmigiano'],
  Capricciosa: ['pomodoro', 'fiordilatte', 'funghi', 'carciofi', 'prosciutto', 'olive'],
  Ortolana: ['pomodoro', 'fiordilatte', 'melanzane', 'zucchine', 'peperoni', 'basilico']
};

// Preset mapping for menu dish links
const presetMenuMap = {
  Margherita: presets.Margherita,
  Marinara: presets.Marinara,
  Diavola: presets.Diavola,
  Napoletana: ['pomodoro', 'fiordilatte', 'acciuga', 'capperi', 'olive'],
  'Four Cheese': presets['Quattro formaggi'],
  'Mushroom and Truffle': ['bianca', 'fiordilatte', 'funghi', 'tartufo'],
  'Prosciutto and Arugula': presets['Prosciutto e rucola'],
  Burrata: presets.Burrata
};

// Active selection state
let selectedIngredients = {};
let updateCategoryBadges = null;

// Deterministic pseudorandom helper
function createRandom(seed) {
  let h = 1779033703 ^ seed.length;
  for (let i = 0; i < seed.length; i++) {
    h = Math.imul(h ^ seed.charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }
  return function () {
    h = Math.imul(h ^ (h >>> 16), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    h ^= h >>> 16;
    return (h >>> 0) / 4294967296;
  };
}

// Generate pizza crust SVG
function buildCrustSVG() {
  const rnd = createRandom('crust');
  let svg = '<circle r="147" fill="#000" opacity=".12"/>' +
    `<circle r="140" fill="#D9A55B" stroke="${COLOR_GOLD}" stroke-width="3"/>` +
    '<circle r="128" fill="none" stroke="#E8C07E" stroke-width="9"/>';

  for (let i = 0; i < 26; i++) {
    const angle = rnd() * 6.283;
    const distance = 124 + rnd() * 12;
    svg += `<circle cx="${(Math.cos(angle) * distance).toFixed(1)}" cy="${(Math.sin(angle) * distance).toFixed(1)}" r="${(2 + rnd() * 3.5).toFixed(1)}" fill="#8a4b1f" opacity=".55"/>`;
  }
  return svg + '<circle r="120" fill="#E8C07E"/>';
}

const CRUST_SVG = buildCrustSVG();

// Scatter toppings across pizza with natural, even distribution
function scatterIngredient(item) {
  if (item.fix) return `<g>${item.g}</g>`;
  const rnd = createRandom(item.id);
  let svg = '';
  const count = item.k;

  // Use golden ratio spiral (Fermat's spiral) for beautiful, uniform distribution across the entire pizza
  const maxRadius = (item.c === 'cheese' ? 104 : 100);
  const goldenAngle = 2.39996323; // radians (~137.5 degrees)

  for (let i = 0; i < count; i++) {
    // Fraction from center (0 to 1) with slight jitter
    const rFraction = Math.sqrt((i + 0.5) / count);
    const radius = Math.min(106, Math.max(8, rFraction * maxRadius + (rnd() - 0.5) * 12));
    const angle = i * goldenAngle + (rnd() - 0.5) * 0.45;

    const x = (Math.cos(angle) * radius).toFixed(1);
    const y = (Math.sin(angle) * radius).toFixed(1);
    const rot = Math.round(rnd() * 360);
    const scale = (0.88 + rnd() * 0.28).toFixed(2);

    svg += `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${scale})">${item.g}</g>`;
  }
  return svg;
}

// Layer order for culinary logic (sauce -> cheese -> meat & veg -> finishes & herbs)
const layerOrder = { sauce: 1, cheese: 2, meat: 3, veg: 3, top: 4 };

// Render the interactive pizza SVG and calculate price
function drawPizza() {
  let svgContent = CRUST_SVG;
  const labels = [];
  let total = 7;

  // Sort ingredients according to layer hierarchy
  const activeItems = ingredients
    .filter(item => selectedIngredients[item.id])
    .sort((a, b) => (layerOrder[a.c] || 3) - (layerOrder[b.c] || 3));

  activeItems.forEach(function (item) {
    total += item.c === 'sauce' ? 0 : (item.c === 'cheese' ? 1.5 : 1);
    svgContent += item.L ? item.L : scatterIngredient(item);
    labels.push(item.n);
  });

  const pizzaEl = document.getElementById('pz');
  const listEl = document.getElementById('list');
  const totalEl = document.getElementById('tot');

  if (pizzaEl) pizzaEl.innerHTML = svgContent;
  if (listEl) listEl.textContent = labels.length ? labels.join(' · ') : 'Dough only — pick your components';
  if (totalEl) totalEl.textContent = '€' + total.toFixed(2).replace('.00', '');

  document.querySelectorAll('.ing').forEach(function (btn) {
    btn.setAttribute('aria-pressed', !!selectedIngredients[btn.dataset.id]);
  });

  if (typeof updateCategoryBadges === 'function') {
    updateCategoryBadges();
  }
}

// Toggle ingredient on/off
function toggleIngredient(id) {
  const item = ingredients.find(x => x.id === id);
  if (!item) return;

  if (item.c === 'sauce') {
    const wasSelected = selectedIngredients[id];
    ingredients.forEach(x => {
      if (x.c === 'sauce') delete selectedIngredients[x.id];
    });
    if (!wasSelected) selectedIngredients[id] = 1;
  } else {
    if (selectedIngredients[id]) {
      delete selectedIngredients[id];
    } else {
      selectedIngredients[id] = 1;
    }
  }
  drawPizza();
}

// Set selected preset
function applyPreset(presetName) {
  selectedIngredients = {};
  if (presets[presetName]) {
    presets[presetName].forEach(i => { selectedIngredients[i] = 1; });
  }
  drawPizza();
}

// Clear all toppings
function clearPizza() {
  selectedIngredients = {};
  drawPizza();
}

// Initialize application and event listeners
document.addEventListener('DOMContentLoaded', function () {
  // Menu Tabs
  document.querySelectorAll('.tab').forEach(function (tab) {
    tab.addEventListener('click', function () {
      showCategory(tab.dataset.t);
    });
  });
  showCategory('rosse');

  // Reservation form
  const reserveBtn = document.getElementById('b');
  const confirmMsg = document.getElementById('ok');
  if (reserveBtn && confirmMsg) {
    reserveBtn.addEventListener('click', function () {
      confirmMsg.style.display = 'block';
    });
  }

  // Render Ingredient Sections in Compose Studio with Category Tabs
  const categoryHeaders = {
    sauce: { title: 'The Sauces', tab: 'Sauces', desc: 'One base per pizza.' },
    cheese: { title: 'The Cheeses', tab: 'Cheeses', desc: 'Melted, crumbled or shaved.' },
    meat: { title: 'Cured Meats & Seafood', tab: 'Meats & Seafood', desc: 'From the salumeria and the bay of Naples.' },
    veg: { title: 'Vegetables & Extras', tab: 'Vegetables', desc: 'Fresh from the market.' },
    top: { title: 'Herbs & Finishes', tab: 'Finishes', desc: 'The last touch before the fire.' }
  };

  const categories = ['sauce', 'cheese', 'meat', 'veg', 'top'];
  let activeComposeCategory = 'sauce';

  function renderComposeStudio() {
    const libContainer = document.getElementById('lib');
    if (!libContainer) return;

    // Tabs header
    let html = '<div class="compose-tabs" role="tablist">';
    categories.forEach(function (cat) {
      const isSelected = cat === activeComposeCategory;
      // Count how many items in this category are currently selected
      const selectedCount = ingredients.filter(x => x.c === cat && selectedIngredients[x.id]).length;
      const countBadge = selectedCount > 0 ? `<span class="cat-badge">${selectedCount}</span>` : '';
      html += `
        <button class="compose-tab" role="tab" aria-selected="${isSelected}" data-cat="${cat}">
          ${categoryHeaders[cat].tab}${countBadge}
        </button>
      `;
    });
    html += '</div>';

    // Content container for categories
    html += '<div class="compose-content-wrap">';
    categories.forEach(function (cat) {
      const isActive = cat === activeComposeCategory;
      html += `
        <div class="compose-panel ${isActive ? 'is-active' : ''}" id="cmp-panel-${cat}" role="tabpanel">
          <div class="sec-header">
            <h3>${categoryHeaders[cat].title}</h3>
            <p>${categoryHeaders[cat].desc}</p>
          </div>
          <div class="cg">
      `;
      ingredients.filter(x => x.c === cat).forEach(function (x) {
        const isPressed = !!selectedIngredients[x.id];
        html += `
          <button class="ing" data-id="${x.id}" aria-pressed="${isPressed}">
            <svg viewBox="-26 -26 52 52" aria-hidden="true">${x.g}</svg>
            <b>${x.n}</b>
            <small>${cat === 'sauce' || cat === 'cheese' ? cat : 'topping'}</small>
          </button>
        `;
      });
      html += `
          </div>
        </div>
      `;
    });
    html += '</div>';

    libContainer.innerHTML = html;

    // Attach tab click listeners
    libContainer.querySelectorAll('.compose-tab').forEach(function (tabBtn) {
      tabBtn.addEventListener('click', function () {
        activeComposeCategory = tabBtn.dataset.cat;
        renderComposeStudio();
      });
    });

    // Attach ingredient click listeners
    libContainer.querySelectorAll('.ing').forEach(function (btn) {
      btn.addEventListener('click', function () {
        toggleIngredient(btn.dataset.id);
      });
    });
  }

  updateCategoryBadges = function () {
    categories.forEach(function (cat) {
      const tabBtn = document.querySelector(`.compose-tab[data-cat="${cat}"]`);
      if (tabBtn) {
        const selectedCount = ingredients.filter(x => x.c === cat && selectedIngredients[x.id]).length;
        const countBadge = selectedCount > 0 ? `<span class="cat-badge">${selectedCount}</span>` : '';
        tabBtn.innerHTML = `${categoryHeaders[cat].tab}${countBadge}`;
      }
    });
  };

  renderComposeStudio();

  // Clear button listener
  const clearBtn = document.getElementById('clr');
  if (clearBtn) clearBtn.addEventListener('click', clearPizza);

  // Order modal handlers
  const orderBtn = document.getElementById('order-btn');
  const orderModal = document.getElementById('order-modal');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const modalToppingsList = document.getElementById('modal-toppings-list');
  const modalTotalPrice = document.getElementById('modal-total-price');
  const confirmOrderBtn = document.getElementById('confirm-order-btn');
  const orderSuccessMsg = document.getElementById('order-success-msg');

  if (orderBtn && orderModal) {
    orderBtn.addEventListener('click', function () {
      const currentToppings = document.getElementById('list') ? document.getElementById('list').textContent : '';
      const currentPrice = document.getElementById('tot') ? document.getElementById('tot').textContent : '€7';

      if (modalToppingsList) modalToppingsList.textContent = currentToppings;
      if (modalTotalPrice) modalTotalPrice.textContent = currentPrice;
      if (orderSuccessMsg) orderSuccessMsg.style.display = 'none';

      orderModal.classList.add('is-open');
      orderModal.setAttribute('aria-hidden', 'false');
    });

    if (modalCloseBtn) {
      modalCloseBtn.addEventListener('click', function () {
        orderModal.classList.remove('is-open');
        orderModal.setAttribute('aria-hidden', 'true');
      });
    }

    orderModal.addEventListener('click', function (e) {
      if (e.target === orderModal) {
        orderModal.classList.remove('is-open');
        orderModal.setAttribute('aria-hidden', 'true');
      }
    });

    if (confirmOrderBtn && orderSuccessMsg) {
      confirmOrderBtn.addEventListener('click', function () {
        orderSuccessMsg.style.display = 'block';
        setTimeout(function () {
          orderModal.classList.remove('is-open');
          orderModal.setAttribute('aria-hidden', 'true');
        }, 2600);
      });
    }
  }

  // Preset quick starters on compose page
  document.querySelectorAll('.preset-pill').forEach(function (pill) {
    pill.addEventListener('click', function () {
      const presetName = pill.dataset.preset;
      if (presetName && presets[presetName]) {
        applyPreset(presetName);
        document.querySelectorAll('.preset-pill').forEach(p => p.classList.remove('is-active'));
        pill.classList.add('is-active');
      }
    });
  });

  // Check URL parameters for preset selection (e.g. from menu clicks)
  const hasStage = document.getElementById('pz');
  if (hasStage) {
    const urlParams = new URLSearchParams(window.location.search);
    const initialPreset = urlParams.get('preset');
    if (initialPreset && presets[initialPreset]) {
      applyPreset(initialPreset);
      const activePill = document.querySelector(`.preset-pill[data-preset="${initialPreset}"]`);
      if (activePill) activePill.classList.add('is-active');
    } else {
      applyPreset('Margherita');
      const defaultPill = document.querySelector('.preset-pill[data-preset="Margherita"]');
      if (defaultPill) defaultPill.classList.add('is-active');
    }
  }

  // Menu dish click handling
  const menuContainer = document.getElementById('menu-cards-wrap') || document.getElementById('dishes');
  if (menuContainer) {
    menuContainer.addEventListener('click', function (e) {
      const dishEl = e.target.closest('[data-n]');
      if (!dishEl || !presetMenuMap[dishEl.dataset.n]) return;

      if (hasStage) {
        selectedIngredients = {};
        presetMenuMap[dishEl.dataset.n].forEach(function (i) {
          selectedIngredients[i] = 1;
        });
        drawPizza();

        const composeSection = document.getElementById('compose');
        if (composeSection) {
          composeSection.scrollIntoView({ behavior: 'smooth' });
        }
      } else {
        // From landing page: redirect to dedicated compose studio with preset
        window.location.href = 'compose.html?preset=' + encodeURIComponent(dishEl.dataset.n);
      }
    });
  }

  // Initialize Logo Animation Intro
  initSplashIntro();
});

// Intro Splash Screen Controller
function initSplashIntro() {
  const splash = document.getElementById('splash-screen');
  const svg = document.getElementById('intro-logo');
  const tp = document.getElementById('splash-tp');
  const replayBtn = document.getElementById('replay-intro-btn');

  if (!splash || !svg || !tp) return;

  const NS = 'http://www.w3.org/2000/svg';
  let autoDismissTimer = null;

  // Build letters along arc path with fast, snappy timing
  function setupLetters() {
    tp.innerHTML = '';
    'ANTICA FORNACE'.split('').forEach(function (ch, i) {
      const s = document.createElementNS(NS, 'tspan');
      s.setAttribute('class', 'l');
      s.textContent = ch === ' ' ? '\u00A0' : ch;
      s.style.animationDelay = (1.6 + i * 0.04) + 's';
      tp.appendChild(s);
    });
  }

  function dismissIntro() {
    if (autoDismissTimer) {
      clearTimeout(autoDismissTimer);
      autoDismissTimer = null;
    }
    splash.classList.add('is-hidden');
    document.body.classList.remove('intro-active');

    setTimeout(function () {
      if (splash.classList.contains('is-hidden')) {
        splash.style.display = 'none';
      }
    }, 700);
  }

  function playIntro() {
    document.body.classList.add('intro-active');
    splash.style.display = 'flex';
    void splash.offsetHeight; // Force reflow
    splash.classList.remove('is-hidden');

    setupLetters();
    svg.classList.remove('play');
    void svg.getBoundingClientRect(); // Trigger layout to restart keyframes
    svg.classList.add('play');

    if (autoDismissTimer) clearTimeout(autoDismissTimer);
    autoDismissTimer = setTimeout(function () {
      dismissIntro();
    }, 3300);
  }

  // Clicking anywhere on splash overlay dismisses early
  splash.addEventListener('click', function () {
    dismissIntro();
  });

  // Replay button in footer
  if (replayBtn) {
    replayBtn.addEventListener('click', function (e) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'instant' });
      playIntro();
    });
  }

  // Play animation initially
  playIntro();
}
