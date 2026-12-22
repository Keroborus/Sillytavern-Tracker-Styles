// Tracker Styles: a companion to Tracker Enhanced (SillyTavern-Tracker).
// Restyles the tracker drawn above each message when its template uses the
// trk-* classes: the top line, the fold button, the cards inside and the
// divider after it. Moved out of Asgard Rail (now Yggdrasil) so it works with any
// theme; with Yggdrasil on, unset colours follow its look.
//
// It only adds classes on <html>, one <style> element and, on trackers, the
// fold button's text and open state. Switching the style to Off removes it all.

const MODULE = 'trackerStyles';
const VERSION = '1.23.6';

// ------------------------------------------------------------ options ---
const COLOURS = {
    top: [['Accent', 'Labels, icons and edges'], ['Ink', 'Text'], ['Fill', 'Background'], ['Line', 'Borders and rules'], ['Label', 'The Time, Location… labels']],
    fold: [['Accent', 'Arrows and edges'], ['Ink', 'Text'], ['Fill', 'Background'], ['Line', 'Borders and rules'], ['Label', 'The button\'s words']],
    cards: [['Accent', 'Edges and rules'], ['Ink', 'Text'], ['Fill', 'Card background'], ['Line', 'Borders and rules'], ['Label', 'Grooming, Outfit… labels'], ['Name', 'Character names']],
};
const COLOUR_KEYS = Object.entries(COLOURS).flatMap(([part, list]) => list.map(([k]) => part + k));

const DEFAULTS = {
    v: 1,
    style: 'chips', top: 'chips', fold: 'chips', cards: 'chips',
    size: 86, accent: '', labels: false, icons: true,
    present: true, npcs: true, foldWords: '', foldOpen: false, cardMin: 230,
    ...Object.fromEntries(COLOUR_KEYS.map(k => [k, ''])),
    hr: 'hide', hrGlyph: '✦', hrColor: '', hrWidth: 100, hrSpace: .6, hrThick: 1, hrSize: 1,
    hrAbove: .6, hrBelow: .6,
    // space above and below each part, in lines ('' = the style's own)
    topAbove: '', topBelow: '', foldAbove: '', foldBelow: '', cardsAbove: '', cardsBelow: '',
    // 1.4: the scene banner above the chat
    banner: false, bannerMode: 'banner', dockSide: 'right', dockWidth: 360, dockOver: true, timelineCount: 6, bannerLook: 'style', bannerMsgs: 'strip', bannerNpcs: 'full', bannerMarks: true, bannerGlow: true, bannerChange: '',
    // 1.7: the dock's tiles design and the weather layer
    // 1.10: thoughts everywhere (behind a button), and portraits from the card's gallery
    thoughts: 'button', portraits: {}, portraitFolder: 'Tracker Portraits',
    dockLook: 'cast', colWidth: 36, ptTime: 'dial', ptAfterPick: 'stays', ptWidth: 440, scTiles: 'own', scWxIcons: 'fill', scThought: '', scDots: 'one', scDot: '', scHurt: '', scMinor: '', colCast: 'portraits', colDetails: 'below', colSize: 'm', weatherFx: 'subtle', weatherIndoor: 'faint', weatherMotion: 'system', weatherTint: true,
};
const SPACING = {
    topAbove: ['html.tks-on .mes_tracker .tracker_default_mes_template > :is(.trk-pills, .trk-present):first-child', 'margin-top'],
    topBelow: ['html.tks-on .mes_tracker .tracker_default_mes_template > details', 'margin-top'],
    foldAbove: ['html.tks-on .mes_tracker details > summary', 'margin-top'],
    foldBelow: ['html.tks-on .mes_tracker details > summary', 'margin-bottom'],
    cardsAbove: ['html.tks-on .mes_tracker .mes_tracker_characters', 'margin-top'],
    cardsBelow: ['html.tks-on .mes_tracker .mes_tracker_characters', 'margin-bottom'],
};
const PRESETS = {
    ledger: { top: 'ledger', fold: 'ledger', cards: 'ledger', labels: true, icons: false },
    chips: { top: 'chips', fold: 'chips', cards: 'chips', labels: false, icons: true },
    banner: { top: 'banner', fold: 'banner', cards: 'banner', labels: true, icons: false },
    minimal: { top: 'plain', fold: 'link', cards: 'compact', labels: true, icons: false },
    framed: { top: 'tiles', fold: 'centered', cards: 'framed', labels: true, icons: false },
    bold: { top: 'tags', fold: 'bar', cards: 'stacked', labels: false, icons: true },
    scroll: { top: 'scroll', fold: 'scroll', cards: 'scroll', labels: true, icons: false },
    terminal: { top: 'terminal', fold: 'terminal', cards: 'terminal', labels: true, icons: false },
    frost: { top: 'frost', fold: 'frost', cards: 'frost', labels: false, icons: true },
    story: { top: 'story', fold: 'story', cards: 'story', labels: false, icons: false },
    table: { top: 'table', fold: 'table', cards: 'table', labels: true, icons: false },
    timeline: { top: 'timeline', fold: 'timeline', cards: 'timeline', labels: true, icons: true },
    ticker: { top: 'ticker', fold: 'ticker', cards: 'ticker', labels: false, icons: true },
    dossier: { top: 'dossier', fold: 'dossier', cards: 'dossier', labels: true, icons: false },
    hud: { top: 'hud', fold: 'hud', cards: 'hud', labels: true, icons: true },
    index: { top: 'index', fold: 'index', cards: 'index', labels: true, icons: false },
    neon: { top: 'neon', fold: 'neon', cards: 'neon', labels: true, icons: true },
};
const STYLES = [
    ['off', 'Off: leave the tracker as it is'],
    ['ledger', 'Ledger: a quiet labelled line and ruled cards'],
    ['chips', 'Chips: icon chips and soft cards'],
    ['banner', 'Banner: a status strip in the theme\'s colours'],
    ['minimal', 'Minimal: plain text, a link and a compact list'],
    ['framed', 'Framed: tiles, a centred label and framed cards'],
    ['bold', 'Bold: solid tags, a bar and stacked cards'],
    ['scroll', 'Scroll: aged paper, a serif line and a wax seal'],
    ['terminal', 'Terminal: monospace readouts and a blinking prompt'],
    ['frost', 'Frost: soft see-through pills and rounded cards'],
    ['story', 'Storybook: the line reads as a sentence, cards as notes'],
    ['table', 'Table: characters as columns, fields lined up in rows'],
    ['timeline', 'Timeline: a track with stops, cards on a rail'],
    ['ticker', 'Ticker: one slim line, the button at its end'],
    ['dossier', 'Dossier: typewriter, stamped labels, a folder tab'],
    ['hud', 'Game HUD: stat boxes, name plates and slots'],
    ['index', 'Index cards: cream ruled cards held by pins'],
    ['neon', 'Neon: dark tiles with a glowing edge'],
    ['mix', 'Mixed: each part set below'],
];
const PARTS = {
    top: [
        ['ledger', 'Ledger: a labelled line with a rule'],
        ['chips', 'Chips: filled rounded chips'],
        ['outline', 'Outline: rounded chips, no fill'],
        ['banner', 'Banner: a joined strip'],
        ['tiles', 'Tiles: separate boxes, label over value'],
        ['plain', 'Plain: one line of text with dots between'],
        ['tags', 'Tags: solid accent tags'],
        ['scroll', 'Scroll: a centred serif line with stars between'],
        ['terminal', 'Terminal: a monospace readout'],
        ['frost', 'Frost: soft see-through pills'],
        ['story', 'Storybook: a sentence in small capitals'],
        ['table', 'Table: labels over values in a ruled table'],
        ['timeline', 'Timeline: a track with a stop for each'],
        ['ticker', 'Ticker: one slim line, the button at its end'],
        ['dossier', 'Dossier: typewriter text, stamped labels'],
        ['hud', 'Game HUD: angled stat boxes'],
        ['index', 'Index card: a cream strip with a red rule'],
        ['neon', 'Neon: glowing tiles'],
    ],
    fold: [
        ['ledger', 'Ledger: a small-caps label'],
        ['chips', 'Chips: a rounded button'],
        ['banner', 'Banner: a label with a rule to the edge'],
        ['bar', 'Bar: a full-width bar, arrow on the right'],
        ['centered', 'Centred: the label between two rules'],
        ['link', 'Link: underlined accent text'],
        ['scroll', 'Scroll: a wax seal and small capitals'],
        ['terminal', 'Terminal: a prompt with a blinking cursor'],
        ['frost', 'Frost: a soft pill'],
        ['story', 'Storybook: the label between two fleurons'],
        ['table', 'Table: a header bar over the table'],
        ['timeline', 'Timeline: a round stop at the start of a line'],
        ['ticker', 'Ticker: small text with an arrow'],
        ['dossier', 'Dossier: a manila folder tab'],
        ['hud', 'Game HUD: an angled accent button'],
        ['index', 'Index card: a pinned cream tab'],
        ['neon', 'Neon: a glowing pill'],
    ],
    cards: [
        ['ledger', 'Ledger: ruled, no boxes'],
        ['chips', 'Chips: soft cards with an accent edge'],
        ['banner', 'Banner: cards with a header band'],
        ['outline', 'Outline: drawn cards, no fill'],
        ['stacked', 'Stacked: each label over its value'],
        ['compact', 'Compact: one dense list'],
        ['framed', 'Framed: double rules, name centred'],
        ['scroll', 'Scroll: aged paper cards'],
        ['terminal', 'Terminal: readout panels with an accent edge'],
        ['frost', 'Frost: rounded see-through cards'],
        ['story', 'Storybook: character notes, no boxes'],
        ['table', 'Table: characters as columns, fields as rows'],
        ['timeline', 'Timeline: cards hanging off a rail'],
        ['ticker', 'Ticker: one line per character'],
        ['dossier', 'Dossier: typed sheets with a paper clip'],
        ['hud', 'Game HUD: name plates and field slots'],
        ['index', 'Index cards: ruled, pinned, slightly askew'],
        ['neon', 'Neon: glowing cards'],
    ],
};
const PART_KEYS = Object.fromEntries(Object.entries(PARTS).map(([p, list]) => [p, list.map(([k]) => k)]));
const DIVIDERS = [
    ['hide', 'Hidden'],
    ['line', 'Single line'],
    ['double', 'Double line'],
    ['fade', 'Line that fades at the ends'],
    ['ornament', 'Line with an ornament'],
    ['glyphs', 'Three ornaments, no line'],
    ['fadeornament', 'Fading line with an ornament'],
    ['dashed', 'Dashed line'],
    ['dotted', 'Dotted line'],
    ['wave', 'Wavy line'],
    ['taper', 'Tapered line, thick in the middle'],
    ['stub', 'A short bar in the middle'],
    ['space', 'Blank space only'],
];
const GLYPHS = ['✦', '❦', '◆', '⚜', '❖', '✧', '~', 'feather', 'moon', 'star', 'crown'];
const UNITS = { dockWidth: 'px', colWidth: '% of the window', size: '%', cardMin: 'px', hrWidth: '%', hrThick: 'px', hrSpace: '', hrSize: 'em', hrAbove: ' lines', hrBelow: ' lines', ...Object.fromEntries(Object.keys(SPACING).map(k => [k, ' lines'])) };

const ALL_CLASSES = [
    'tks-on', 'tks-nolabels', 'tks-icons', 'tks-nopresent', 'tks-nonpcs',
    'tks-sc-dots-one', 'tks-sc-dots-off', 'tks-sc-tiles-theme',
    'tks-bn', 'tks-bn-glow', 'tks-bn-msg-strip', 'tks-bn-msg-stripall', 'tks-bn-msg-latest', 'tks-bn-msg-none', 'tks-bn-msg-all',
    ...Object.entries(PART_KEYS).flatMap(([part, list]) => list.map(s => `tks-${part}-${s}`)),
];

// ------------------------------------------------------------ helpers ---
const ctx = () => SillyTavern.getContext();
const esc = t => String(t ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const okColor = v => (/^(#[0-9a-f]{3,8}|(rgb|hsl)a?\([\d\s.,%/-]+\))$/i.test(String(v ?? '').trim()) ? String(v).trim() : null);
const num = (v, lo, hi, d) => { const n = Number(v); return Math.max(lo, Math.min(hi, Number.isFinite(n) ? n : d)); };

function settings() {
    const es = ctx().extensionSettings;
    if (!es[MODULE]) {
        es[MODULE] = { ...DEFAULTS, ...importFromAsgard(false) };
        ctx().saveSettingsDebounced();
    }
    const s = es[MODULE];
    // 1.3: the divider's one "space around it" became space above and below
    if (s.hrAbove === undefined && s.hrSpace !== undefined) { s.hrAbove = s.hrSpace; s.hrBelow = s.hrSpace; }
    for (const [k, v] of Object.entries(DEFAULTS)) if (s[k] === undefined) s[k] = v;
    if (s.hr === 'scene') s.hr = 'line';   // Asgard Rail's "same as the scene breaks" needs that theme
    // 1.9: the tiles dock moves to the new cast design once; tiles stays available in the settings
    if (!s.castLookSet) { if (s.dockLook === 'tiles') s.dockLook = 'cast'; s.castLookSet = true; ctx().saveSettingsDebounced(); }
    return s;
}
const save = () => ctx().saveSettingsDebounced();

// Asgard Rail kept these settings per profile. Take the profile you changed the most
// (or a named one). withColours=false keeps your theme's colours instead of that look's.
function asgardProfiles() {
    // Yggdrasil is Asgard Rail's new name; either may hold the old profiles
    const es = ctx().extensionSettings || {};
    const profiles = es.yggdrasil?.profiles || es.asgardRail?.profiles || {};
    return Object.entries(profiles).filter(([, p]) => p?.tracker).map(([id, p]) => ({ id, name: p.name || id, tracker: p.tracker }));
}
function changedCount(tk) { return Object.keys(DEFAULTS).filter(k => k !== 'v' && tk[k] !== undefined && tk[k] !== DEFAULTS[k]).length; }
function importFromAsgard(withColours, id = null) {
    const list = asgardProfiles();
    if (!list.length) return {};
    const pick = id ? list.find(p => p.id === id) : list.slice().sort((a, b) => changedCount(b.tracker) - changedCount(a.tracker))[0];
    if (!pick) return {};
    const out = {};
    for (const k of Object.keys(DEFAULTS)) {
        if (k === 'v' || pick.tracker[k] === undefined) continue;
        const colour = COLOUR_KEYS.includes(k) || k === 'accent' || k === 'hrColor';
        if (colour && !withColours) continue;
        out[k] = pick.tracker[k];
    }
    if (out.hr === 'scene') out.hr = 'line';
    return out;
}

// ---------------------------------------------------------- pop-out window ---
// The settings in a floating, movable, resizable window (like Yggdrasil's).
// The settings themselves move into it and back, so nothing is rebuilt.
const FLOAT_KEY = 'tks-float-pos';
const isNarrow = () => window.matchMedia('(max-width: 1000px)').matches;

function openFloat() {
    if (document.getElementById('tks-float')) return;
    const body = document.getElementById('tks-body');
    if (!body) return;
    const box = document.createElement('div');
    box.id = 'tks-float';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-label', 'Tracker Styles settings');
    box.innerHTML = '<div class="tks-float-head"><i class="fa-solid fa-layer-group"></i><b>Tracker Styles</b><div class="tks-float-close fa-solid fa-arrow-right-to-bracket" title="Put back in the Extensions panel"></div></div><div class="tks-float-body"></div>';
    box.querySelector('.tks-float-body').appendChild(body);
    document.body.appendChild(box);
    let pos = null;
    try { pos = JSON.parse(localStorage.getItem(FLOAT_KEY) || 'null'); } catch { /* storage unavailable */ }
    if (pos && !isNarrow()) {
        box.style.width = Math.min(pos.width, innerWidth - 16) + 'px';
        box.style.height = Math.min(pos.height, innerHeight - 16) + 'px';
        box.style.left = Math.max(0, Math.min(pos.left, innerWidth - 120)) + 'px';
        box.style.top = Math.max(0, Math.min(pos.top, innerHeight - 60)) + 'px';
    }
    const remember = () => { try { localStorage.setItem(FLOAT_KEY, JSON.stringify({ left: box.offsetLeft, top: box.offsetTop, width: box.offsetWidth, height: box.offsetHeight })); } catch { /* storage unavailable */ } };
    $('#tks-float-note').prop('hidden', false);
    box.querySelector('.tks-float-close').addEventListener('click', closeFloat);
    // SillyTavern closes its menus on a press outside them; this window counts as inside
    for (const ev of ['mousedown', 'touchstart']) box.addEventListener(ev, e => e.stopPropagation());
    // drag by the title bar
    const head = box.querySelector('.tks-float-head');
    head.addEventListener('pointerdown', e => {
        if (e.target.closest('.tks-float-close') || isNarrow()) return;
        const sx = e.clientX - box.offsetLeft, sy = e.clientY - box.offsetTop;
        head.setPointerCapture(e.pointerId);
        const move = ev => {
            box.style.left = Math.max(0, Math.min(ev.clientX - sx, innerWidth - 120)) + 'px';
            box.style.top = Math.max(0, Math.min(ev.clientY - sy, innerHeight - 40)) + 'px';
        };
        const up = () => { head.removeEventListener('pointermove', move); head.removeEventListener('pointerup', up); remember(); };
        head.addEventListener('pointermove', move);
        head.addEventListener('pointerup', up);
    });
    new ResizeObserver(remember).observe(box);
}

// An entry in SillyTavern's wand menu that opens the floating window
function addWandEntry() {
    const menu = document.getElementById('extensionsMenu');
    if (!menu || document.getElementById('tks-wand')) return;
    const row = document.createElement('div');
    row.id = 'tks-wand';
    row.className = 'list-group-item flex-container flexGap5';
    row.title = 'Open the Tracker Styles settings in a floating window';
    row.innerHTML = '<div class="fa-solid fa-layer-group extensionsMenuExtensionButton"></div><span>Tracker Styles</span>';
    row.addEventListener('click', () => { document.getElementById('tks-float') ? closeFloat() : openFloat(); });
    menu.appendChild(row);
}

function closeFloat() {
    const box = document.getElementById('tks-float');
    const body = document.getElementById('tks-body');
    const home = document.querySelector('#tks-settings > .inline-drawer > .inline-drawer-content');
    if (body && home) home.appendChild(body);
    box?.remove();
    $('#tks-float-note').prop('hidden', true);
}

// ------------------------------------------------------- glyphs, divider ---
const cssString = t => '"' + [...t].map(ch => {
    const c = ch.codePointAt(0);
    return c < 0x20 || c > 0x7e || ch === '"' || ch === '\\' ? `\\${c.toString(16)} ` : ch;
}).join('') + '"';
function faClasses(name) {
    const parts = String(name || '').trim().toLowerCase().split(/\s+/).filter(Boolean)
        .map(w => (/^fa-/.test(w) || /^fa[srb]$/.test(w) ? w : 'fa-' + w));
    if (!parts.some(w => /^fa-(solid|regular|brands)$|^fa[srb]$/.test(w))) parts.unshift('fa-solid');
    return parts.filter(w => /^[a-z0-9-]+$/.test(w)).join(' ');
}
// An ornament is a few characters (✦, ❦) or a Font Awesome icon name (feather, regular star);
// icons are read from Font Awesome's own stylesheet for the right character and font.
const glyphCache = new Map();
function glyphFor(input) {
    const raw = String(input ?? '').trim().slice(0, 40);
    if (!raw) return { content: '"✦"', font: '' };
    if (glyphCache.has(raw)) return glyphCache.get(raw);
    let out = { content: cssString(raw.slice(0, 6)), font: '' };
    if (/^[a-z0-9 -]+$/i.test(raw) && raw.length > 1) {
        const i = document.createElement('i');
        i.className = faClasses(raw);
        i.style.cssText = 'position:absolute;left:-9999px;top:0';
        document.body.appendChild(i);
        const b = getComputedStyle(i, '::before');
        const ch = (b.content || '').replace(/^["']|["']$/g, '');
        if (ch && ch !== 'none' && ch !== 'normal') {
            const fam = String(b.fontFamily || '').replace(/[^\w\s,"'-]/g, '');
            out = { content: cssString(ch), font: `font-family: ${fam} !important; font-weight: ${b.fontWeight || 900} !important;` };
        }
        i.remove();
    }
    glyphCache.set(raw, out);
    return out;
}

// The <hr class="trk-hr"> in your template, or a plain <hr> right after the tracker
// (Tracker Enhanced wraps the template in .tracker-template-container). Weighted to
// win over theme rules for message <hr>s.
const HR = 'html.tks-on #chat .mes :is(hr.trk-hr.trk-hr, .mes_tracker > hr:not(.trk-hr), .mes_tracker > .tracker-template-container > hr:not(.trk-hr))';
function dividerCss(s) {
    const mode = s.hr || 'hide';
    if (mode === 'hide') return `${HR} { display: none !important; }`;
    const c = okColor(s.hrColor) || 'var(--trk-accent, currentColor)';
    const w = num(s.hrWidth, 10, 100, 100), t = num(s.hrThick, 1, 6, 1), sz = num(s.hrSize, .6, 3, 1);
    const above = num(s.hrAbove, 0, 4, .6), below = num(s.hrBelow, 0, 4, .6);
    const base = `${HR} { display: block !important; position: relative !important; overflow: visible !important; box-sizing: border-box !important; width: ${w}% !important; margin: ${above}em auto ${below}em !important; padding: 0 !important; border: 0 !important; border-radius: 0 !important; box-shadow: none !important; opacity: 1 !important; color: ${c} !important; background: none !important; }\n${HR}::before, ${HR}::after { content: none !important; }`;
    const line = (pos = 'center', size = '100%') => `linear-gradient(${c}, ${c}) ${pos} / ${size} ${t}px no-repeat`;
    const g = glyphFor(s.hrGlyph);
    const glyph = (content, extra = '') => `${HR}::after { content: ${content} !important; position: absolute !important; left: 50% !important; top: 50% !important; transform: translate(-50%, -52%) !important; ${g.font} font-size: ${sz}em !important; line-height: 1 !important; white-space: pre !important; color: ${c} !important; ${extra} }`;
    switch (mode) {
        case 'line': return `${base}\n${HR} { height: ${t}px !important; background: ${c} !important; }`;
        case 'double': return `${base}\n${HR} { height: ${t * 2 + 3}px !important; background: ${line('top')}, ${line('bottom')} !important; }`;
        case 'fade': return `${base}\n${HR} { height: ${t}px !important; background: linear-gradient(90deg, transparent, ${c} 25%, ${c} 75%, transparent) !important; }`;
        case 'ornament': return `${base}\n${HR} { height: ${Math.max(1.2, sz * 1.2)}em !important; background: ${line('left center', `calc(50% - ${sz * .9 + .5}em)`)}, ${line('right center', `calc(50% - ${sz * .9 + .5}em)`)} !important; }\n${glyph(g.content)}`;
        case 'glyphs': {
            const three = g.content.replace(/^"(.*)"$/, '"$1   $1   $1"');
            return `${base}\n${HR} { height: ${Math.max(1.2, sz * 1.2)}em !important; }\n${glyph(three, 'letter-spacing: .15em !important;')}`;
        }
        case 'fadeornament': {
            const gap = sz * .9 + .5;
            return `${base}\n${HR} { height: ${Math.max(1.2, sz * 1.2)}em !important; background: linear-gradient(90deg, transparent, ${c}) left center / calc(50% - ${gap}em) ${t}px no-repeat, linear-gradient(90deg, ${c}, transparent) right center / calc(50% - ${gap}em) ${t}px no-repeat !important; }\n${glyph(g.content)}`;
        }
        case 'dashed': return `${base}\n${HR} { height: ${t}px !important; background: repeating-linear-gradient(90deg, ${c} 0 ${t * 6}px, transparent ${t * 6}px ${t * 10}px) !important; }`;
        case 'dotted': return `${base}\n${HR} { height: ${t + 2}px !important; background: radial-gradient(circle, ${c} ${(t + 2) / 2}px, transparent ${(t + 2) / 2 + .5}px) 0 0 / ${t * 4 + 6}px 100% repeat-x !important; }`;
        case 'wave': {
            const h = 6 + t * 2;
            const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='24' height='${h}' viewBox='0 0 24 ${h}'><path d='M0 ${h / 2} Q6 ${t} 12 ${h / 2} T24 ${h / 2}' fill='none' stroke='black' stroke-width='${t + .5}'/></svg>`;
            const url = `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
            return `${base}\n${HR} { height: ${h}px !important; background: ${c} !important; -webkit-mask: ${url} 0 0 / 24px ${h}px repeat-x !important; mask: ${url} 0 0 / 24px ${h}px repeat-x !important; }`;
        }
        case 'taper': return `${base}\n${HR} { height: ${t * 3 + 1}px !important; background: ${c} !important; clip-path: polygon(0 50%, 50% 0, 100% 50%, 50% 100%) !important; }`;
        case 'stub': return `${base}\n${HR} { height: ${t + 2}px !important; background: ${line('center', '18%')} !important; border-radius: 0 !important; }`;
        case 'space': return `${base}\n${HR} { height: 0 !important; margin: ${above * 1.5}em auto ${below * 1.5}em !important; }`;
        default: return '';
    }
}

// ------------------------------------------------------------ banner ---
// A strip above the chat showing the latest tracker, with a sheet of details
// below it. It reads the trackers Tracker Enhanced stores on each message
// (chat[i].tracker) and its field list (trackerDef), so it needs no change
// there and keeps working when Tracker Enhanced updates.
const BN_MSGS = [
    ['strip', 'A "changes this turn" strip on the newest message'],
    ['stripall', 'A "changes this turn" strip on every message'],
    ['latest', 'The full tracker on the newest message only'],
    ['none', 'Nothing'],
    ['all', 'The full tracker on every message (as without the banner)'],
];
const BN_MODES = [
    ['banner', 'A banner above the chat'],
    ['float', 'A floating window you can move and resize'],
    ['dock', 'A panel docked beside the chat'],
];
const BN_SIDES = [['right', 'Right'], ['left', 'Left']];
const BN_MODE_ICON = { banner: 'fa-window-maximize', float: 'fa-clone', dock: 'fa-table-columns' };
const BN_MODE_NAME = { banner: 'Banner', float: 'Floating window', dock: 'Dock' };
// Floating window and dock need room: at 1000px or less they fall back to the banner.
const bnNarrow = () => window.innerWidth <= 1000;
const bnModeOf = s => (bnNarrow() || !['float', 'dock'].includes(s.bannerMode) ? 'banner' : s.bannerMode);
// per-device panel state
const BN_FLOAT_KEY = 'tks-bn-float', BN_FLOAT_MIN = 'tks-bn-float-min', BN_DOCK_MIN = 'tks-bn-dock-min';
const bnLoad = (k, d) => { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch { return d; } };
const bnStore = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* not available */ } };
const BN_LOOKS = [
    ['style', 'Your tracker style (the same design as the tracker blocks)'],
    ['plain', 'Plain, in your theme\'s colours'],
];
const BN_NPCS = [
    ['full', 'In full: what each is doing and wearing'],
    ['names', 'Names only, click one for the rest'],
    ['hide', 'Hidden'],
];
const BN_LABELS = { StateOfDress: 'State of dress', PostureAndInteraction: 'Posture', NPCOutfit: 'Outfit', NPCDoing: 'Doing', CharactersPresent: 'Present', TimeElapsed: 'Elapsed' };
const bnLabel = n => BN_LABELS[n] || String(n).replace(/^NPC(?=[A-Z])/, '').replace(/([a-z\d])([A-Z])/g, '$1 $2').replace(/_/g, ' ').replace(/^./, c => c.toUpperCase()).replace(/ (\w)/g, (m, c) => ' ' + c.toLowerCase());
// Tracker Enhanced's defaults are prompts like "<Updated time if changed>": not values
const bnBlank = v => v == null || (typeof v === 'string' && (!v.trim() || /^<[^>]*>$/.test(v.trim())));
const bnText = v => (Array.isArray(v) ? v.filter(x => !bnBlank(x)).join(', ') : typeof v === 'object' && v ? Object.values(v).filter(x => !bnBlank(x)).join('; ') : String(v ?? '').trim());
const bnSame = (a, b) => bnText(a).toLowerCase() === bnText(b).toLowerCase();

function bnHasTracker(m) {
    const t = m?.tracker;
    if (!t || typeof t !== 'object') return false;
    return Object.entries(t).some(([k, v]) => k !== '_extraFields' && (typeof v === 'object' && v ? Object.keys(v).length > 0 : !bnBlank(v)));
}
function bnLastTracked(from) {
    const chat = ctx().chat || [];
    for (let i = Math.min(from ?? chat.length - 1, chat.length - 1); i >= 0; i--) if (bnHasTracker(chat[i])) return i;
    return -1;
}

// The field list: Tracker Enhanced's own definition, or guessed from the tracker itself
function bnFields(tracker) {
    const def = ctx().extensionSettings?.['tracker-enhanced']?.trackerDef;
    if (def && typeof def === 'object' && Object.keys(def).length) {
        return Object.values(def).filter(f => f?.name).map(f => ({ name: f.name, type: String(f.type || 'STRING').toUpperCase(), nested: f.nestedFields ? Object.values(f.nestedFields).map(n => n.name).filter(Boolean) : [] }));
    }
    return Object.entries(tracker).filter(([k]) => k !== '_extraFields').map(([name, v]) => {
        if (Array.isArray(v)) return { name, type: 'ARRAY', nested: [] };
        if (v && typeof v === 'object') {
            const kids = Object.values(v);
            if (kids.length && kids.every(x => x && typeof x === 'object' && !Array.isArray(x))) return { name, type: 'FOR_EACH_OBJECT', nested: [...new Set(kids.flatMap(Object.keys))] };
            return { name, type: 'OBJECT', nested: Object.keys(v) };
        }
        return { name, type: 'STRING', nested: [] };
    });
}

// The main cast's order (1.8.1): the "Main characters: …" line in the Author's Note (the chat's,
// else the character's own), the persona first unless the list places it (or Tracker Enhanced's
// mainCastPersona says "last"). The same rule as the Tracker Enhanced patch, so old trackers
// line up with new ones in the dock and the details.
const BN_CAST = /main\s+(?:characters?|cast)\s*:\s*([^\]\}\n]+)/i;
function bnMainCast() {
    try {
        const c = ctx();
        let m = String(c.chatMetadata?.note_prompt || '').match(BN_CAST);
        if (!m && !c.groupId && c.characterId != null) {
            const file = String(c.characters?.[c.characterId]?.avatar || '').replace(/\.[^.]+$/, '');
            m = String(c.extensionSettings?.note?.chara?.find(n => n.name === file)?.prompt || '').match(BN_CAST);
        }
        if (!m) return null;
        const seen = new Set();
        const list = m[1].split(/\s*(?:,|;|\/|&|\band\b)\s*/i).map(n => n.replace(/^[\s"'`*_-]+|[\s"'`*_.!-]+$/g, '').trim())
            .filter(n => n && !seen.has(n.toLowerCase()) && seen.add(n.toLowerCase()));
        const me = String(c.name1 || '').trim();
        if (me && !list.some(n => n.toLowerCase() === me.toLowerCase())) {
            if (c.extensionSettings?.['tracker-enhanced']?.mainCastPersona === 'last') list.push(me); else list.unshift(me);
        }
        return list.length ? list : null;
    } catch { return null; }
}
// 1.12.1: the "Also track:" line (people kept in Whereabouts while off-screen), read like the main cast
const BN_ALSO = /also\s+track(?:ed)?\s*:\s*([^\]\}\n]+)/i;
// 1.13: the "Supporting characters:" line (the middle tier, the SupportingCast group)
const BN_SUPPORT = /support(?:ing)?\s+(?:characters?|cast)\s*:\s*([^\]\}\n]+)/i;
const bnSupportCast = () => bnAlsoTrack(BN_SUPPORT);
function bnAlsoTrack(re = BN_ALSO) {
    try {
        const c = ctx();
        let m = String(c.chatMetadata?.note_prompt || '').match(re);
        if (!m && !c.groupId && c.characterId != null) {
            const file = String(c.characters?.[c.characterId]?.avatar || '').replace(/\.[^.]+$/, '');
            m = String(c.extensionSettings?.note?.chara?.find(n => n.name === file)?.prompt || '').match(re);
        }
        if (!m) return null;
        const list = m[1].split(/\s*(?:,|;|\/|&|\band\b)\s*/i).map(n => n.replace(/^[\s"'`*_-]+|[\s"'`*_.!-]+$/g, '').trim()).filter(Boolean);
        return list.length ? list : null;
    } catch { return null; }
}
function bnCastIndex(list, name) {
    const n = String(name).trim().toLowerCase(), f = n.split(/\s+/)[0];
    let i = list.findIndex(x => x.toLowerCase() === n);
    if (i < 0) i = list.findIndex(x => { const xl = x.toLowerCase(), xf = xl.split(/\s+/)[0]; return xf === f && (xf === xl || f === n); });
    // 1.13.5: "James Rhodes" in the list, tracked as "Rhodes" (Tracker Enhanced's name lorebook)
    if (i < 0 && f === n) i = list.findIndex(x => { const w = x.toLowerCase().split(/\s+/); return w.length > 1 && w[w.length - 1] === n; });
    return i < 0 ? Infinity : i;
}

// 1.12: "Whereabouts" — where the characters who aren't in the scene are. One entry per "Name: place",
// split on ";" or new lines; the main cast first, in the Author's Note order, then the rest as written.
const BN_AWAY = /whereabouts|elsewhere|off.?screen|away/i;
function bnAwayItems(v) {
    return String(v ?? '').split(/\s*(?:;|\n)\s*/).map(x => x.trim()).filter(Boolean).map(x => {
        const i = x.indexOf(':');
        return i > 0 && i < 40 ? { name: x.slice(0, i).trim(), place: x.slice(i + 1).trim() } : { name: '', place: x };
    }).filter(x => x.place || x.name);
}
function bnAway(f, v, pv, hasPrev, cast) {
    const before = new Map(bnAwayItems(pv).map(x => [x.name.toLowerCase(), x.place]));
    const items = bnAwayItems(v).map(x => {
        const was = before.get(x.name.toLowerCase());
        return { ...x, changed: hasPrev && bnNorm(was) !== bnNorm(x.place), isNew: hasPrev && was === undefined };
    });
    if (cast?.length) {
        const at = x => (x.name ? bnCastIndex(cast, x.name) : Infinity);
        items.sort((a, b) => (at(a) === Infinity && at(b) === Infinity ? 0 : at(a) - at(b)));   // stable for the rest
    }
    const label = bnLabel(f.name);
    const changes = items.filter(x => x.changed).map(x => ({ label: x.name ? `${x.name} · Off-screen` : label, value: x.place || '—' }));
    return { label, field: f.name, value: String(v).trim(), items, changed: items.some(x => x.changed) || (hasPrev && !bnSame(v, pv)), changes };
}
// the list, shared by the dock tab, the tiles dock and the banner's details
function bnAwayList(a, marks, find, lock) {
    if (!a || !a.items.length) return '<p class="tks-dkc-empty">No one is recorded off-screen.</p>';
    const dot = on => (marks && on ? '<span class="tks-bn-dot" title="Changed in the latest message"></span>' : '');
    return `<ul class="tks-away" role="list">${a.items.map(x => {
        const k = x.place.indexOf(','), where = k > 0 ? x.place.slice(0, k).trim() : x.place, what = k > 0 ? x.place.slice(k + 1).trim() : '';
        return `<li class="tks-away-row${marks && x.changed ? ' is-changed' : ''}">${x.name && find ? dkAvatar(x.name, find, ' is-xs') : '<i class="fa-solid fa-location-dot tks-away-ico" aria-hidden="true"></i>'}
          <span class="tks-away-name">${esc(x.name || '—')}</span>
          <span class="tks-away-place"><b>${esc(where || 'Unknown')}</b>${what ? `<small>${esc(what)}</small>` : ''}</span>${dot(x.changed)}</li>`;
    }).join('')}</ul>${lock && a.field ? `<div class="tks-away-foot"><span>Last known places, kept until the story moves someone</span>${lkBtn([a.field], a.value, a.label.toLowerCase())}</div>` : ''}`;
}
const bnAwayTitle = a => a.items.map(x => (x.name ? `${x.name}: ${x.place}` : x.place)).join('\n');

// 1.14: Milestones ("Event: Weekday Month D, YYYY, H:MM AM/PM; Event: …", Tracker Enhanced's field) as a small
// timeline: each entry with its date and how long ago it was by the tracker's own clock. Shown in the message
// trackers (replacing the template's one-line pill), the dock's Scene tab and the banner's details.
const BN_MS = /milestone|timeline|key.?events/i;
function msItems(v) {
    return String(v ?? '').split(/\s*(?:;|\n)\s*/).map(x => x.trim()).filter(Boolean).map(x => {
        const i = x.lastIndexOf(': ');   // the clock's colon has no space after it
        return i > 0 ? { event: x.slice(0, i).trim(), when: x.slice(i + 2).trim() } : { event: x, when: '' };
    });
}
// minutes since 1970 for a tracker date, or null when it has no month and day
function msStamp(w, fallbackYear) {
    if (!w || w.month < 0 || !w.day) return null;
    const y = Number(w.year || fallbackYear);
    if (!y) return null;
    return Date.UTC(y, w.month, w.day, w.hour ?? 0, w.minute ?? 0) / 60000;
}
function msAgo(min) {
    if (min == null || min < 0) return '';
    if (min < 1) return 'just now';
    if (min < 60) return `${Math.round(min)} min ago`;
    const h = Math.floor(min / 60), mm = Math.round(min % 60);
    if (h < 6) return mm ? `${h} h ${mm} min ago` : `${h} h ago`;
    if (h < 48) return `${h} h ago`;
    const d = Math.floor(h / 24);
    if (d < 14) return `${d} days ago`;
    if (d < 91) return `${Math.floor(d / 7)} weeks ago`;
    if (d < 730) return `${Math.floor(d / 30.44)} months ago`;
    return `${Math.floor(d / 365.25)} years ago`;
}
// 1.15: Tracker Enhanced keeps the whole list in the chat's lorebook and the tracker field holds only each
// message's new milestone. Its cache ({book, items, sig}), or null: then the field is the list (older setup).
function msBook() { try { const c = globalThis.TrackerMilestones?.cached?.(); return c && c.book ? c : null; } catch { return null; } }
function msModel(f, v, pv, hasPrev) {
    const book = msBook();
    const before = new Set(msItems(pv).map(x => bnNorm(x.event)));
    const mine = new Set(msItems(v).map(x => bnNorm(x.event)));
    const items = (book ? book.items.map(x => ({ event: x.event, when: x.when || '' })) : msItems(v))
        .map(x => ({ ...x, isNew: hasPrev && mine.has(bnNorm(x.event)) && !before.has(bnNorm(x.event)) }));
    return {
        label: bnLabel(f.name), field: f.name, value: String(v ?? '').trim(), items,
        changed: items.some(x => x.isNew), changes: items.filter(x => x.isNew).map(x => ({ label: 'New milestone', value: x.event })),
    };
}
// the list; `nowText` is the tracker's Time, `lock` adds the lock button under it (dock)
// the entries to show at `nowText`: dated, sorted, and none later than that time (an older tracker sees its own past)
function msRows(ms, nowText) {
    const nw = dkWhen(nowText || '');
    const now = msStamp(nw, '');
    let rows = (ms?.items || []).map((x, i) => {
        const w = x.when ? dkWhen(x.when) : null;
        return { ...x, i, w, at: msStamp(w, nw.year) };
    });
    if (now != null) rows = rows.filter(r => r.at == null || r.at <= now);
    if (rows.every(r => r.at != null)) rows = [...rows].sort((a, b) => a.at - b.at || a.i - b.i);
    return { rows, nw, now };
}
// 1.17: with Chronicle, the dock and banner show only the latest entries (setting timelineCount, default 6);
// the rest are a click away in Chronicle's own window, opened on its Timeline.
const msChronicle = () => msBook()?.book === 'Chronicle' && typeof globalThis.Chronicle?.open === 'function';
const msLimit = () => { const n = Number(settings().timelineCount); return Number.isFinite(n) && n > 0 ? Math.round(n) : 6; };
const msOpenBtn = (more) => `<button type="button" class="tks-bn-btn tks-ms-more" data-bn="chronicle" title="Open Chronicle's timeline in its window" aria-label="Open Chronicle's timeline in its window"><i class="fa-solid fa-timeline" aria-hidden="true"></i><span>${more ? `${more} earlier · Open full timeline` : 'Open full timeline'}</span></button>`;
// 1.19: with Chronicle, Chronicle draws up the timeline (order, "ago", time-zone changes); this only shows it.
function msChronicleRows(nowText, limit) {
    try { return msChronicle() && typeof globalThis.Chronicle?.timelineRows === 'function' ? globalThis.Chronicle.timelineRows({ now: nowText || '', limit }) : null; } catch (e) { console.warn('[Tracker Styles] Chronicle timeline:', e); return null; }
}
function msList(ms, nowText, marks, lock, limit = 0) {
    const chron = msChronicleRows(nowText, limit);
    if (chron) {
        if (!chron.rows.length) return `<div class="tks-ms-top">${msOpenBtn(0)}</div><p class="tks-dkc-empty">No milestones recorded yet.</p>`;
        const fresh = new Set((ms?.items || []).filter(x => x.isNew).map(x => bnNorm(x.event)));
        const html = chron.rows.map(r => {
            const isNew = marks && fresh.has(bnNorm(r.event));
            const tip = [r.when ? `${r.event}: ${r.when}` : r.event, r.zoneNote].filter(Boolean).join('\n');
            return `<li class="tks-ms-row${isNew ? ' is-new' : ''}" title="${esc(tip)}"><span class="tks-ms-dot" aria-hidden="true"></span>
              <span class="tks-ms-event">${esc(r.event)}${isNew ? '<span class="tks-ms-tag">New</span>' : ''}</span>
              <span class="tks-ms-when">${r.date ? `<span>${esc(r.date)}${r.zoneNote ? ' <i class="fa-solid fa-earth-americas" aria-hidden="true"></i>' : ''}</span>` : ''}${r.ago ? `<b class="tks-ms-ago">${esc(r.ago)}</b>` : ''}</span></li>`;
        }).join('');
        const foot = lock && ms?.field ? `<div class="tks-away-foot"><span>From Chronicle's timeline · times and time zones by Chronicle</span></div>` : '';
        return `<div class="tks-ms-top">${msOpenBtn(chron.more)}</div><ol class="tks-ms" role="list">${html}</ol>${foot}`;
    }
    let { rows, nw, now } = msRows(ms, nowText);
    if (!rows.length) return '<p class="tks-dkc-empty">No milestones recorded yet.</p>';
    const more = limit > 0 && rows.length > limit ? rows.length - limit : 0;
    if (more) rows = rows.slice(-limit);
    const mon = m => DK_MONTHS[m][0].toUpperCase() + DK_MONTHS[m].slice(1, 3);
    const html = rows.map(r => {
        const w = r.w;
        const date = w && w.month >= 0 && w.day
            ? `${w.weekday ? `${w.weekday}, ` : ''}${mon(w.month)} ${w.day}${w.year && w.year !== nw.year ? `, ${w.year}` : ''}${w.clock && w.hour != null ? ` · ${w.clock}` : ''}`
            : r.when;
        const ago = now != null && r.at != null ? msAgo(now - r.at) : '';
        const isNew = marks && r.isNew;
        return `<li class="tks-ms-row${isNew ? ' is-new' : ''}" title="${esc(r.when ? `${r.event}: ${r.when}` : r.event)}"><span class="tks-ms-dot" aria-hidden="true"></span>
          <span class="tks-ms-event">${esc(r.event)}${isNew ? '<span class="tks-ms-tag">New</span>' : ''}</span>
          <span class="tks-ms-when">${date ? `<span>${esc(date)}</span>` : ''}${ago ? `<b class="tks-ms-ago">${esc(ago)}</b>` : ''}</span></li>`;
    }).join('');
    // 1.16.1: the footer names where the list lives; with Chronicle it opens Chronicle (the tracker field holds no list to lock)
    const src = msBook()?.book;
    const foot = !lock || !ms.field ? ''
        : src === 'Chronicle' ? `<div class="tks-away-foot"><span>From Chronicle's timeline</span></div>`
        : `<div class="tks-away-foot"><span>${src ? `Kept in the lorebook "${esc(src)}"` : 'Times by the tracker\'s clock'}</span>${lkBtn([ms.field], ms.value, 'the milestones')}</div>`;
    const top = limit > 0 && msChronicle() ? `<div class="tks-ms-top">${msOpenBtn(more)}</div>` : '';
    return `${top}<ol class="tks-ms" role="list">${html}</ol>${foot}`;
}
// a tracker's Time value: the field called Time, else the first time/date field that isn't the elapsed time
function msNowOf(t) {
    if (!t || typeof t !== 'object') return '';
    const k = Object.keys(t).find(x => /^time$/i.test(x)) || Object.keys(t).find(x => /time|date|clock/i.test(x) && !/elapsed|passed/i.test(x) && !BN_MS.test(x));
    return k && typeof t[k] === 'string' ? t[k] : '';
}
const msValOf = t => { if (!t || typeof t !== 'object') return null; const k = Object.keys(t).find(x => BN_MS.test(x)); return k && typeof t[k] === 'string' ? t[k] : null; };
// The tracker blocks under the messages: the template's "Milestones:" pill is hidden (class tks-ms-src)
// and the timeline goes right after it, built from the message's stored tracker.
function paintMilestones() {
    const chat = ctx().chat || [];
    const book = msBook();
    for (const block of document.querySelectorAll('#chat .mes_tracker')) {
        const pill = [...block.querySelectorAll('.trk-pill')].find(p => BN_MS.test(p.querySelector('strong')?.textContent || ''));
        const row = pill ? pill.closest('.trk-present, .trk-pills') || pill : null;
        let mine = block.querySelector('.tks-ms-mes');
        const idx = Number(block.closest('.mes[mesid]')?.getAttribute('mesid'));
        const t = Number.isFinite(idx) ? chat[idx]?.tracker : null;
        let text = msValOf(t);
        if (text == null && pill) { const c = pill.cloneNode(true); c.querySelector('strong')?.remove(); text = c.textContent.trim(); }
        let prevText = null;
        for (let i = (Number.isFinite(idx) ? idx : 0) - 1; i >= 0; i--) { const pt = chat[i]?.tracker; if (pt && typeof pt === 'object' && Object.keys(pt).length) { prevText = msValOf(pt) ?? ''; break; } }
        const now = msNowOf(t);
        // the timeline goes where the template's pill was, else right under the Tracker fold's title
        const anchor = row || block.querySelector('details > summary');
        if (!anchor || (!book && !text)) { mine?.remove(); continue; }
        const sig = bnHash(`${text}|${now}|${prevText}|${book?.sig || ''}`);
        if (mine && mine.dataset.sig === sig && (!row || row.classList.contains('tks-ms-src'))) continue;
        row?.classList.add('tks-ms-src');
        const ms = msModel({ name: 'Milestones' }, text || '', prevText, prevText != null);
        if (!msRows(ms, now).rows.length) { mine?.remove(); continue; }
        if (!mine) { mine = document.createElement('div'); mine.className = 'tks-ms-mes'; anchor.after(mine); }
        mine.dataset.sig = sig;
        mine.innerHTML = `<div class="tks-ms-h"><i class="fa-solid fa-flag" aria-hidden="true"></i><span>Milestones</span></div>${msList(ms, now, true, false)}`;
    }
}

// Sorts the fields into the banner's parts
function bnModel(tracker, prev) {
    const cast = bnMainCast();
    const fields = bnFields(tracker);
    const m = { elapsed: '', chips: [], lists: [], groups: [], changes: [], away: null, milestones: null };
    const changed = (a, b) => prev != null && !bnSame(a, b);
    for (const f of fields) {
        const v = tracker[f.name], pv = prev?.[f.name];
        const label = bnLabel(f.name);
        if (f.type === 'STRING') {
            // 1.14/1.15: milestones get their own timeline (from the chat's lorebook when Tracker Enhanced keeps one), not an info chip
            if (BN_MS.test(f.name)) {
                m.hasMilestones = true;
                if (!m.milestones) { const ms = msModel(f, v, pv, prev != null); if (ms.items.length) { m.milestones = ms; m.changes.push(...ms.changes); } }
                continue;
            }
            if (bnBlank(v)) continue;
            if (/elapsed|passed/i.test(f.name)) { m.elapsed = String(v).trim(); continue; }
            // 1.12: off-screen whereabouts ("Name: place; Name: place") get their own list, not a place chip
            if (BN_AWAY.test(f.name) && !m.away) { m.away = bnAway(f, v, pv, prev != null, [...(cast || []), ...(bnSupportCast() || []), ...(bnAlsoTrack() || [])]); m.changes.push(...m.away.changes); continue; }
            const kind = /weather/i.test(f.name) ? 'weather' : /locat|place|where|setting/i.test(f.name) ? 'location' : /time|date|clock|day/i.test(f.name) ? 'time' : 'other';
            const ch = changed(v, pv);
            m.chips.push({ kind, label, field: f.name, value: String(v).trim(), changed: ch });
            if (ch) m.changes.push({ label, value: String(v).trim() });
        } else if (f.type === 'ARRAY' || Array.isArray(v)) {
            const list = (Array.isArray(v) ? v : []).filter(x => !bnBlank(x)).map(x => String(x).trim());
            if (!list.length) continue;
            const present = /present|who|people|cast/i.test(f.name);
            const before = Array.isArray(pv) ? pv.map(x => String(x).trim().toLowerCase()) : null;
            const added = before ? list.filter(x => !before.includes(x.toLowerCase())) : [];
            const gone = before ? pv.filter(x => !bnBlank(x) && !list.some(y => y.toLowerCase() === String(x).trim().toLowerCase())) : [];
            m.lists.push({ label, present, items: list.map(x => ({ name: x, changed: added.includes(x) })) });
            if (added.length) m.changes.push({ label: present ? 'Arrived' : `${label}: added`, value: added.join(', ') });
            if (gone.length) m.changes.push({ label: present ? 'Left' : `${label}: removed`, value: gone.join(', ') });
        } else {
            // FOR_EACH_OBJECT (one card per name), FOR_EACH_ARRAY, OBJECT (one card)
            const forEach = f.type.startsWith('FOR_EACH');
            const entries = forEach ? Object.entries(v || {}) : (v && typeof v === 'object' ? [[label, v]] : []);
            const cards = [];
            for (const [name, data] of entries) {
                const before = forEach ? pv?.[name] : pv;
                const isNew = prev != null && forEach && before == null;
                const keys = data && typeof data === 'object' && !Array.isArray(data) ? [...new Set([...f.nested, ...Object.keys(data)])] : [];
                const rows = keys.length
                    ? keys.filter(k => !bnBlank(data[k]) && bnText(data[k])).map(k => ({ key: k, k: bnLabel(k), v: bnText(data[k]), changed: isNew || changed(data[k], before?.[k]) }))
                    : (bnText(data) ? [{ key: '', k: '', v: bnText(data), changed: isNew || changed(data, before) }] : []);
                if (!rows.length) continue;
                cards.push({ name, rows, isNew, changed: rows.some(r => r.changed) });
                if (isNew) m.changes.push({ label: name, value: 'joined the scene' });
                else for (const r of rows) if (r.changed) m.changes.push({ label: forEach ? (r.k ? `${name} · ${r.k}` : name) : r.k, value: r.v, hidden: DK_THOUGHT.test(r.key) });
            }
            const npcGroup = /npc/i.test(f.name);
            const supGroup = !npcGroup && /support/i.test(f.name);
            const order = supGroup ? bnSupportCast() : cast;
            if (order && !npcGroup) cards.sort((a, b) => bnCastIndex(order, a.name) - bnCastIndex(order, b.name));   // stable: the rest keep their order
            if (cards.length) m.groups.push({ label, field: f.name, npc: npcGroup, support: supGroup, cards });
        }
    }
    // 1.13: with a supporting group, the main one reads "Main cast"
    if (m.groups.some(g => g.support)) for (const g of m.groups) if (!g.npc && !g.support && g.label === 'Characters') g.label = 'Main cast';
    return m;
}

const BN_ICONS = { time: 'fa-clock', location: 'fa-location-dot', other: 'fa-circle-info', present: 'fa-user-group' };
function bnWeatherIcon(t) {
    // the leading weather that's still happening ("mist, thunder passed" is mist)
    const lead = typeof wxType === 'function' ? wxType(t) : null;
    if (lead) return { storm: 'fa-cloud-bolt', snow: 'fa-snowflake', rain: 'fa-cloud-rain', mist: 'fa-smog' }[lead] || (/night|moon|star/i.test(t) ? 'fa-moon' : 'fa-sun');
    t = String(t).toLowerCase();
    if (/thunder|storm|lightning/.test(t)) return 'fa-cloud-bolt';
    if (/snow|sleet|blizzard|frost/.test(t)) return 'fa-snowflake';
    if (/rain|drizzle|shower|wet/.test(t)) return 'fa-cloud-rain';
    if (/fog|mist|haze/.test(t)) return 'fa-smog';
    if (/wind|gust|breez/.test(t)) return 'fa-wind';
    if (/night|moon|dark|evening|dusk/.test(t)) return 'fa-moon';
    if (/clear|sun|bright|warm|hot/.test(t)) return 'fa-sun';
    return 'fa-cloud';
}
const bnShortElapsed = t => String(t).trim()
    .replace(/\b(\d+(?:\.\d+)?)\s*minutes?\b/gi, '$1 min').replace(/\b(\d+(?:\.\d+)?)\s*hours?\b/gi, '$1 h')
    .replace(/\b(\d+(?:\.\d+)?)\s*seconds?\b/gi, '$1 s').replace(/\bmins?\b/gi, 'min');
const bnNoElapsed = t => !t || /^(none|n\/a|0|0 \w+|no time|unchanged|-)$/i.test(String(t).trim());
// "Friday, October 17, 2024, 9:59 PM" → the date part and the clock part, so phones can drop the date.
// 1.23.4: a time zone after the clock ("5:43 PM EST", "(EST)", "UTC+1", "GMT-5") is kept apart in `zone`;
// before, the whole value failed to match and the clock tiles showed the full date as the "time".
const BN_ZONE = String.raw`\(?(?:UTC|GMT)(?:\s*[+-]\s*\d{1,2}(?::?\d{2})?)?\)?|\(?[A-Z]{2,5}\)?`;
const BN_TIME_RE = new RegExp(String.raw`^(.*?)(,?\s*)(\d{1,2}:\d{2}(?::\d{2})?\s*(?:[AaPp]\.?[Mm]\.?)?)(?:\s+(${BN_ZONE}))?\s*$`);
function bnSplitTime(t) {
    const m = String(t).match(BN_TIME_RE);
    return m ? { date: m[1] ? m[1] + m[2] : '', clock: m[3].trim(), zone: (m[4] || '').replace(/[()]/g, '').replace(/\s+/g, '') } : { date: '', clock: String(t), zone: '' };
}

let bnOpen = false, bnQueued = 0, bnLastSig = '';
const BN_NPC_KEY = 'tks-bn-npcs-open';

function bnChip(c) {
    const icon = c.kind === 'weather' ? bnWeatherIcon(c.value) : BN_ICONS[c.kind];
    let inner = esc(c.value);
    if (c.kind === 'time') {
        const t = bnSplitTime(c.value);
        inner = `${t.date ? `<span class="tks-bn-date">${esc(t.date)}</span>` : ''}<span>${esc(t.clock)}</span>`;
    }
    return `<span class="tks-bn-chip" data-kind="${c.kind}" title="${esc(c.label)}: ${esc(c.value)}"><i class="fa-solid ${icon}" aria-hidden="true"></i><span class="tks-bn-chip-text">${inner}</span></span>`;
}

// ------------------------------------------------------------ thoughts ---
// Private thoughts (a Thoughts field under the main characters) are kept out of the story by Tracker
// Enhanced, so they're for you only. 1.10 shows them in every design: the tracker blocks under the
// messages (whatever the style), the banner, the floating window, the classic dock and the strips.
// Setting `thoughts`: button (hidden until clicked), shown, off.
const BN_THOUGHTS = [
    ['button', 'Behind a "Thoughts" button you click'],
    ['shown', 'Shown'],
    ['off', 'Not shown'],
];
const thMode = s => (BN_THOUGHTS.some(([k]) => k === s.thoughts) ? s.thoughts : 'button');
// a value that stays hidden until its button is clicked (or shown outright)
function thReveal(text, s, who = '') {
    if (thMode(s) === 'shown') return `<span class="tks-th is-shown"><span class="tks-th-text">${esc(text)}</span></span>`;
    return `<span class="tks-th"><button type="button" class="tks-th-btn" aria-expanded="false" title="Private thoughts: shown only to you, never sent to the story"><i class="fa-solid fa-eye" aria-hidden="true"></i><span>${who ? `Show ${esc(who)}'s thoughts` : 'Show'}</span></button><span class="tks-th-text" hidden>${esc(text)}</span></span>`;
}
function thToggle(btn) {
    const box = btn.closest('.tks-th');
    const open = !box.classList.contains('is-shown');
    box.classList.toggle('is-shown', open);
    box.querySelector('.tks-th-text').hidden = !open;
    btn.setAttribute('aria-expanded', String(open));
    const icon = btn.querySelector('i'), label = btn.querySelector('span');
    icon?.classList.toggle('fa-eye', !open); icon?.classList.toggle('fa-eye-slash', open);
    if (label) { if (!label.dataset.was) label.dataset.was = label.textContent; label.textContent = open ? 'Hide' : label.dataset.was; }
}
// the Thoughts field of each main-group entry in a tracker: { group, key, byName: Map(lower name → text) }
function thOf(tracker) {
    const out = [];
    if (!tracker || typeof tracker !== 'object') return out;
    for (const f of bnFields(tracker)) {
        if (!String(f.type).startsWith('FOR_EACH') || /npc/i.test(f.name)) continue;
        const key = f.nested.find(k => DK_THOUGHT.test(k));
        const group = tracker[f.name];
        if (!group || typeof group !== 'object') continue;
        const byName = new Map();
        for (const [name, e] of Object.entries(group)) {
            const k = key || Object.keys(e || {}).find(x => DK_THOUGHT.test(x));
            const v = k ? bnText(e[k]) : '';
            if (v && !bnBlank(v)) byName.set(name.trim().toLowerCase(), { name, key: k, v });
        }
        out.push({ group: f.name, byName });
    }
    return out;
}
// The tracker blocks under the messages: Tracker Enhanced's template has no Thoughts row, so one is
// added to each main character's card from the message's stored tracker. Every style already lays
// out .trk-row / .trk-k / .trk-v, so the row takes the style's look.
function paintThoughts() {
    const s = settings();
    const on = isOn(s) && thMode(s) !== 'off';
    const chat = ctx().chat || [];
    for (const block of document.querySelectorAll('#chat .mes_tracker')) {
        const mes = block.closest('.mes[mesid]');
        const t = mes ? chat[Number(mes.getAttribute('mesid'))]?.tracker : null;
        const th = on ? thOf(t) : [];
        const sig = on ? bnHash(JSON.stringify(th.map(g => [...g.byName.entries()])) + thMode(s)) : '';
        if (block.dataset.tksTh === sig) continue;
        block.dataset.tksTh = sig;
        block.querySelectorAll('.trk-thought').forEach(e => e.remove());
        if (!on) continue;
        for (const card of block.querySelectorAll('.trk-card:not(.trk-npc)')) {
            const name = bnNorm(card.querySelector('.trk-name')?.textContent);
            let hit = null;
            for (const g of th) { hit = g.byName.get(name) || [...g.byName.entries()].find(([n]) => n.split(/\s+/)[0] === name.split(/\s+/)[0])?.[1]; if (hit) break; }
            if (!hit) continue;
            const row = document.createElement('div');
            row.className = 'trk-row trk-thought';
            row.innerHTML = `<span class="trk-k">Thoughts:</span><span class="trk-v">${thReveal(hit.v, s)}</span>`;
            const rows = card.querySelectorAll(':scope > .trk-row, :scope > .trk-health');
            (rows.length ? rows[rows.length - 1] : card.lastElementChild || card).after(row);
            if (!rows.length && !card.lastElementChild) card.append(row);
        }
    }
}

function bnSheet(m, s) {
    const marks = s.bannerMarks !== false;
    const dot = on => (marks && on ? '<span class="tks-bn-dot" title="Changed in the latest message"></span>' : '');
    const out = [];
    // the scene rows repeat the chips in full; shown on narrow screens, where the line is cut short
    if (m.chips.length) out.push(`<div class="tks-bn-scene">${m.chips.map(c => `<div class="tks-bn-scene-row"><i class="fa-solid ${c.kind === 'weather' ? bnWeatherIcon(c.value) : BN_ICONS[c.kind]}" aria-hidden="true"></i><span>${esc(c.value)}${c.kind === 'time' && !bnNoElapsed(m.elapsed) ? ` <em class="tks-bn-elapsed">+${esc(bnShortElapsed(m.elapsed))}</em>` : ''}</span>${dot(c.changed)}</div>`).join('')}</div>`);
    for (const l of m.lists) {
        out.push(`<div class="tks-bn-sec"><h4 class="tks-bn-h">${esc(l.label)} (${l.items.length})</h4><div class="tks-bn-pills">${l.items.map(x => `<span class="tks-bn-pill${marks && x.changed ? ' is-changed' : ''}">${esc(x.name)}</span>`).join('')}</div></div>`);
    }
    if (m.away?.items.length) out.push(`<div class="tks-bn-sec tks-bn-awaysec"><h4 class="tks-bn-h">Off-screen (${m.away.items.length})</h4>${bnAwayList(m.away, marks, dkAvatarIndex(), false)}</div>`);
    if (m.milestones?.items.length) out.push(`<div class="tks-bn-sec tks-bn-mssec"><h4 class="tks-bn-h">Milestones (${m.milestones.items.length})</h4>${msList(m.milestones, m.chips.find(c => c.kind === 'time')?.value || '', marks, false, msChronicle() ? msLimit() : 0)}</div>`);
    for (const g of m.groups) {
        if (g.npc && s.bannerNpcs === 'hide') continue;
        const card = c => {
            const th = !g.npc && thMode(s) !== 'off' ? c.rows.find(r => DK_THOUGHT.test(r.key) && r.v) : null;
            return `<div class="tks-bn-card${g.npc ? ' is-npc' : ''}"><div class="tks-bn-name">${esc(c.name)}${dot(c.changed)}</div>${c.rows.filter(r => !DK_THOUGHT.test(r.key)).map(r => `<div class="tks-bn-row"><span class="tks-bn-k">${esc(r.k)}</span><span class="tks-bn-v">${dot(r.changed)}${esc(r.v)}</span></div>`).join('')}${th ? `<div class="tks-bn-row tks-bn-thought"><span class="tks-bn-k">${esc(th.k)}</span><span class="tks-bn-v">${dot(th.changed)}${thReveal(th.v, s)}</span></div>` : ''}</div>`;
        };
        if (!g.npc) { out.push(`<div class="tks-bn-sec"><h4 class="tks-bn-h">${esc(g.label)}</h4><div class="tks-bn-cards">${g.cards.map(card).join('')}</div></div>`); continue; }
        let open = true;
        try { open = localStorage.getItem(BN_NPC_KEY) !== '0'; } catch { /* not available */ }
        let body;
        if (s.bannerNpcs === 'names') {
            body = `<div class="tks-bn-names">${g.cards.map(c => `<details class="tks-bn-npc"><summary>${esc(c.name)}${dot(c.changed)}</summary><div class="tks-bn-npc-body">${c.rows.map(r => `<div class="tks-bn-row"><span class="tks-bn-k">${esc(r.k)}</span><span class="tks-bn-v">${dot(r.changed)}${esc(r.v)}</span></div>`).join('')}</div></details>`).join('')}</div>`;
        } else {
            // the field saying what they're doing reads first, the rest under it in a quieter line
            body = `<div class="tks-bn-npcs">${g.cards.map(c => {
                const main = c.rows.find(r => /doing|action|posture|position|activity/i.test(r.key)) || c.rows[0];
                const rest = c.rows.filter(r => r !== main);
                return `<div class="tks-bn-card is-npc"><div class="tks-bn-name">${esc(c.name)}${dot(c.changed)}</div><div class="tks-bn-main">${esc(main.v)}</div>${rest.map(r => `<div class="tks-bn-sub" title="${esc(r.k)}">${esc(r.v)}</div>`).join('')}</div>`;
            }).join('')}</div>`;
        }
        out.push(`<div class="tks-bn-sec tks-bn-npcsec${open ? '' : ' is-closed'}"><button type="button" class="tks-bn-h tks-bn-npctoggle" aria-expanded="${open}"><i class="fa-solid fa-chevron-down" aria-hidden="true"></i>${esc(g.label)} (${g.cards.length})</button>${body}</div>`);
    }
    if (marks && m.changes.length) out.push('<p class="tks-bn-legend"><span class="tks-bn-dot"></span>changed in the latest message</p>');
    return out.join('');
}

function bnStrip(m) {
    const s = settings();
    const changes = thMode(s) === 'off' ? m.changes.filter(c => !c.hidden) : m.changes;   // thoughts: behind their button
    const n = changes.length;
    const el = bnNoElapsed(m.elapsed) ? '' : ` · +${esc(bnShortElapsed(m.elapsed))}`;
    return `<details class="tks-bn-strip"><summary><i class="fa-solid fa-chevron-right" aria-hidden="true"></i>${n} ${n === 1 ? 'change' : 'changes'} this turn${el}</summary><div class="tks-bn-strip-list">${changes.map(c => `<span class="tks-bn-k">${esc(c.label)}</span><span>${c.hidden ? thReveal(c.value, s) : esc(c.value)}</span>`).join('')}</div></details>`;
}

// 1.21.1: where SillyTavern's menu is (Yggdrasil's menu rail can sit on any edge): the docks stay out of its way.
// Chronicle measures the same thing into the same variables.
function tcMeasureRail() {
    const h = document.documentElement;
    const el = document.getElementById('top-settings-holder') || document.getElementById('top-bar');
    let t = 0, l = 0, r = 0, b = 0;
    const r0 = el?.getBoundingClientRect();
    if (r0 && r0.width > 0 && r0.height > 0 && getComputedStyle(el).display !== 'none') {
        const W = window.innerWidth, H = window.innerHeight;
        if (r0.width >= r0.height) { if (r0.top + r0.height / 2 < H / 2) t = r0.bottom; else b = H - r0.top; }
        else if (r0.left + r0.width / 2 < W / 2) l = r0.right; else r = W - r0.left;
    }
    for (const [k, v] of [['t', t], ['l', l], ['r', r], ['b', b]]) {
        const px = `${Math.max(0, Math.round(v))}px`;
        if (h.style.getPropertyValue(`--tc-rail-${k}`) !== px) h.style.setProperty(`--tc-rail-${k}`, px);
    }
}
let tcRailWatch = false;
function tcWatchRail() {
    if (tcRailWatch) return;
    tcRailWatch = true;
    let q = 0;
    // now, and again once the rail has finished sliding to its new place
    const later = () => { cancelAnimationFrame(q); q = requestAnimationFrame(tcMeasureRail); setTimeout(tcMeasureRail, 150); setTimeout(tcMeasureRail, 500); };
    const holder = document.getElementById('top-settings-holder');
    if (holder && window.ResizeObserver) new ResizeObserver(later).observe(holder);
    window.addEventListener('resize', later);
    // Yggdrasil moves the menu by classes on <html> and <body>, and the rail slides when it opens or folds
    const mo = new MutationObserver(later);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    mo.observe(document.body, { attributes: true, attributeFilter: ['class'] });
    document.getElementById('top-settings-holder')?.addEventListener('transitionend', later);
    setTimeout(tcMeasureRail, 1500);
}
function bnDockClasses(mode, s) {
    const root = document.documentElement;
    tcWatchRail();
    tcMeasureRail();
    const docked = mode === 'dock';
    const tiles = docked && s?.dockLook !== 'classic';
    const min = docked && bnLoad(BN_DOCK_MIN, false);
    root.classList.toggle('tks-bn-docked', docked);
    root.classList.toggle('tks-bn-dock-left', docked && s?.dockSide === 'left');
    root.classList.toggle('tks-bn-dock-min', !!min);
    root.classList.toggle('tks-dk-tiles', tiles);
    // 1.9.2: "over the chat": open, the dock lies over the chat instead of narrowing it; the chat keeps
    // only the folded dock's room, so opening and folding it doesn't move the messages
    const col = docked && colLook(s);
    root.classList.toggle('tks-col-on', col);
    // 1.20: the story column always pushes the chat aside
    const over = docked && !min && !col && s?.dockOver !== false;
    root.classList.toggle('tks-bn-dock-over', over);
    if (col && !min) {
        const w = colWidthCss(s);
        root.style.setProperty('--tks-bn-dock-w', w);
        root.style.setProperty('--tks-bn-dock-used', pxCol(s) ? w : `calc(${w} + ${DK_TAB - 6}px)`);   // 1.21.3: the portrait column has no pull tab (1.22: nor the scene column)
    } else if (docked) {
        // the dock's own width, and the room the chat leaves for it (with the tiles design, its pull tab too)
        const folded = tiles ? DK_RAIL : 38;
        const w = min ? folded : num(s.dockWidth, 260, 640, 360);
        root.style.setProperty('--tks-bn-dock-w', `${w}px`);
        root.style.setProperty('--tks-bn-dock-used', `${(over ? folded : w) + (tiles && !pxCol(s) ? DK_TAB - 6 : 0)}px`);
    }
    if (!docked) { root.style.removeProperty('--tks-bn-dock-used'); root.style.removeProperty('--tks-bn-dock-w'); }
}
function bnRemove() {
    document.getElementById('tks-banner')?.remove();
    bnDockClasses('banner');
    document.querySelectorAll('#chat .tks-bn-strip').forEach(e => e.remove());
    document.querySelectorAll('#chat .mes.tks-bn-latest').forEach(e => e.classList.remove('tks-bn-latest'));
    bnLastSig = '';
}

function renderBanner() {
    bnQueued = 0;
    try { updateWeather(); } catch (e) { console.warn('[Tracker Styles] weather', e); }
    const s = settings();
    if (!isOn(s) || !s.banner) { bnRemove(); return; }
    const chat = ctx().chat || [];
    const idx = bnLastTracked();
    if (idx < 0) { bnRemove(); return; }
    // newest tracked message: marked for "full tracker on the newest message only", and gets the strip
    for (const e of document.querySelectorAll('#chat .mes.tks-bn-latest')) if (Number(e.getAttribute('mesid')) !== idx) e.classList.remove('tks-bn-latest');
    const mesEl = document.querySelector(`#chat .mes[mesid="${idx}"]`);
    mesEl?.classList.add('tks-bn-latest');
    // "Your tracker style": copies of that message's own tracker block, so every preset carries over.
    // Until Tracker Enhanced has drawn the block (or if the message isn't shown), the plain design stands in.
    const src = s.bannerLook !== 'plain' ? mesEl?.querySelector('.mes_tracker') : null;
    const srcRoot = src && (src.querySelector('.tracker_default_mes_template') || (src.children.length ? src : null));
    const styled = !!srcRoot;
    const mode = bnModeOf(s);
    const panel = mode !== 'banner';
    const tiles = dkTiles(mode, s);
    // 1.9.1: the open cast dock can step back through older trackers; a new tracker (or folding) returns it to the latest
    if (dkView != null && (dkViewLatest !== idx || dkView >= idx || !bnHasTracker(chat[dkView]))) dkView = null;
    const viewIdx = tiles && (dkCastLook(s) || colLook(s)) && !bnLoad(BN_DOCK_MIN, false) && dkView != null ? dkView : idx;
    const prevIdx = bnLastTracked(viewIdx - 1);
    const tracker = chat[viewIdx].tracker;
    const prev = prevIdx >= 0 ? chat[prevIdx].tracker : null;
    const sig = JSON.stringify([idx, viewIdx, tracker, prev, lkList(), bnMainCast(), s.bannerNpcs, s.bannerMarks, s.bannerMsgs, s.bannerLook, mode, s.dockSide, s.dockWidth, s.dockOver, s.timelineCount, tiles, s.dockLook, dkTab(), String(dkSel), dkNpcSel, s.colWidth, s.colCast, s.colDetails, s.colSize, colEdit && colEdit.field, colSetup, colRosterMore, colAwayOpen, JSON.stringify(colNoteDraft), chat.length, ptPick, scOpen, JSON.stringify(s.scColors || {}), s.scWxIcons, s.weatherMotion, s.ptTime, s.ptAfterPick, s.ptWidth, chat[chat.length - 1]?.is_user, chat[chat.length - 1]?.name, styled ? bnHash(srcRoot.innerHTML) : '', lwSig(), msBook()?.sig || '']);

    bnStrips(s, idx);
    let bar = document.getElementById('tks-banner');
    const look = tiles ? (s.dockLook === 'portrait' ? 'portrait' : s.dockLook === 'scene' ? 'scene' : colLook(s) ? 'column' : dkCastLook(s) ? 'cast' : 'tiles') : '';
    if (bar && (bar.dataset.mode !== mode || bar.dataset.look !== look)) { bar.remove(); bar = null; }   // moving between banner, window and dock, or the dock's designs
    const fresh = !bar;
    if (sig === bnLastSig && bar) return;
    bnLastSig = sig;
    const m = bnModel(tracker, prev);

    if (fresh) {
        bar = document.createElement('div');
        bar.id = 'tks-banner';
        bar.dataset.mode = mode;
        bar.dataset.look = look;
        bar.classList.add(`tks-bn-mode-${mode}`);
        if (tiles) {
            // the tiles dock: a pull tab on the chat side, the title bar, the panel's body, and the rail shown when folded
            bar.classList.add('tks-bn-panel', 'tks-dk');
            if (look === 'cast' || look === 'column' || look === 'portrait' || look === 'scene') bar.classList.add('tks-dkc');
            if (look === 'column' || look === 'portrait' || look === 'scene') bar.classList.add('tks-col');
            if (look === 'portrait') bar.classList.add('tks-pt');
            if (look === 'scene') bar.classList.add('tks-sc');
            bar.setAttribute('role', 'complementary');
            bar.setAttribute('aria-label', 'Scene tracker');
            bar.innerHTML = '<button type="button" class="tks-dk-tab" data-bn="min"></button><div class="tks-bn-head"></div><div class="tks-bn-body tks-dk-body"></div><div class="tks-dk-rail" role="group" aria-label="Scene"></div>';
            document.body.append(bar);
        } else if (panel) {
            // window and dock: a title bar, then the scene and the details together, scrolling
            bar.classList.add('tks-bn-panel');
            bar.setAttribute('role', 'complementary');
            bar.setAttribute('aria-label', 'Scene tracker');
            bar.innerHTML = '<div class="tks-bn-head"></div><div class="tks-bn-body"><div class="tks-bn-line"></div><div class="tks-bn-sheet" id="tks-bn-sheet"></div></div>';
            document.body.append(bar);
            if (mode === 'float') bnFloatPlace(bar);
        } else {
            const chatEl = document.getElementById('chat');
            if (!chatEl?.parentElement) return;
            bar.innerHTML = '<div class="tks-bn-line"></div><div class="tks-bn-sheet" id="tks-bn-sheet" hidden></div>';
            chatEl.parentElement.insertBefore(bar, chatEl);
        }
        bnBind(bar);
        if (look === 'column' || look === 'portrait' || look === 'scene') colBind(bar);
    }
    bnDockClasses(mode, s);
    bar.classList.toggle('is-left', mode === 'dock' && s.dockSide === 'left');
    bar.classList.toggle('is-min', mode === 'float' ? !!bnLoad(BN_FLOAT_MIN, false) : mode === 'dock' && !!bnLoad(BN_DOCK_MIN, false));
    if (tiles) {
        bar.dataset.mesid = String(viewIdx);
        bar.dataset.latest = String(idx);
        bar.classList.toggle('is-old', viewIdx !== idx);
        bar.classList.add('is-open');
        dkRender(bar, m, s, mode);
        return;
    }
    const present = m.lists.find(l => l.present);
    const marks = s.bannerMarks !== false;
    const n = m.changes.filter(c => !c.hidden).length;
    const elapsed = bnNoElapsed(m.elapsed) ? '' : `<span class="tks-bn-elapsed">+${esc(bnShortElapsed(m.elapsed))}</span>`;
    const switcher = `<span class="tks-bn-modes" role="group" aria-label="Show as">${BN_MODES.map(([k]) => `<button type="button" class="tks-bn-btn${k === mode ? ' is-on' : ''}" data-bn="mode" data-mode="${k}" aria-pressed="${k === mode}" title="${BN_MODE_NAME[k]}" aria-label="${BN_MODE_NAME[k]}"><i class="fa-solid ${BN_MODE_ICON[k]}" aria-hidden="true"></i></button>`).join('')}</span>`;
    const countHtml = marks && n ? `<span class="tks-bn-count" title="${n} ${n === 1 ? 'field' : 'fields'} changed in the latest message"><span class="tks-bn-dot"></span><span class="tks-bn-wide">${n} changed</span></span>` : '';
    const editHtml = '<button type="button" class="tks-bn-btn" data-bn="edit" title="Open this tracker in Tracker Enhanced (edit or regenerate)" aria-label="Edit tracker"><i class="fa-solid fa-pen" aria-hidden="true"></i></button>';
    if (panel) {
        const min = bar.classList.contains('is-min');
        const minIcon = mode === 'float' ? (min ? 'fa-window-restore' : 'fa-window-minimize') : (min ? (s.dockSide === 'left' ? 'fa-chevron-right' : 'fa-chevron-left') : (s.dockSide === 'left' ? 'fa-chevron-left' : 'fa-chevron-right'));
        const minName = mode === 'float' ? (min ? 'Show the window' : 'Shrink to the title bar') : (min ? 'Open the dock' : 'Fold the dock to the edge');
        bar.querySelector('.tks-bn-head').innerHTML = `
            ${mode === 'float' ? '<i class="fa-solid fa-grip-vertical tks-bn-grip" aria-hidden="true"></i>' : ''}
            <span class="tks-bn-title">Scene</span>
            ${countHtml}
            <span class="tks-bn-gap"></span>
            ${editHtml}
            ${switcher}
            ${mode === 'dock' ? `<button type="button" class="tks-bn-btn" data-bn="side" title="Move the dock to the ${s.dockSide === 'left' ? 'right' : 'left'}" aria-label="Move the dock to the ${s.dockSide === 'left' ? 'right' : 'left'}"><i class="fa-solid fa-arrow-right-arrow-left" aria-hidden="true"></i></button>` : ''}
            <button type="button" class="tks-bn-btn tks-bn-minbtn" data-bn="min" title="${minName}" aria-label="${minName}" aria-expanded="${!min}"><i class="fa-solid ${minIcon}" aria-hidden="true"></i></button>`;
    }
    bar.querySelector('.tks-bn-line').innerHTML = `
        <div class="tks-bn-chips"${panel ? '' : ` role="button" tabindex="0" aria-controls="tks-bn-sheet" aria-expanded="${bnOpen}" title="Show the scene details"`}>
          <span class="tks-bn-plain">
          ${m.chips.map((c, i) => bnChip(c) + (c.kind === 'time' && elapsed && !m.chips.slice(0, i).some(x => x.kind === 'time') ? elapsed : '')).join('')}
          ${present ? `<span class="tks-bn-chip" data-kind="present" title="${esc(present.items.map(x => x.name).join(', '))}"><i class="fa-solid fa-user-group" aria-hidden="true"></i><span class="tks-bn-chip-text">${present.items.length}<span class="tks-bn-wide"> present</span></span></span>` : ''}
          ${m.away?.items.length ? `<span class="tks-bn-chip" data-kind="away" title="Off-screen:\n${esc(bnAwayTitle(m.away))}"><i class="fa-solid fa-map-location-dot" aria-hidden="true"></i><span class="tks-bn-chip-text">${m.away.items.length}<span class="tks-bn-wide"> off-screen</span></span>${marks && m.away.changed ? '<span class="tks-bn-dot"></span>' : ''}</span>` : ''}
          </span>
        </div>
        ${panel ? '' : `${countHtml}
        ${editHtml}
        ${switcher}
        <button type="button" class="tks-bn-btn tks-bn-toggle" data-bn="toggle" aria-controls="tks-bn-sheet" aria-expanded="${bnOpen}" aria-label="${bnOpen ? 'Hide' : 'Show'} the scene details"><i class="fa-solid fa-chevron-down" aria-hidden="true"></i></button>`}`;
    bar.dataset.mesid = String(idx);
    bar.classList.toggle('is-styled', styled);
    bar.classList.toggle('tks-bn-npcs-names', s.bannerNpcs === 'names');
    bar.classList.toggle('tks-bn-npcs-hide', s.bannerNpcs === 'hide');
    const sheet = bar.querySelector('.tks-bn-sheet');
    if (styled) {
        // the line: a copy of the block's top line (the pills); phones keep the plain one-line chips
        const line = document.createElement('div');
        line.className = 'mes_tracker tks-bn-trk tks-bn-trk-line';
        // the top line and the Present line side by side: Present follows Weather while there's room,
        // and the banner grows a second line when there isn't (it stays out of the details)
        const pills = srcRoot.querySelector(':scope > .trk-pills')?.cloneNode(true);
        const present = srcRoot.querySelector(':scope > .trk-present')?.cloneNode(true);
        if (pills && present) {
            // the Present pill becomes the last pill of the top line (after Weather), so the line's own
            // separators and wrapping treat it like the others; its icon and wording are restored in CSS
            const moved = present.querySelectorAll('.trk-pill');
            if (moved.length) for (const pill of moved) { pill.classList.add('tks-bn-present'); pills.append(pill); }
            else { present.classList.add('tks-bn-present'); pills.append(present); }
        }
        // 1.12: "Off-screen · 8" at the end of the top line; the details list them
        if (m.away?.items.length) {
            const pill = document.createElement('span');
            pill.className = 'trk-pill tks-bn-awaypill';
            pill.title = `Off-screen:\n${bnAwayTitle(m.away)}`;
            pill.innerHTML = `<i class="fa-solid fa-map-location-dot" aria-hidden="true"></i> Off-screen · ${m.away.items.length}${marks && m.away.changed ? '<span class="tks-bn-dot"></span>' : ''}`;
            (pills || present)?.append(pill);
        }
        if (pills) line.append(pills);
        else if (present) line.append(present);
        if (line.childElementCount) bar.querySelector('.tks-bn-chips').append(line);
        else bar.classList.remove('is-styled');
        // the sheet: a copy of the whole block, opened, without the divider
        const copy = document.createElement('div');
        copy.className = 'mes_tracker tks-bn-trk tks-bn-trk-sheet';
        copy.append(srcRoot.cloneNode(true));
        copy.querySelectorAll('hr, .tks-bn-strip').forEach(e => e.remove());
        copy.querySelectorAll('details').forEach(d => { d.open = true; d.removeAttribute('data-tks-seen'); });
        copy.querySelectorAll('[id]').forEach(e => e.removeAttribute('id'));
        if (marks) bnMarkCopy(copy, m, line);
        if (m.away?.items.length) {
            // the template's own "Elsewhere:" line is one long string: the list replaces it
            for (const el of copy.querySelectorAll('.trk-present')) if (/^\s*(elsewhere|whereabouts|off-?screen|away)\b/i.test(el.textContent)) el.remove();
            copy.insertAdjacentHTML('beforeend', `<div class="tks-bn-sec tks-bn-awaysec"><h4 class="tks-bn-h">Off-screen (${m.away.items.length})</h4>${bnAwayList(m.away, marks, dkAvatarIndex(), false)}</div>`);
        }
        sheet.replaceChildren(copy);
        if (marks && n) sheet.insertAdjacentHTML('beforeend', '<p class="tks-bn-legend"><span class="tks-bn-dot"></span>changed in the latest message</p>');
    } else {
        sheet.innerHTML = bnSheet(m, s);
    }
    sheet.hidden = panel ? false : !bnOpen;   // the window and the dock always show the details
    bar.classList.toggle('is-open', panel || bnOpen);

}
// "Changes this turn" strips: on the newest tracked message, or on every tracked message shown,
// each compared with the tracker before it. A strip is only redrawn when its pair changed.
const bnHash = t => { let h = 5381; for (let i = 0; i < t.length; i++) h = (h * 33 + t.charCodeAt(i)) | 0; return String(h >>> 0); };
function bnStrips(s, idx) {
    const chat = ctx().chat || [];
    const want = new Map();
    if (s.bannerMsgs === 'strip' || s.bannerMsgs === 'stripall') {
        const els = s.bannerMsgs === 'strip'
            ? [document.querySelector(`#chat .mes[mesid="${idx}"]`)].filter(Boolean)
            : [...document.querySelectorAll('#chat .mes[mesid]')];
        for (const el of els) {
            const i = Number(el.getAttribute('mesid'));
            if (!bnHasTracker(chat[i])) continue;
            const p = bnLastTracked(i - 1);
            if (p < 0) continue;
            want.set(el, { i, sig: bnHash(JSON.stringify([chat[i].tracker, chat[p].tracker, s.bannerMarks])), prev: chat[p].tracker });
        }
    }
    for (const old of document.querySelectorAll('#chat .tks-bn-strip')) {
        const w = want.get(old.closest('.mes'));
        if (!w || old.dataset.sig !== w.sig) old.remove();
    }
    for (const [el, w] of want) {
        if (el.querySelector(`.tks-bn-strip[data-sig="${w.sig}"]`)) continue;
        const m = bnModel(chat[w.i].tracker, w.prev);
        if (!m.changes.some(c => !c.hidden)) continue;
        const holder = document.createElement('div');
        holder.innerHTML = bnStrip(m);
        const strip = holder.firstElementChild;
        strip.dataset.sig = w.sig;
        const text = el.querySelector('.mes_text');
        if (text) text.after(strip);
        else el.querySelector('.mes_block')?.append(strip);
    }
}
const bnNorm = t => String(t ?? '').replace(/\s+/g, ' ').trim().toLowerCase();
function bnMarkCopy(copy, m, line) {
    const dot = () => Object.assign(document.createElement('span'), { className: 'tks-bn-dot', title: 'Changed in the latest message' });
    const mark = el => { if (!el || el.classList.contains('tks-bn-changed')) return; el.classList.add('tks-bn-changed'); el.prepend(dot()); };
    // scene pills (time, place, weather) in the line and the sheet
    for (const c of m.chips) {
        if (!c.changed) continue;
        const v = bnNorm(c.value);
        for (const root of [line, copy]) {
            for (const pill of root.querySelectorAll('.trk-pills > *')) if (bnNorm(pill.textContent).includes(v)) { mark(pill); break; }
        }
    }
    // cards: find the card by its name, then the value that changed
    const cards = [...copy.querySelectorAll('.trk-card')];
    for (const g of m.groups) {
        for (const c of g.cards) {
            if (!c.changed) continue;
            const card = cards.find(el => bnNorm(el.querySelector('.trk-name')?.textContent) === bnNorm(c.name));
            if (!card) continue;
            if (c.isNew) { mark(card.querySelector('.trk-name')); continue; }
            const vals = [...card.querySelectorAll('.trk-v')];
            for (const r of c.rows) if (r.changed) mark(vals.find(el => bnNorm(el.textContent) === bnNorm(r.v)));
        }
    }
}
function scheduleBanner() {
    if (bnQueued) return;
    bnQueued = setTimeout(renderBanner, 60);
}
// 1.11.3: other extensions (Living World) can ask for a redraw; it only happens when something shown changed
window.TrackerStyles = Object.assign(window.TrackerStyles || {}, { refresh: () => scheduleBanner() });
function bnSetOpen(open) {
    bnOpen = open;
    const bar = document.getElementById('tks-banner');
    if (!bar || bar.dataset.mode !== 'banner') return;
    bar.classList.toggle('is-open', open);
    bar.querySelector('.tks-bn-sheet').hidden = !open;
    for (const b of bar.querySelectorAll('[aria-expanded]:not(.tks-bn-npctoggle)')) b.setAttribute('aria-expanded', String(open));
    bar.querySelector('.tks-bn-toggle')?.setAttribute('aria-label', `${open ? 'Hide' : 'Show'} the scene details`);
}
function bnBind(bar) {
    // the tiles dock remembers whether "changes this turn" is open
    bar.addEventListener('toggle', e => { if (e.target.classList?.contains('tks-dkc-fixes')) dkFixesOpen = e.target.open; }, true);
    bar.addEventListener('toggle', e => { if (e.target.classList?.contains('tks-dk-changes') && !e.target.classList.contains('tks-dk-awaybox')) bnStore(DK_CHANGES_KEY, e.target.open); }, true);
    bar.addEventListener('keydown', e => {
        if ((e.key === 'Enter' || e.key === ' ') && e.target.classList?.contains('tks-bn-chips')) { e.preventDefault(); bnSetOpen(!bnOpen); }
        // the cast dock's tabs: arrow keys move between them
        if (e.target.classList?.contains('tks-dkc-tab') && ['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) {
            e.preventDefault();
            const keys = dkTabs().map(([k]) => k);
            const i = keys.indexOf(e.target.dataset.tab);
            const next = e.key === 'Home' ? 0 : e.key === 'End' ? keys.length - 1 : (i + (e.key === 'ArrowRight' ? 1 : -1) + keys.length) % keys.length;
            bnStore(DK_TAB_KEY, keys[next]);
            bnLastSig = '';
            renderBanner();
            bar.querySelector(`.tks-dkc-tab[data-tab="${keys[next]}"]`)?.focus();
        }
    });
    bar.addEventListener('click', e => {
        const npc = e.target.closest('.tks-bn-npcs-names .tks-bn-trk-sheet .trk-npc');
        if (npc) { npc.classList.toggle('is-open'); return; }
        if (bar.dataset.mode === 'banner' && e.target.closest('.tks-bn-chips') && !e.target.closest('button')) { bnSetOpen(!bnOpen); return; }
        const t = e.target.closest('button');
        if (!t) return;
        if (t.dataset.bn === 'hist') {
            const latest = Number(bar.dataset.latest);
            const to = t.dataset.to === 'latest' ? latest : Number(t.dataset.to);
            dkView = to >= latest || !(to >= 0) ? null : to;
            dkViewLatest = latest;
            bnLastSig = '';
            renderBanner();
            const again = bar.querySelector(`[data-bn="hist"][data-dir="${t.dataset.dir}"]:not([disabled])`) || bar.querySelector('.tks-dkc-post');
            again?.focus();
            return;
        }
        // 1.16.1: Timeline footer → Chronicle's workspace
        if (t.dataset.bn === 'chronicle-open') { chrOpen(); return; }
        if (t.dataset.bn === 'chronicle-threads') { chrOpen({ view: 'all', section: 'threads' }); return; }
        if (t.dataset.bn === 'chronicle-person') { chrOpen({ view: 'all', section: 'memories', person: t.dataset.name }); return; }
        if (t.dataset.bn === 'chronicle') { try { globalThis.Chronicle?.open?.({ mode: 'float', view: 'all', section: 'timeline' }); } catch (err) { console.warn('[Tracker Styles] Chronicle:', err); } return; }
        if (t.dataset.bn === 'min' || (t.classList.contains('tks-dk-tab') && !bar.classList.contains('is-min'))) dkView = null;
        if (t.dataset.bn === 'mode' || t.dataset.bn === 'side') {
            const s = settings();
            if (t.dataset.bn === 'mode') s.bannerMode = t.dataset.mode;
            else s.dockSide = s.dockSide === 'left' ? 'right' : 'left';
            ctx().saveSettingsDebounced();
            try { syncPanel(); } catch { /* panel not built */ }
            bnLastSig = '';
            renderBanner();
            return;
        }
        if (t.dataset.bn === 'open') {
            if (t.dataset.tab) bnStore(DK_TAB_KEY, t.dataset.tab);
            bnStore(BN_DOCK_MIN, false);
            bnLastSig = '';
            renderBanner();
            bar.querySelector('.tks-dk-tab')?.focus();
            return;
        }
        if (t.dataset.bn === 'card') {
            const card = t.closest('.tks-dk-card');
            const name = t.dataset.name || card?.dataset.name;
            if (card && !t.dataset.name) {
                const open = card.classList.toggle('is-open');
                t.setAttribute('aria-expanded', String(open));
                dkOpenCards.set(name, open);
            } else {
                dkOpenCards.set(name, !dkOpenCards.get(name));
                bnLastSig = '';
                renderBanner();
            }
            return;
        }
        if (t.dataset.bn === 'tab') {
            bnStore(DK_TAB_KEY, t.dataset.tab);
            bnLastSig = '';
            renderBanner();
            bar.querySelector(`.tks-dkc-tab[data-tab="${t.dataset.tab}"]`)?.focus();
            return;
        }
        if (t.dataset.bn === 'pick' || t.dataset.bn === 'npc') {
            const name = t.dataset.name;
            if (t.dataset.bn === 'pick') dkSel = dkSel === name ? null : name;
            else dkNpcSel = dkNpcSel === name ? null : name;
            bnLastSig = '';
            renderBanner();
            bar.querySelector(`[data-bn="${t.dataset.bn}"][data-name="${CSS.escape(name)}"]`)?.focus();
            return;
        }
        if (t.dataset.bn === 'portrait') { ppOpen(t.dataset.name); return; }
        if (t.dataset.bn === 'thought') {
            const name = t.dataset.name || t.closest('.tks-dk-card')?.dataset.name;
            dkThToggle(name);
            bnLastSig = '';
            renderBanner();
            return;
        }
        if (t.dataset.bn === 'lock') {
            let path;
            try { path = JSON.parse(t.dataset.path); } catch { return; }
            const value = t.dataset.value ?? '';
            lkToggle(path, value).then(() => {
                bnLastSig = '';
                renderBanner();
                const now = lkGet(path);
                toastr.info(now ? `Locked: ${path.map(dkLabel).join(' · ')}. The tracker keeps this value until you unlock it.` : `Unlocked: ${path.map(dkLabel).join(' · ')}.`, 'Tracker Styles', { timeOut: 2500 });
            });
            return;
        }
        if (t.dataset.bn === 'npcs') {
            const sec = t.closest('.tks-dk-npcs');
            const open = sec.classList.toggle('is-open');
            t.setAttribute('aria-expanded', String(open));
            bnStore(DK_NPCS_KEY, open);
            return;
        }
        if (t.dataset.bn === 'min') {
            const key = bar.dataset.mode === 'float' ? BN_FLOAT_MIN : BN_DOCK_MIN;
            bnStore(key, !bnLoad(key, false));
            bnLastSig = '';
            renderBanner();
            return;
        }
        if (t.classList.contains('tks-bn-chips') || t.dataset.bn === 'toggle') { bnSetOpen(!bnOpen); return; }
        if (t.dataset.bn === 'edit') {
            const id = bar.dataset.mesid;
            const btn = document.querySelector(`#chat .mes[mesid="${id}"] .mes_tracker_button`);
            if (btn) btn.click();
            else toastr.info('That message isn\'t shown in the chat right now. Scroll up to load it, or use Tracker Enhanced from the wand menu.', 'Tracker Styles');
            return;
        }
        if (t.classList.contains('tks-bn-npctoggle')) {
            const sec = t.closest('.tks-bn-npcsec');
            const open = sec.classList.toggle('is-closed') === false;
            t.setAttribute('aria-expanded', String(open));
            try { localStorage.setItem(BN_NPC_KEY, open ? '1' : '0'); } catch { /* not available */ }
        }
    });
}
// ------------------------------------------------ the dock: tiles design ---
// 1.7: the dock as RPG Companion-style tiles. Folded, it's a rail of tiles on the edge
// (date, time, place, weather, who's present); open, a panel with the same tiles on
// top, the place, what changed, then the main cast as cards and the NPCs folded away.
// It reads the same model as the banner (bnModel), so nothing new is asked of Tracker Enhanced.
const DOCK_LOOKS = [
    ['portrait', 'Portrait column: the scene and one person large, the cast down the edge; Chronicle keeps its own column'],
    ['scene', 'Scene column: the date, time, place and weather as four tiles, then who is here as a short list; no pictures'],
    ['column', 'Story column: a wide column (30–40% of the screen) with the scene, the cast and Chronicle; the chat moves aside'],
    ['cast', 'Cast: the place as a title, tabs for cast, changes and scene, and portrait tiles'],
    ['tiles', 'Tiles: date, clock and weather tiles, then character cards'],
    ['classic', 'Classic: the scene line and the details, as in the banner'],
];
const DK_RAIL = 84;      // folded rail width
const DK_TAB = 26;       // the pull tab on the chat side
const DK_LABELS = { StateOfDress: 'State', PostureAndInteraction: 'Posture', NPCOutfit: 'Outfit', NPCDoing: 'Doing' };
const dkLabel = k => DK_LABELS[k] || bnLabel(k);
const DK_CHANGES_KEY = 'tks-dk-changes-open', DK_NPCS_KEY = 'tks-dk-npcs-open';
const dkTiles = (mode, s) => mode === 'dock' && s.dockLook !== 'classic';
const dkOpenCards = new Map();      // name → open, for this session
const dkThoughtsShown = new Set();  // names whose thoughts were revealed, for this session (Thoughts: button)
const dkThoughtsHidden = new Set(); // names whose thoughts were hidden again, for this session (Thoughts: shown)
// the docks follow the Thoughts setting: shown opens them, button keeps them behind the toggle, off leaves them out
function dkThShown(name) {
    const mode = thMode(settings());
    if (mode === 'off') return false;
    return mode === 'shown' ? !dkThoughtsHidden.has(name) : dkThoughtsShown.has(name);
}
function dkThToggle(name) {
    const set = thMode(settings()) === 'shown' ? dkThoughtsHidden : dkThoughtsShown;
    if (set.has(name)) set.delete(name); else set.add(name);
}

// "Tuesday, March 12, 2024, 7:55 PM" → its parts. Anything it can't read stays as text.
const DK_MONTHS = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'];
const DK_DAYS = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
function dkWhen(text) {
    const t = String(text || '');
    const out = { text: t, month: -1, day: null, year: '', weekday: '', clock: '', hour: null, minute: null };
    const { date, clock, zone } = bnSplitTime(t);
    out.clock = /\d/.test(clock) ? clock.trim() : '';
    out.zone = out.clock ? zone : '';
    const low = (date || t).toLowerCase();
    const mi = DK_MONTHS.findIndex(m => new RegExp(`\\b${m.slice(0, 3)}(${m.slice(3)})?\\b`).test(low));
    if (mi >= 0) {
        out.month = mi;
        const name = `${DK_MONTHS[mi].slice(0, 3)}(?:${DK_MONTHS[mi].slice(3)})?\\.?`;
        const d = low.match(new RegExp(`${name}\\s+(\\d{1,2})(?:st|nd|rd|th)?\\b`)) || low.match(new RegExp(`\\b(\\d{1,2})(?:st|nd|rd|th)?\\s+(?:of\\s+)?${name}`));
        if (d) out.day = Number(d[1]);
    }
    const y = low.match(/\b(\d{4})\b/);
    if (y) out.year = y[1];
    const wd = DK_DAYS.find(d => new RegExp(`\\b${d.slice(0, 3)}(${d.slice(3)})?\\b`).test(low));
    if (wd) out.weekday = wd[0].toUpperCase() + wd.slice(1, 3);
    const c = out.clock.match(/(\d{1,2}):(\d{2})(?::\d{2})?\s*([ap])?\.?m?\.?/i);
    if (c) {
        let h = Number(c[1]);
        const ap = (c[3] || '').toLowerCase();
        if (ap === 'p' && h < 12) h += 12;
        if (ap === 'a' && h === 12) h = 0;
        out.hour = h; out.minute = Number(c[2]);
    } else {
        // "evening", "dawn": an hour for the weather layer, no clock hands
        const words = [[/dawn|sunrise/, 6], [/morning/, 9], [/noon|midday/, 12], [/afternoon/, 15], [/dusk|sunset/, 19], [/evening/, 20], [/midnight/, 0], [/night/, 23]];
        const w = words.find(([re]) => re.test(low));
        if (w) out.hourGuess = w[1];
    }
    return out;
}
// "Drifting mist, rain thinning, 4°C" → the first part, and a temperature if there is one
function dkWeather(text) {
    const t = String(text || '').trim();
    const temp = t.match(/(-?\d+(?:\.\d+)?)\s*°\s*([CF])?/i);
    const parts = t.split(/\s*[,;]\s*/).filter(Boolean);
    const main = parts[0] ? parts[0][0].toUpperCase() + parts[0].slice(1) : '';
    const rest = parts.slice(1).filter(p => !temp || !p.includes(temp[0])).join(', ');
    return { text: t, main, rest, temp: temp ? `${temp[1]}°${(temp[2] || '').toUpperCase()}` : '' };
}
// "Medical Bay Three, Avengers Compound, Upstate New York" → the room, then the rest
function dkPlace(text) {
    const t = String(text || '').trim();
    const i = t.indexOf(',');
    return i < 0 ? { name: t, rest: '' } : { name: t.slice(0, i).trim(), rest: t.slice(i + 1).trim() };
}

// Avatars: the character's own (or the persona's), else initials on a colour from the name
const dkHue = n => { let h = 0; for (const ch of String(n)) h = (h * 31 + ch.charCodeAt(0)) % 360; return h; };
const dkInitial = n => (String(n).trim().match(/[A-Za-zÀ-ɏ\d]/) || ['?'])[0].toUpperCase();
// ----------------------------------------------------------- portraits ---
// Portraits come from two places:
//  * the card's gallery (the Gallery extension's pictures, user/images/<folder>/), for this card;
//  * a shared folder (settings.portraitFolder, default "Tracker Portraits"), for characters who turn up
//    across chats without a card of their own (Natasha, Bruce…).
// A pick is kept in settings.portraits: per card under the card's key, or for every chat under '*'.
// Without a pick, a picture named after the character is used: "Thor.png", "Thor - armour.png",
// "thor_2.webp", or any name containing "[Thor]" / "#Thor".
// Order: this card's pick → the pick for every chat → this card's gallery by name → the shared
// folder by name → the character's own avatar. (A deliberate pick beats a picture found by name.)
const PP_ALL = '*';
let ppGallery = { key: null, items: [], loading: null };
let ppShared = { folder: null, items: [], loading: null };
const ppSharedFolder = () => String(settings().portraitFolder || '').trim() || 'Tracker Portraits';
function ppCardKey() {
    const c = ctx();
    if (c.groupId) return `group:${c.groupId}`;
    const ch = c.characterId != null ? (c.characters || [])[c.characterId] : null;
    return ch?.avatar || null;
}
// the gallery folders: the open character's, or every group member's (the Gallery extension's own rule)
function ppFolders() {
    const c = ctx();
    const chars = c.characters || [];
    const override = c.extensionSettings?.gallery?.folders || {};
    const list = c.groupId
        ? chars.filter(ch => (c.groups || []).find(g => g.id === c.groupId)?.members?.includes(ch.avatar))
        : [chars[c.characterId]].filter(Boolean);
    return [...new Set(list.map(ch => override[ch.avatar] ?? ch.name).filter(Boolean))];
}
const ppHeaders = () => ctx().getRequestHeaders?.() || { 'Content-Type': 'application/json' };
async function ppList(folder) {
    const headers = ppHeaders();
    const out = [];
    try {
        const san = await fetch('/api/files/sanitize-filename', { method: 'POST', headers, body: JSON.stringify({ fileName: folder }) });
        const safe = san.ok ? (await san.json()).fileName : folder;
        const res = await fetch('/api/images/list', { method: 'POST', headers, body: JSON.stringify({ folder, sortField: 'date', sortOrder: 'asc' }) });
        if (!res.ok) return out;
        for (const file of await res.json()) {
            if (!/\.(png|jpe?g|webp|gif|avif|bmp)$/i.test(file)) continue;
            out.push({ file, folder: safe, src: `user/images/${encodeURIComponent(safe)}/${encodeURIComponent(file)}` });
        }
    } catch (e) { console.warn('[Tracker Styles] gallery:', e); }
    return out;
}
async function ppLoadShared(force = false) {
    const folder = ppSharedFolder();
    if (!force && ppShared.folder === folder) return ppShared.loading || ppShared.items;
    const job = ppList(folder).then(items => { if (ppSharedFolder() === folder) ppShared = { folder, items, loading: null }; return items; });
    ppShared = { folder, items: ppShared.folder === folder ? ppShared.items : [], loading: job };
    return job;
}
async function ppLoad(force = false) {
    const shared = ppLoadShared(force);
    const key = ppCardKey();
    if (!key) { ppGallery = { key: null, items: [], loading: null }; await shared; return []; }
    if (!force && ppGallery.key === key) { await shared; return ppGallery.loading || ppGallery.items; }
    const job = (async () => {
        const items = [];
        for (const folder of ppFolders()) items.push(...await ppList(folder));
        if (ppCardKey() === key) ppGallery = { key, items, loading: null };
        return items;
    })();
    ppGallery = { key, items: ppGallery.key === key ? ppGallery.items : [], loading: job };
    await shared;
    return job;
}
// a picture named after this character, among these
function ppAutoIn(items, name) {
    const n = String(name || '').trim().toLowerCase();
    if (!n || !items?.length) return null;
    const first = n.split(/\s+/)[0];
    const esc2 = x => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const tag = new RegExp(`(^|[\\[#(\\s_-])(${esc2(n)}|${esc2(first)})([\\])\\s_.-]|$)`, 'i');
    const base = f => f.replace(/\.[^.]+$/, '').toLowerCase();
    const it = items.find(i => base(i.file) === n || base(i.file) === first)
        || items.find(i => new RegExp(`\\[(${esc2(n)}|${esc2(first)})\\]|#(${esc2(n)}|${esc2(first)})\\b`, 'i').test(i.file))
        || items.find(i => !/[\[#]/.test(i.file) && tag.test(base(i.file)) && base(i.file).startsWith(first));   // tagged files count only for their tags
    return it?.src || null;
}
function ppAuto(name) { return ppGallery.key === ppCardKey() ? ppAutoIn(ppGallery.items, name) : null; }
function ppPicked(scope, name) {
    const n = String(name || '').trim().toLowerCase();
    const map = (scope && settings().portraits?.[scope]) || {};
    return map[n] || map[n.split(/\s+/)[0]] || null;
}
function ppFor(name) {
    if (!String(name || '').trim()) return null;
    const key = ppCardKey();
    if (ppShared.folder !== ppSharedFolder() && !ppShared.loading) ppLoadShared().then(() => { bnLastSig = ''; scheduleBanner(); });   // the folder setting changed
    return (key && ppPicked(key, name)) || ppPicked(PP_ALL, name) || ppAuto(name)
        || (ppShared.folder === ppSharedFolder() ? ppAutoIn(ppShared.items, name) : null);
}
function ppSet(name, src, scope) {
    const s = settings();
    if (!scope) return;
    s.portraits = s.portraits && typeof s.portraits === 'object' ? s.portraits : {};
    const map = { ...(s.portraits[scope] || {}) };
    const n = String(name).trim().toLowerCase();
    if (src) map[n] = src; else delete map[n];
    if (Object.keys(map).length) s.portraits[scope] = map; else delete s.portraits[scope];
    ctx().saveSettingsDebounced();
    bnLastSig = '';
    scheduleBanner();
}
// upload pictures into the shared folder, named after the character unless told otherwise
async function ppUpload(files, name, nameThem) {
    const folder = ppSharedFolder();
    const taken = new Set(ppShared.items.map(i => i.file.replace(/\.[^.]+$/, '').toLowerCase()));
    const saved = [];
    for (const f of files) {
        const ext = (f.name.match(/\.([^.]+)$/)?.[1] || f.type.split('/')[1] || 'png').toLowerCase().replace('jpeg', 'jpg');
        let base = nameThem ? String(name).trim() : f.name.replace(/\.[^.]+$/, '');
        if (taken.has(base.toLowerCase())) { let k = 2; while (taken.has(`${base} ${k}`.toLowerCase())) k++; base = `${base} ${k}`; }
        taken.add(base.toLowerCase());
        const data = await new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(String(r.result).split(',')[1]); r.onerror = no; r.readAsDataURL(f); });
        const res = await fetch('/api/images/upload', { method: 'POST', headers: ppHeaders(), body: JSON.stringify({ image: data, format: ext, filename: base, ch_name: folder }) });
        if (res.ok) saved.push(base); else toastr.warning(`Couldn't save ${f.name}`, 'Tracker Styles');
    }
    await ppLoadShared(true);
    bnLastSig = '';
    scheduleBanner();
    return saved;
}
// the picker: this card's gallery, the shared portraits, the character's own avatar, and an upload
// 1.13.3: the active character card's own picture (every member's in a group chat), full size, for the picker
function ppCardPictures() {
    try {
        const c = ctx();
        const chars = c.characters || [];
        let list = [];
        if (c.groupId) {
            const g = (c.groups || []).find(x => String(x.id) === String(c.groupId));
            list = (g?.members || []).map(av => chars.find(ch => ch.avatar === av)).filter(Boolean);
        } else if (c.characterId != null && chars[c.characterId]) list = [chars[c.characterId]];
        return list.filter(ch => ch.avatar && ch.avatar !== 'none')
            .map(ch => ({ src: `/characters/${encodeURIComponent(ch.avatar)}`, name: ch.name || ch.avatar }));
    } catch { return []; }
}
async function ppOpen(name) {
    document.getElementById('tks-pp')?.remove();
    const box = document.createElement('div');
    box.id = 'tks-pp';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'true');
    box.setAttribute('aria-label', `Portrait for ${name}`);
    box.innerHTML = `<div class="tks-pp-win"><div class="tks-pp-head"><b>Portrait for ${esc(name)}</b><span class="tks-bn-gap"></span><button type="button" class="tks-bn-btn" data-pp="close" aria-label="Close"><i class="fa-solid fa-xmark" aria-hidden="true"></i></button></div><div class="tks-pp-body"><p class="tks-pp-note">Loading the pictures…</p></div></div>`;
    document.body.append(box);
    let scope = ppPicked(ppCardKey(), name) ? 'card' : 'all';   // where a pick is saved
    const close = () => { box.remove(); document.removeEventListener('keydown', key, true); };
    const key = e => { if (e.key === 'Escape') { e.stopPropagation(); close(); } };
    document.addEventListener('keydown', key, true);
    const first = String(name).trim().split(/\s+/)[0];
    const draw = () => {
        const card = ppCardKey();
        const pickedCard = card ? ppPicked(card, name) : null;
        const pickedAll = ppPicked(PP_ALL, name);
        const current = ppFor(name);
        const own = dkAvatarIndex.base ? dkAvatarIndex.base(name) : null;
        const tile = (src, label, extra = '') => `<button type="button" class="tks-pp-pick${current === src ? ' is-on' : ''}" data-pp-src="${esc(src)}" aria-pressed="${current === src}" title="${esc(label)}">${extra || `<img src="${esc(src)}" alt="" loading="lazy">`}<span>${esc(label)}</span></button>`;
        const folders = ppFolders();
        const sharedName = ppSharedFolder();
        box.querySelector('.tks-pp-body').innerHTML = `
            <fieldset class="tks-pp-scope"><legend>Use the picture you pick</legend>
              <label><input type="radio" name="tks-pp-scope" value="all"${scope === 'all' ? ' checked' : ''}> In every chat (anyone named ${esc(first)})</label>
              <label><input type="radio" name="tks-pp-scope" value="card"${scope === 'card' ? ' checked' : ''}${card ? '' : ' disabled'}> On this card only</label>
            </fieldset>
            <div class="tks-pp-grid">
              ${tile('', pickedCard || pickedAll ? 'Back to automatic' : 'Automatic', `<span class="tks-pp-img">${own ? `<img src="${esc(own)}" alt="" loading="lazy">` : `<b>${esc(dkInitial(name))}</b>`}</span>`)}
              ${ppCardPictures().map(p => tile(p.src, `${p.name}'s card`)).join('')}
            </div>
            <h4 class="tks-pp-h">This card's gallery${folders.length ? ` <small>(${esc(folders.join(', '))})</small>` : ''}</h4>
            ${ppGallery.items.length ? `<div class="tks-pp-grid">${ppGallery.items.map(i => tile(i.src, i.file)).join('')}</div>` : '<p class="tks-pp-note">No pictures yet. Add some with the Gallery: wand menu → Show Gallery.</p>'}
            <h4 class="tks-pp-h">Shared portraits <small>(${esc(sharedName)}, for every chat)</small></h4>
            ${ppShared.items.length ? `<div class="tks-pp-grid">${ppShared.items.map(i => tile(i.src, i.file)).join('')}</div>` : '<p class="tks-pp-note">No shared pictures yet.</p>'}
            <div class="tks-pp-add">
              <label class="menu_button tks-pp-upload"><i class="fa-solid fa-upload" aria-hidden="true"></i>Add pictures<input type="file" accept="image/*" multiple hidden></label>
              <label class="tks-pp-nameit"><input type="checkbox" checked> Name them after ${esc(first)}, so they're used automatically</label>
            </div>
            <p class="tks-pp-note">Tip: a picture named after a character, such as <code>${esc(first)}.png</code> or with <code>[${esc(first)}]</code> in its name, is used for them automatically. You can also put pictures straight into <code>data/default-user/user/images/${esc(sharedName)}</code>.</p>`;
    };
    box.addEventListener('change', async e => {
        if (e.target.name === 'tks-pp-scope') { scope = e.target.value; return; }
        if (e.target.type === 'file' && e.target.files?.length) {
            const files = [...e.target.files];
            const nameThem = box.querySelector('.tks-pp-nameit input')?.checked;
            box.querySelector('.tks-pp-upload')?.classList.add('is-busy');
            const saved = await ppUpload(files, first, nameThem);
            if (!box.isConnected) return;
            if (saved.length) toastr.success(`Saved ${saved.join(', ')} to ${ppSharedFolder()}`, 'Tracker Styles');
            draw();
        }
    });
    box.addEventListener('click', e => {
        if (e.target === box || e.target.closest('[data-pp="close"]')) { close(); return; }
        const b = e.target.closest('[data-pp-src]');
        if (!b) return;
        const src = b.dataset.ppSrc || null;
        const card = ppCardKey();
        if (!src) { if (card) ppSet(name, null, card); ppSet(name, null, PP_ALL); }   // automatic again, everywhere
        else if (scope === 'card' && card) ppSet(name, src, card);
        else { if (card && ppPicked(card, name)) ppSet(name, null, card); ppSet(name, src, PP_ALL); }
        close();
    });
    await ppLoad(true);
    if (!box.isConnected) return;
    draw();
    box.querySelector('.tks-pp-pick.is-on, .tks-pp-pick')?.focus();
}

function dkAvatarIndex() {
    const c = ctx();
    const thumb = (type, file) => {
        try { if (typeof c.getThumbnailUrl === 'function') return c.getThumbnailUrl(type, file); } catch { /* fall through */ }
        return `/thumbnail?type=${type}&file=${encodeURIComponent(file)}`;
    };
    const exact = new Map(), first = new Map();
    const add = (name, url) => {
        const n = String(name || '').trim().toLowerCase();
        if (!n || !url) return;
        if (!exact.has(n)) exact.set(n, url);
        const w = n.split(/\s+/)[0];
        first.set(w, first.has(w) && first.get(w) !== url ? null : url);   // only when one character has that first name
    };
    // group members first, then the open character, then everyone else
    const chars = c.characters || [];
    const group = c.groupId ? (c.groups || []).find(g => g.id === c.groupId) : null;
    const members = group ? chars.filter(ch => group.members?.includes(ch.avatar)) : [];
    const open = c.characterId != null ? [chars[c.characterId]].filter(Boolean) : [];
    // 1.9: the full picture too, for the portrait tiles (the thumbnail is too small and cropped)
    const fullOf = new Map();
    for (const ch of [...members, ...open, ...chars]) if (ch?.avatar && ch.avatar !== 'none') { const t = thumb('avatar', ch.avatar); add(ch.name, t); if (!fullOf.has(t)) fullOf.set(t, `characters/${encodeURIComponent(ch.avatar)}`); }
    // the persona: the user's name
    const personas = c.powerUserSettings?.personas || {};
    const file = Object.keys(personas).find(f => personas[f] === c.name1);
    if (file) { const t = thumb('persona', file); exact.set(String(c.name1).trim().toLowerCase(), t); fullOf.set(t, `User Avatars/${encodeURIComponent(file)}`); }
    const find = name => {
        const n = String(name || '').trim().toLowerCase();
        return exact.get(n) || first.get(n) || first.get(n.replace(/\d+$/, '')) || null;
    };
    find.full = name => { const t = find(name); return t ? fullOf.get(t) || t : null; };
    // 1.10: a portrait picked or tagged in the card's gallery comes first, small and large
    const out = name => ppFor(name) || find(name);
    out.full = name => ppFor(name) || find.full(name);
    dkAvatarIndex.base = find.full;
    return out;
}
function dkAvatar(name, find, size = '') {
    const url = find(name);
    const style = `--dk-hue: ${dkHue(name)}`;
    return url
        ? `<span class="tks-dk-av${size}" style="${style}"><img src="${esc(url)}" alt="" loading="lazy" onerror="this.remove()"><b>${esc(dkInitial(name))}</b></span>`
        : `<span class="tks-dk-av${size}" style="${style}"><b>${esc(dkInitial(name))}</b></span>`;
}

function dkClockSvg(w, size = 28) {
    if (w.hour == null) return `<i class="fa-regular fa-clock tks-dk-ico" aria-hidden="true"></i>`;
    const ha = ((w.hour % 12) + w.minute / 60) * 30, ma = w.minute * 6;
    const hand = (a, len) => { const r = (a - 90) * Math.PI / 180; return `${(12 + Math.cos(r) * len).toFixed(2)} ${(12 + Math.sin(r) * len).toFixed(2)}`; };
    return `<svg class="tks-dk-clock" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 12L${hand(ha, 5)}"/><path d="M12 12L${hand(ma, 7.5)}" stroke-width="1.4"/></svg>`;
}

// The tiles, shared by the rail and the open panel. Each says what it shows to screen readers.
function dkTileData(m, s) {
    const chip = kind => m.chips.find(c => c.kind === kind);
    const marks = s.bannerMarks !== false;
    const time = chip('time'), place = chip('location'), wx = chip('weather');
    const present = m.lists.find(l => l.present);
    const w = dkWhen(time?.value);
    const elapsed = bnNoElapsed(m.elapsed) ? '' : `+${bnShortElapsed(m.elapsed)}`;
    return {
        w, elapsed, time, place, wx, present, marks,
        dot: on => (marks && on ? '<span class="tks-bn-dot" title="Changed in the latest message"></span>' : ''),
        weather: dkWeather(wx?.value), where: dkPlace(place?.value),
    };
}
function dkRail(d, n) {
    const { w } = d;
    const tiles = [];
    if (d.time) {
        const month = w.month >= 0 ? DK_MONTHS[w.month].slice(0, 3).toUpperCase() : '';
        tiles.push(month && w.day
            ? `<button type="button" class="tks-dk-tile tks-dk-cal" data-bn="open" aria-label="Date: ${esc(d.time.value)}">${d.dot(d.time.changed)}<span class="tks-dk-band">${month}</span><span class="tks-dk-big">${w.day}</span><span class="tks-dk-small">${esc([w.weekday, w.year].filter(Boolean).join(' · '))}</span></button>`
            : `<button type="button" class="tks-dk-tile" data-bn="open" aria-label="Date: ${esc(d.time.value)}">${d.dot(d.time.changed)}<i class="fa-regular fa-calendar tks-dk-ico" aria-hidden="true"></i><span class="tks-dk-small tks-dk-clamp">${esc(bnSplitTime(d.time.value).date || d.time.value)}</span></button>`);
        if (w.clock || d.elapsed) tiles.push(`<button type="button" class="tks-dk-tile" data-bn="open" aria-label="Time: ${esc(w.clock || d.time.value)}${d.elapsed ? `, ${esc(d.elapsed)}` : ''}">${dkClockSvg(w, 24)}<span class="tks-dk-mono">${esc(w.clock.replace(/\s*([AP])\.?M\.?$/i, '').trim() || '—')}</span>${d.elapsed ? `<span class="tks-dk-chg">${esc(d.elapsed)}</span>` : ''}</button>`);
    }
    if (d.place) tiles.push(`<button type="button" class="tks-dk-tile" data-bn="open" aria-label="Location: ${esc(d.place.value)}">${d.dot(d.place.changed)}<i class="fa-solid fa-location-dot tks-dk-ico" aria-hidden="true"></i><span class="tks-dk-small tks-dk-clamp">${esc(d.where.name)}</span></button>`);
    if (d.wx) tiles.push(`<button type="button" class="tks-dk-tile" data-bn="open" aria-label="Weather: ${esc(d.wx.value)}">${d.dot(d.wx.changed)}<i class="fa-solid ${bnWeatherIcon(d.wx.value)} tks-dk-ico" aria-hidden="true"></i><span class="tks-dk-small tks-dk-clamp">${esc(d.weather.main)}${d.weather.temp ? ` · ${esc(d.weather.temp)}` : ''}</span></button>`);
    if (d.present) {
        const find = dkAvatarIndex();
        const changed = d.present.items.some(x => x.changed);
        tiles.push(`<button type="button" class="tks-dk-tile" data-bn="open" aria-label="${d.present.items.length} present: ${esc(d.present.items.map(x => x.name).join(', '))}">${d.dot(changed)}<span class="tks-dk-stack">${d.present.items.slice(0, 3).map(x => dkAvatar(x.name, find, ' is-xs')).join('')}</span><span class="tks-dk-small">${d.present.items.length} present</span></button>`);
    }
    return `${tiles.join('')}<span class="tks-dk-fill"></span>
        ${d.marks && n ? `<button type="button" class="tks-dk-tile tks-dk-count" data-bn="open" data-tab="scene" aria-label="${n} ${n === 1 ? 'change' : 'changes'} this turn"><span class="tks-dk-mono">${n}</span><span class="tks-dk-small">changed</span></button>` : ''}
        <button type="button" class="tks-dk-tile tks-dk-edit" data-bn="edit" title="Open this tracker in Tracker Enhanced (edit or regenerate)" aria-label="Edit tracker"><i class="fa-solid fa-pen" aria-hidden="true"></i></button>`;
}
function dkStatus(d) {
    const { w } = d;
    const tiles = [];
    if (d.time) {
        tiles.push(w.month >= 0 && w.day
            ? `<div class="tks-dk-tile tks-dk-cal" role="group" aria-label="Date: ${esc(d.time.value)}">${d.dot(d.time.changed)}<span class="tks-dk-band">${DK_MONTHS[w.month].toUpperCase()}</span><span class="tks-dk-big">${w.day}</span><span class="tks-dk-small">${esc([w.weekday, w.year].filter(Boolean).join(' · '))}</span></div>`
            : `<div class="tks-dk-tile" role="group" aria-label="Date: ${esc(d.time.value)}">${d.dot(d.time.changed)}<i class="fa-regular fa-calendar tks-dk-ico" aria-hidden="true"></i><span class="tks-dk-small tks-dk-clamp">${esc(bnSplitTime(d.time.value).date || d.time.value)}</span></div>`);
        tiles.push(`<div class="tks-dk-tile" role="group" aria-label="Time: ${esc(w.clock || d.time.value)}">${dkClockSvg(w, 30)}<span class="tks-dk-mono">${esc(w.clock || '—')}</span>${d.elapsed ? `<span class="tks-dk-chg">${esc(d.elapsed)}</span>` : ''}</div>`);
    }
    // (1.8.2) the weather has its own line under the location, not a tile here
    if (d.present) {
        const find = dkAvatarIndex();
        tiles.push(`<div class="tks-dk-tile" role="group" aria-label="${d.present.items.length} present: ${esc(d.present.items.map(x => x.name).join(', '))}" title="${esc(d.present.items.map(x => x.name).join(', '))}">${d.dot(d.present.items.some(x => x.changed))}<span class="tks-dk-stack">${d.present.items.slice(0, 3).map(x => dkAvatar(x.name, find, ' is-xs')).join('')}</span><span class="tks-dk-big is-sm">${d.present.items.length}</span><span class="tks-dk-small">present</span></div>`);
    }
    return tiles.length ? `<div class="tks-dk-status" style="--dk-cols: ${tiles.length}">${tiles.join('')}</div>` : '';
}
// Locks (1.8): a field you lock keeps its value; Tracker Enhanced (local fieldRules patch) tells its
// model the value is fixed and writes it back after each generation. Kept per chat, in chat_metadata.
const LOCKS_KEY = 'trackerLocks';
const lkNorm = path => path.map(p => String(p).trim().toLowerCase()).join('\u0001');
function lkList() {
    const a = ctx().chatMetadata?.[LOCKS_KEY];
    return Array.isArray(a) ? a.filter(l => Array.isArray(l?.path) && l.path.length) : [];
}
const lkGet = path => lkList().find(l => lkNorm(l.path) === lkNorm(path));
async function lkToggle(path, value) {
    const c = ctx();
    const meta = c.chatMetadata;
    if (!meta || !c.chatId && !c.groupId) { toastr.info('Open a chat first.', 'Tracker Styles'); return; }
    const list = lkList();
    const i = list.findIndex(l => lkNorm(l.path) === lkNorm(path));
    if (i >= 0) list.splice(i, 1); else list.push({ path, value });
    meta[LOCKS_KEY] = list;
    try { await (c.saveMetadata ? c.saveMetadata() : c.saveMetadataDebounced?.()); } catch (e) { console.warn('[Tracker Styles] saving locks', e); }
}
// a lock button for one field: data-path is the field's path, data-value what it's locked to
function lkBtn(path, value, label) {
    const on = !!lkGet(path);
    const name = `${on ? 'Unlock' : 'Lock'} ${label}`;
    return `<button type="button" class="tks-dk-lock${on ? ' is-on' : ''}" data-bn="lock" data-path="${esc(JSON.stringify(path))}" data-value="${esc(value)}" aria-pressed="${on}" title="${on ? 'Locked: the tracker keeps this value. Click to unlock.' : 'Lock this value so the tracker keeps it'}" aria-label="${esc(name)}"><i class="fa-solid ${on ? 'fa-lock' : 'fa-lock-open'}" aria-hidden="true"></i></button>`;
}
const DK_HEALTH = /health|injur|wound|hurt|condition|ailment|status_?effects?/i;
// 1.13.4: everyday effects of effort or weather ("Slightly sweaty from drill", "Winded", "Tired") stay
// in the card, in a quieter style, but don't count as hurt. A value is minor when every part (split on
// ";") names only such things; one real injury or illness anywhere makes the whole value count.
// 1.22: plain exhaustion and soreness are minor too ("Exhausted", "Mild soreness in the right arm");
// "barely standing", "collapsing", "severe" and "extreme" still count as hurt.
const DK_MINOR = /\b(?:sweat\w*|flushed|red-faced|pink-cheeked|winded|out of breath|breathless|breathing (?:hard|heavily|fast|quickly|raggedly)|(?:heavy|hard|fast|quick|rapid|ragged|uneven|labou?red) breathing|short of breath|catching (?:his|her|their|a) breath|(?:from|after) (?:a|the|his|her|their|morning|an?) ?(?:run|jog|sprint|workout|training|sparring|spar|drill|practice|climb)|post-workout|panting|heart (?:racing|pounding)|pulse (?:racing|up|elevated)|adrenaline|tired|weary|sleepy|drowsy|yawning|jet-?lagged|damp|wet|soaked|rain-soaked|chilled|cold|warm|overheated|hungry|thirsty|stiff|muscles? (?:aching|burning|sore)|sore muscles|sore\w*|aching|achy|tipsy|mussed|disheveled|dishevelled|exhaust\w*|fatigue\w*|worn(?: |-)?out|drained|spent|run down|undercaffeinated|under-caffeinated|sleep-deprived|groggy)\b/i;
const DK_SERIOUS = /\b(?:cuts?|gash\w*|bleed\w*|blood\w*|bruis\w*|broken|fractur\w*|sprain\w*|strain\w*|wound\w*|stab\w*|shot|burn\w*|sunburn\w*|concuss\w*|fever\w*|ill|illness|sick\w*|a cold|flu|nause\w*|vomit\w*|poison\w*|injur\w*|pain\w*|limp\w*|bandag\w*|stitch\w*|swoll\w*|faint\w*|unconscious|collaps\w*|barely (?:standing|conscious|awake|able)|can'?t stand|severe\w*|extreme\w*|shock|hypotherm\w*|frostbit\w*|drunk|migraine|headache|scrap\w*|graz\w*|welts?|dislocat\w*|bitten|bites?|surg\w*|post-?op\w*|hospital\w*|sedat\w*|cast on)\b/i;
// 1.23.6: at rest or fine ("Deeply asleep", "Napping", "Healthy", "No injuries") is not health news: no mark.
// A part that says there is no injury counts as fine before the serious words are checked.
const DK_FINE = /\b(?:(?:deeply |sound(?:ly)? |fast |half-?|lightly |peacefully )?asleep|sleeping|slumbering|dozing|dozed off|napping|resting|at rest|relaxed|calm|comfortable|well-?rested|rested|refreshed|awake|alert|healthy|fine|well|okay|ok|unhurt|unharmed|uninjured|unscathed|in good (?:health|shape)|good health|normal|stable|recovered|no (?:visible )?(?:injur\w*|wounds?|pain|issues|complaints|change)|not (?:hurt|injured)|n\/a|none)\b/i;
const DK_NO_HARM = /^(?:no (?:visible )?(?:injur\w*|wounds?|pain|issues|complaints)|not (?:hurt|injured)|unhurt|unharmed|uninjured|unscathed)\b/i;
const dkHealthParts = v => String(v || '').split(/\s*[;\n]\s*/).map(p => p.trim()).filter(Boolean);
const dkFinePart = p => DK_NO_HARM.test(p) || (DK_FINE.test(p) && !DK_SERIOUS.test(p) && !DK_MINOR.test(p));
const dkFineHealth = v => { const parts = dkHealthParts(v); return parts.length > 0 && parts.every(dkFinePart); };
const dkMinorHealth = v => {
    const parts = dkHealthParts(v);
    return parts.length > 0 && parts.every(p => dkFinePart(p) || (DK_MINOR.test(p) && !DK_SERIOUS.test(p)));
};
const dkHealthRow = (r, marks, lock) => `<div class="tks-dk-health${dkMinorHealth(r.v) ? ' is-minor' : ''}${marks && r.changed ? ' is-changed' : ''}"><i class="fa-solid ${dkMinorHealth(r.v) ? 'fa-droplet' : 'fa-heart-pulse'}" aria-hidden="true"></i><span><span class="tks-dk-sr">${esc(dkLabel(r.key))}: </span>${esc(r.v)}</span>${lock}</div>`;
const DK_THOUGHT = /thought|thinking|inner|mind/i;
const DK_SUMMARY = /posture|position|doing|action|activity/i;
function dkCard(c, find, d, npc, field) {
    const marks = d.marks;
    const health = c.rows.filter(r => DK_HEALTH.test(r.key));
    const thought = thMode(settings()) === 'off' ? null : c.rows.find(r => DK_THOUGHT.test(r.key));
    const rows = c.rows.filter(r => !health.includes(r) && !DK_THOUGHT.test(r.key));
    const open = dkOpenCards.has(c.name) ? dkOpenCards.get(c.name) : (!npc && marks && c.changed);
    const summary = (rows.find(r => DK_SUMMARY.test(r.key)) || rows[0])?.v || '';
    const shown = dkThShown(c.name);
    return `<div class="tks-dk-card${npc ? ' is-npc' : ''}${open ? ' is-open' : ''}${marks && c.changed ? ' is-changed' : ''}" data-name="${esc(c.name)}">
        <button type="button" class="tks-dk-card-head" data-bn="card" aria-expanded="${open}">
          ${dkAvatar(c.name, find, npc ? ' is-sm' : '')}
          <span class="tks-dk-card-name">${esc(c.name)}</span>${d.dot(c.changed)}
          <span class="tks-dk-card-sum">${esc(summary)}</span>
          <i class="fa-solid fa-chevron-down tks-dk-chev" aria-hidden="true"></i>
        </button>
        ${health.map(r => dkHealthRow(r, marks, field ? lkBtn([field, c.name, r.key], r.v, `${c.name}'s ${dkLabel(r.key).toLowerCase()}`) : '')).join('')}
        <div class="tks-dk-card-body">
          <div class="tks-dk-rows${field ? ' has-locks' : ''}">${rows.map(r => `<span class="tks-dk-k">${esc(dkLabel(r.key))}</span><span class="tks-dk-v${marks && r.changed ? ' is-changed' : ''}">${esc(r.v)}</span>${field && r.key ? lkBtn([field, c.name, r.key], r.v, `${c.name}'s ${dkLabel(r.key).toLowerCase()}`) : ''}`).join('')}</div>
          ${thought ? (shown
            ? `<div class="tks-dk-thought"><i class="fa-solid fa-eye-slash" aria-hidden="true" title="Shown to you here"></i><span>${esc(thought.v)}</span><button type="button" class="tks-dk-link" data-bn="thought" aria-label="Hide ${esc(c.name)}'s thoughts">Hide</button></div>`
            : `<button type="button" class="tks-dk-thought is-hidden" data-bn="thought"><i class="fa-solid fa-eye" aria-hidden="true"></i>Show ${esc(c.name)}'s thoughts</button>`) : ''}
          ${ppCardKey() ? `<button type="button" class="tks-dk-link tks-dk-ppbtn" data-bn="portrait" data-name="${esc(c.name)}"><i class="fa-solid fa-image-portrait" aria-hidden="true"></i>Portrait from the gallery</button>` : ''}
        </div>
      </div>`;
}
function dkBody(m, s, d) {
    const n = m.changes.length;
    const out = [dkStatus(d)];
    if (d.place) out.push(`<div class="tks-dk-place" title="${esc(d.place.value)}"><i class="fa-solid fa-location-dot tks-dk-ico" aria-hidden="true"></i><span><b>${esc(d.where.name)}</b>${d.where.rest ? `<small>${esc(d.where.rest)}</small>` : ''}</span>${d.dot(d.place.changed)}${d.place.field ? lkBtn([d.place.field], d.place.value, 'the location') : ''}</div>`);
    // the weather, under the location; it can be locked too (a storm that should last), time can't
    if (d.wx) out.push(`<div class="tks-dk-place is-weather" title="${esc(d.wx.value)}"><i class="fa-solid ${bnWeatherIcon(d.wx.value)} tks-dk-ico" aria-hidden="true"></i><span><small>Weather</small>${esc(d.wx.value)}</span>${d.dot(d.wx.changed)}${d.wx.field ? lkBtn([d.wx.field], d.wx.value, 'the weather') : ''}</div>`);
    // anything else at the top level (a mood, a quest…): one quiet line each
    if (m.away?.items.length) out.push(`<details class="tks-dk-changes tks-dk-awaybox"><summary><i class="fa-solid fa-chevron-right" aria-hidden="true"></i>${m.away.items.length} off-screen${d.marks && m.away.changed ? d.dot(true) : ''}</summary>${bnAwayList(m.away, d.marks, dkAvatarIndex(), true)}</details>`);
    for (const c of m.chips.filter(c => c.kind === 'other')) out.push(`<div class="tks-dk-place is-other"><i class="fa-solid fa-circle-info tks-dk-ico" aria-hidden="true"></i><span><small>${esc(c.label)}</small>${esc(c.value)}</span>${d.dot(c.changed)}${c.field ? lkBtn([c.field], c.value, c.label.toLowerCase()) : ''}</div>`);
    if (d.marks && n) {
        const open = bnLoad(DK_CHANGES_KEY, true);
        // a changed thought stays hidden here until it's shown on its card
        const shown = c => { const mm = String(c.label).match(/^(.*) · (.*)$/); return !mm || !DK_THOUGHT.test(mm[2]) || dkThShown(mm[1]); };
        out.push(`<details class="tks-dk-changes"${open ? ' open' : ''}><summary><i class="fa-solid fa-chevron-right" aria-hidden="true"></i>${n} ${n === 1 ? 'change' : 'changes'} this turn${d.elapsed ? ` · ${esc(d.elapsed)}` : ''}</summary><div class="tks-dk-changes-list">${m.changes.map(c => `<span class="tks-dk-k">${esc(c.label)}</span><span>${shown(c) ? esc(c.value) : '<em>(hidden)</em>'}</span>`).join('')}</div></details>`);
    }
    const locks = lkList();
    if (locks.length) {
        out.push(`<details class="tks-dk-locks"><summary><i class="fa-solid fa-lock" aria-hidden="true"></i>${locks.length} locked ${locks.length === 1 ? 'field' : 'fields'}</summary><div class="tks-dk-locks-list">${locks.map(l => `<span class="tks-dk-k">${esc(l.path.map(dkLabel).join(' · '))}</span><span>${esc(typeof l.value === 'string' ? l.value : JSON.stringify(l.value))}</span>${lkBtn(l.path, typeof l.value === 'string' ? l.value : JSON.stringify(l.value), l.path.join(' '))}`).join('')}</div></details>`);
    }
    const find = dkAvatarIndex();
    for (const g of m.groups.filter(g => !g.npc)) {
        out.push(`<section class="tks-dk-sec" aria-label="${esc(g.label)}"><h4 class="tks-dk-h">${g.label === 'Characters' ? 'Main cast' : esc(g.label)}</h4>${g.cards.map(c => dkCard(c, find, d, false, g.field)).join('')}</section>`);
    }
    if (s.bannerNpcs !== 'hide') {
        for (const g of m.groups.filter(g => g.npc)) {
            const open = bnLoad(DK_NPCS_KEY, false);
            const names = g.cards.map(c => c.name).join(', ');
            out.push(`<section class="tks-dk-sec tks-dk-npcs${open ? ' is-open' : ''}" aria-label="${esc(g.label)}">
              <button type="button" class="tks-dk-npctoggle" data-bn="npcs" aria-expanded="${open}"><i class="fa-solid fa-chevron-right" aria-hidden="true"></i><span><b>${esc(g.label)}</b> · ${esc(names)}</span>${d.dot(g.cards.some(c => c.changed))}</button>
              <div class="tks-dk-npc-list">${s.bannerNpcs === 'names'
                ? `<div class="tks-dk-npcnames">${g.cards.map(c => `<button type="button" class="tks-dk-npcname" data-bn="card" data-name="${esc(c.name)}" aria-pressed="${!!dkOpenCards.get(c.name)}">${esc(c.name)}${d.dot(c.changed)}</button>`).join('')}</div>` + g.cards.filter(c => dkOpenCards.get(c.name)).map(c => dkCard(c, find, d, true, g.field)).join('')
                : g.cards.map(c => dkCard(c, find, d, true, g.field)).join('')}</div>
            </section>`);
        }
    }
    return out.join('');
}
function dkRender(bar, m, s, mode) {
    if (colLook(s)) { colRender(bar, m, s, mode); return; }
    if (dkCastLook(s)) { dkCastRender(bar, m, s, mode); return; }
    const d = dkTileData(m, s);
    const n = d.marks ? m.changes.length : 0;
    const min = bar.classList.contains('is-min');
    const left = s.dockSide === 'left';
    const switcher = `<span class="tks-bn-modes" role="group" aria-label="Show as">${BN_MODES.map(([k]) => `<button type="button" class="tks-bn-btn${k === mode ? ' is-on' : ''}" data-bn="mode" data-mode="${k}" aria-pressed="${k === mode}" title="${BN_MODE_NAME[k]}" aria-label="${BN_MODE_NAME[k]}"><i class="fa-solid ${BN_MODE_ICON[k]}" aria-hidden="true"></i></button>`).join('')}</span>`;
    const tab = bar.querySelector('.tks-dk-tab');
    const tabName = min ? 'Open the scene panel' : 'Fold the scene panel to the edge';
    tab.setAttribute('aria-label', tabName);
    tab.title = tabName;
    tab.setAttribute('aria-expanded', String(!min));
    tab.innerHTML = `<i class="fa-solid ${min === left ? 'fa-chevron-right' : 'fa-chevron-left'}" aria-hidden="true"></i>`;
    bar.querySelector('.tks-bn-head').innerHTML = `
        <span class="tks-bn-title">Scene</span>
        ${n ? `<span class="tks-bn-count" title="${n} ${n === 1 ? 'field' : 'fields'} changed in the latest message"><span class="tks-bn-dot"></span>${n} changed</span>` : ''}
        <span class="tks-bn-gap"></span>
        <button type="button" class="tks-bn-btn" data-bn="edit" title="Open this tracker in Tracker Enhanced (edit or regenerate)" aria-label="Edit tracker"><i class="fa-solid fa-pen" aria-hidden="true"></i></button>
        ${switcher}
        <button type="button" class="tks-bn-btn" data-bn="side" title="Move the dock to the ${left ? 'right' : 'left'}" aria-label="Move the dock to the ${left ? 'right' : 'left'}"><i class="fa-solid fa-arrow-right-arrow-left" aria-hidden="true"></i></button>`;
    // only the visible half is drawn
    const rail = bar.querySelector('.tks-dk-rail'), body = bar.querySelector('.tks-bn-body');
    if (min) { rail.innerHTML = dkRail(d, n); body.innerHTML = ''; }
    else {
        const top = body.scrollTop;
        body.innerHTML = dkBody(m, s, d);
        rail.innerHTML = '';
        body.scrollTop = top;
    }
}

// ------------------------------------------------ the dock: cast design ---
// 1.9: the place as the panel's title (as Character Workspace's editors do), tabs for the cast, what
// changed and the scene, and the main cast as portrait tiles (as Persona Library does); the picked
// one's details open under them (1.11.2: under the row holding the picked portrait). 1.12: an Off-screen tab (Whereabouts). NPCs are pills, each showing its details when clicked.
// Everything takes the theme's colours, fonts and corners (Yggdrasil's --lrt-*, else SillyTavern's).
const DK_TAB_KEY = 'tks-dk-tab';
// 1.16: Changes moved into Scene; Timeline (milestones) is the fourth tab
const DK_TABS = [['cast', 'Cast'], ['away', 'Off-screen'], ['scene', 'Scene'], ['timeline', 'Timeline']];
// 1.12: the Elsewhere tab only when the tracker has whereabouts; 1.16: Timeline only when it has milestones
let dkHasAway = false, dkHasTimeline = false;
const dkTabs = () => DK_TABS.filter(([k]) => (k !== 'away' || dkHasAway) && (k !== 'timeline' || dkHasTimeline));
const dkTab = () => { let t = bnLoad(DK_TAB_KEY, 'cast'); if (t === 'changes') t = 'scene'; return dkTabs().some(([k]) => k === t) ? t : 'cast'; };
const dkCastLook = s => (s.dockLook || 'cast') === 'cast';
let dkSel;              // the main character whose details are open: undefined = not chosen yet (the first changed one), null = none
let dkNpcSel = null;    // the NPC whose details are open
let dkView = null;      // 1.9.1: the older message whose tracker the open dock shows (null = the latest)
let dkViewLatest = -1;  // the latest tracked message when dkView was set
// the next message with a tracker after `from`, or -1
function dkNextTracked(from) {
    const chat = ctx().chat || [];
    for (let i = Math.max(0, from); i < chat.length; i++) if (bnHasTracker(chat[i])) return i;
    return -1;
}
// "#13 ‹ ›": which message's tracker this is, with arrows to the one before and after
function dkHistory(at, latest) {
    const chat = ctx().chat || [];
    let k = 0, total = 0;
    for (let i = 0; i < chat.length; i++) if (bnHasTracker(chat[i])) { total++; if (i <= at) k++; }
    const before = bnLastTracked(at - 1);
    const after = at < latest ? dkNextTracked(at + 1) : -1;
    const old = at !== latest;
    const arrow = (dir, to, icon, name) => `<button type="button" class="tks-bn-btn tks-dkc-arrow" data-bn="hist" data-dir="${dir}" data-to="${to}"${to < 0 ? ' disabled' : ''} title="${name}" aria-label="${name}"><i class="fa-solid ${icon}" aria-hidden="true"></i></button>`;
    return `<div class="tks-dkc-nav" role="group" aria-label="Tracker history">
        ${arrow('prev', before, 'fa-chevron-left', before < 0 ? 'No earlier tracker' : `The tracker on message #${before}`)}
        <span class="tks-dkc-post" tabindex="-1" title="Message #${at}: tracker ${k} of ${total}">#${at}</span>
        ${arrow('next', after, 'fa-chevron-right', after < 0 ? 'This is the latest tracker' : `The tracker on message #${after}`)}
        ${old ? `<button type="button" class="tks-dkc-latest" data-bn="hist" data-dir="latest" data-to="latest" title="Back to the tracker on message #${latest}"><i class="fa-solid fa-angles-right" aria-hidden="true"></i>Latest</button>` : '<span class="tks-dkc-now">Latest</span>'}
      </div>`;
}
// the first clause of a long value: "Lying in bed, chin quivering" → "Lying in bed"
const dkShort = v => { const t = String(v || '').split(/\s*[,;.]\s+|\s+—\s+/)[0].trim(); return t.length > 42 ? `${t.slice(0, 40).trim()}…` : t; };

function dkPortrait(c, find, d, sel) {
    const health = c.rows.filter(r => DK_HEALTH.test(r.key) && r.v && !dkMinorHealth(r.v) && !dkFineHealth(r.v));
    const pose = (c.rows.find(r => DK_SUMMARY.test(r.key)) || c.rows.find(r => !DK_HEALTH.test(r.key) && !DK_THOUGHT.test(r.key)))?.v || '';
    const url = find.full(c.name);
    const label = [c.name, d.marks && c.changed ? 'changed this turn' : '', health.length ? 'hurt' : '', sel ? 'details shown' : ''].filter(Boolean).join(', ');
    return `<button type="button" class="tks-dkc-tile${sel ? ' is-sel' : ''}${d.marks && c.changed ? ' is-changed' : ''}" data-bn="pick" data-name="${esc(c.name)}" aria-pressed="${sel}" aria-label="${esc(label)}" title="${esc(c.name)}${pose ? ` · ${esc(pose)}` : ''}">
        <span class="tks-dkc-img" style="--dk-hue: ${dkHue(c.name)}"><b>${esc(dkInitial(c.name))}</b>${url ? `<img src="${esc(url)}" alt="" loading="lazy" onerror="this.remove()">` : ''}</span>
        ${d.dot(c.changed)}
        ${health.length ? '<span class="tks-dkc-hurt"><i class="fa-solid fa-heart-pulse" aria-hidden="true"></i>Hurt</span>' : ''}
        <span class="tks-dkc-cap"><b>${esc(c.name)}</b>${pose ? `<small>${esc(dkShort(pose))}</small>` : ''}</span>
      </button>`;
}
// one character's details: health, thoughts behind a button, then every field as a label over its value
// ───── 1.18: Chronicle in the dock (optional) ─────
// Chronicle keeps the past (relationships, promises, threads); the tracker keeps the present. The dock only
// shows what Chronicle holds, read through globalThis.Chronicle.state(); editing stays in Chronicle's window.
function chrState() { try { const st = globalThis.Chronicle?.state?.(); return st && Array.isArray(st.memories) ? st : null; } catch { return null; } }
const chrOpen = (o = {}) => { try { globalThis.Chronicle?.open?.({ mode: 'float', ...o }); } catch (e) { console.warn('[Tracker Styles] Chronicle:', e); } };
const chrCur = it => String(it?.v?.[it.v.length - 1]?.text ?? '').trim();
const chrSame = (a, b) => { const x = bnNorm(a), y = bnNorm(b); return !!x && !!y && (x === y || x.split(' ')[0] === y.split(' ')[0]); };
const chrAbout = (m, name) => (Array.isArray(m.about) ? m.about : []).some(n => chrSame(n, name));
/** Relationships and promises still in force for `name`. */
function chrFor(name) {
    const st = chrState();
    if (!st) return null;
    const live = st.memories.filter(m => !m.retired && chrAbout(m, name) && chrCur(m));
    const rel = live.filter(m => m.type === 'relationship').map(m => ({ with: (m.about || []).filter(n => !chrSame(n, name)).join(' & ') || 'Everyone', text: chrCur(m) }));
    const prom = live.filter(m => m.type === 'promise').map(m => ({ text: chrCur(m) }));
    return rel.length || prom.length ? { rel, prom } : null;
}
function chrCardHtml(name) {
    const r = chrFor(name);
    if (!r) return '';
    const rows = [
        ...r.rel.map(x => `<div class="tks-chr-row"><span class="tks-chr-k"><i class="fa-solid fa-heart-pulse" aria-hidden="true"></i>With ${esc(x.with)}</span><span class="tks-chr-v" title="${esc(x.text)}">${esc(x.text)}</span></div>`),
        ...r.prom.map(x => `<div class="tks-chr-row is-promise"><span class="tks-chr-k"><i class="fa-solid fa-handshake" aria-hidden="true"></i>Promised</span><span class="tks-chr-v" title="${esc(x.text)}">${esc(x.text)}</span></div>`),
    ];
    return `<div class="tks-chr" aria-label="From Chronicle">${rows.join('')}<button type="button" class="tks-chr-src" data-bn="chronicle-person" data-name="${esc(name)}" title="Everything Chronicle has on ${esc(name)}"><i class="fa-solid fa-book-open" aria-hidden="true"></i>Chronicle</button></div>`;
}
/** "in 3 days" / "2 h ago" between two tracker times, or ''. */
function chrRel(when, nowText) {
    const nw = dkWhen(nowText || '');
    const ww = dkWhen(when || '');
    const now = msStamp(nw, ''), at = msStamp(ww, nw.year);
    if (now == null || at == null) return { text: '', late: false };
    if (ww.hour == null) { // a day without a time: count days, not hours to midnight
        const dd = Math.floor(at / 1440) - Math.floor(now / 1440);
        if (dd === 0) return { text: 'today', late: false };
        if (dd === 1) return { text: 'tomorrow', late: false };
        if (dd === -1) return { text: 'yesterday', late: true };
        return dd > 0 ? { text: `in ${dd} days`, late: false } : { text: `${-dd} days ago`, late: true };
    }
    const d = at - now;
    if (Math.abs(d) < 1) return { text: 'now', late: false };
    const a = msAgo(Math.abs(d));
    return d > 0 ? { text: `in ${a.replace(/ ago$/, '')}`, late: false } : { text: a, late: true };
}
/** The Scene tab's "Coming up": open threads, soonest due first, overdue in orange. */
function chrComingUp(nowText) {
    const st = chrState();
    if (!st) return '';
    // 1.19: Chronicle works out the due times (time zones included); this only shows them
    let cu = null;
    try { cu = typeof globalThis.Chronicle?.comingUp === 'function' ? globalThis.Chronicle.comingUp({ now: nowText || '', max: 4 }) : null; } catch (e) { console.warn('[Tracker Styles] Chronicle threads:', e); }
    if (cu) {
        if (!cu.total) return '';
        const more = cu.total - cu.rows.length;
        const rows = cu.rows.map(t => {
            const due = t.due ? `<span class="tks-chr-due${t.late ? ' is-late' : ''}">${t.late ? 'was due' : 'due'} ${esc(t.due)}${t.rel ? ` · ${esc(t.rel)}` : ''}</span>` : '';
            return `<li class="tks-chr-thread${t.late ? ' is-late' : ''}" title="${esc(t.text)}"><span class="tks-chr-title">${esc(t.title || t.text.slice(0, 60))}</span>${due}</li>`;
        }).join('');
        return `<section class="tks-dkc-sec tks-chr-coming" aria-label="Coming up"><h4 class="tks-dk-h">Coming up · ${cu.total}</h4><ul class="tks-chr-threads" role="list">${rows}</ul>
        <button type="button" class="tks-bn-btn tks-ms-more" data-bn="chronicle-threads"><i class="fa-solid fa-route" aria-hidden="true"></i><span>${more ? `${more} more · ` : ''}Open threads in Chronicle</span></button></section>`;
    }
    const open = (st.threads || []).filter(t => t.status === 'open');
    if (!open.length) return '';
    const nw = dkWhen(nowText || '');
    const at = t => (t.due ? msStamp(dkWhen(t.due), nw.year) : null);
    const sorted = open.map((t, i) => ({ t, i, a: at(t) })).sort((x, y) => (x.a ?? Infinity) - (y.a ?? Infinity) || x.i - y.i).map(x => x.t);
    const max = 4, shown = sorted.slice(0, max), more = sorted.length - shown.length;
    const rows = shown.map(t => {
        const r = t.due ? chrRel(t.due, nowText) : { text: '', late: false };
        const due = t.due ? `<span class="tks-chr-due${r.late ? ' is-late' : ''}">${r.late ? 'was due' : 'due'} ${esc(t.due)}${r.text ? ` · ${esc(r.text)}` : ''}</span>` : '';
        return `<li class="tks-chr-thread${r.late ? ' is-late' : ''}" title="${esc(chrCur(t))}"><span class="tks-chr-title">${esc(t.title || chrCur(t).slice(0, 60))}</span>${due}</li>`;
    }).join('');
    return `<section class="tks-dkc-sec tks-chr-coming" aria-label="Coming up"><h4 class="tks-dk-h">Coming up · ${open.length}</h4><ul class="tks-chr-threads" role="list">${rows}</ul>
        <button type="button" class="tks-bn-btn tks-ms-more" data-bn="chronicle-threads"><i class="fa-solid fa-route" aria-hidden="true"></i><span>${more ? `${more} more · ` : ''}Open threads in Chronicle</span></button></section>`;
}
function dkDetail(c, d, field, npc) {
    const marks = d.marks;
    const health = c.rows.filter(r => DK_HEALTH.test(r.key));
    const thought = thMode(settings()) === 'off' ? null : c.rows.find(r => DK_THOUGHT.test(r.key));
    const rows = c.rows.filter(r => !health.includes(r) && !DK_THOUGHT.test(r.key));
    const shown = thought && dkThShown(c.name);
    const lock = (r, what) => (field && r.key ? lkBtn([field, c.name, r.key], r.v, `${c.name}'s ${what}`) : '');
    return `<div class="tks-dkc-detail tks-dk-card${npc ? ' is-npc' : ''}" data-name="${esc(c.name)}" role="region" aria-label="${esc(c.name)}">
        <div class="tks-dkc-dhead"><span class="tks-dkc-dname">${esc(c.name)}</span>${d.dot(c.changed)}<span class="tks-bn-gap"></span>
          ${thought ? `<button type="button" class="tks-dkc-thbtn${shown ? ' is-on' : ''}" data-bn="thought" data-name="${esc(c.name)}" aria-pressed="${!!shown}" title="Private thoughts: shown only to you, never sent to the story"><i class="fa-solid ${shown ? 'fa-eye-slash' : 'fa-eye'}" aria-hidden="true"></i>${shown ? 'Hide thoughts' : 'Thoughts'}</button>` : ''}
          ${ppCardKey() ? `<button type="button" class="tks-bn-btn" data-bn="portrait" data-name="${esc(c.name)}" title="Pick ${esc(c.name)}'s portrait from the card's gallery" aria-label="Pick ${esc(c.name)}'s portrait"><i class="fa-solid fa-image-portrait" aria-hidden="true"></i></button>` : ''}
          ${npc ? `<button type="button" class="tks-bn-btn" data-bn="npc" data-name="${esc(c.name)}" aria-label="Close ${esc(c.name)}'s details"><i class="fa-solid fa-xmark" aria-hidden="true"></i></button>` : ''}
        </div>
        ${health.map(r => dkHealthRow(r, marks, lock(r, dkLabel(r.key).toLowerCase()))).join('')}
        ${shown ? `<div class="tks-dk-thought"><i class="fa-solid fa-eye-slash" aria-hidden="true" title="Shown to you here"></i><span>${esc(thought.v)}</span></div>` : ''}
        <div class="tks-dkc-fields">${rows.map(r => `<div class="tks-dkc-f"><div class="tks-dkc-fl"><span>${esc(r.key ? dkLabel(r.key) : '')}</span>${lock(r, dkLabel(r.key).toLowerCase())}</div><div class="tks-dkc-fv${marks && r.changed ? ' is-changed' : ''}">${esc(r.v)}</div></div>`).join('')}</div>
        ${npc ? '' : chrCardHtml(c.name)}
      </div>`;
}
function dkCastTab(m, s, d) {
    const find = dkAvatarIndex();
    const out = [];
    const mains = m.groups.filter(g => !g.npc);
    const all = mains.flatMap(g => g.cards);
    if (dkSel === undefined) dkSel = (d.marks && all.find(c => c.changed)?.name) || null;
    for (const g of mains) {
        const sel = g.cards.find(c => c.name === dkSel);
        out.push(`<section class="tks-dkc-sec tks-dkc-castsec${g.support ? ' is-support' : ''}" aria-label="${esc(g.label === 'Characters' ? 'Main cast' : g.label)}">${mains.length > 1 || g.label !== 'Characters' ? `<h4 class="tks-dk-h">${esc(g.label)}</h4>` : ''}
          <div class="tks-dkc-grid">${g.cards.map(c => dkPortrait(c, find, d, c === sel) + (c === sel ? dkDetail(sel, d, g.field, false) : '')).join('')}</div></section>`);
    }
    if (!mains.length) out.push('<p class="tks-dkc-empty">No main characters in this tracker.</p>');
    if (s.bannerNpcs !== 'hide') {
        for (const g of m.groups.filter(g => g.npc)) {
            const sel = g.cards.find(c => c.name === dkNpcSel);
            out.push(`<section class="tks-dkc-sec tks-dkc-castsec tks-dkc-also" aria-label="${esc(g.label)}">
              <h4 class="tks-dk-h">Also here</h4>
              <div class="tks-dkc-pills">${g.cards.map(c => `<button type="button" class="tks-dkc-pill${c === sel ? ' is-on' : ''}" data-bn="npc" data-name="${esc(c.name)}" aria-expanded="${c === sel}">${esc(c.name)}${d.dot(c.changed)}</button>`).join('')}</div>
              ${sel ? dkDetail(sel, d, g.field, true) : ''}</section>`);
        }
    }
    return out.join('');
}
// 1.13.2: what Tracker Enhanced's presence and cast checks fixed on this message (message.tracker_fixes,
// [{kind: 'presence'|'cast', text}]), listed under the changes instead of popping up
let dkFixesOpen = false;   // session only
function dkFixesOf(idx) {
    try { const f = ctx().chat?.[idx]?.tracker_fixes; return Array.isArray(f) ? f.filter(x => x && x.text) : []; } catch { return []; }
}
function dkFixesHtml(fixes) {
    if (!fixes.length) return '';
    const label = k => ({ cast: 'Group', thoughts: 'Thoughts', time: 'Time', outfit: 'Outfit' })[k] || 'Presence'; // 1.23.5: time and outfit notes had shown as "Presence" // 1.15.1: Tracker Enhanced notes thoughts that didn't move on
    return `<details class="tks-dkc-fixes"${dkFixesOpen ? ' open' : ''}><summary><i class="fa-solid fa-chevron-right" aria-hidden="true"></i>Tracker corrections · ${fixes.length}</summary>
        <div class="tks-dk-changes-list">${fixes.map(f => `<span class="tks-dk-k">${esc(label(f.kind))}</span><span>${esc(f.text)}</span>`).join('')}</div>
        <p class="tks-dkc-note">Fixed automatically after the tracker model answered.</p></details>`;
}
function dkChangesTab(m, d, fixes = []) {
    const fx = dkFixesHtml(fixes);
    if (!m.changes.length) return `<p class="tks-dkc-empty">Nothing changed in the latest message.</p>${fx}`;
    const shown = c => { const mm = String(c.label).match(/^(.*) · (.*)$/); return !mm || !DK_THOUGHT.test(mm[2]) || dkThShown(mm[1]); };
    return `<div class="tks-dkc-changes">${d.elapsed ? `<p class="tks-dkc-note">${esc(d.elapsed)} since the message before</p>` : ''}
        <div class="tks-dk-changes-list">${m.changes.map(c => `<span class="tks-dk-k">${esc(c.label)}</span><span>${shown(c) ? esc(c.value) : '<em>(hidden)</em>'}</span>`).join('')}</div>${fx}</div>`;
}
// Living World (optional): its "Off-screen" section for the Scene tab, and a signature so the dock redraws when events change
function lwScene() { try { return window.LivingWorld?.sceneHtml?.() || ''; } catch (e) { console.warn('[Tracker Styles] Living World', e); return ''; } }
function lwSig() { try { return window.LivingWorld?.sceneSig?.() || ''; } catch { return ''; } }
function dkSceneTab(m, s, d, mode) {
    const { w } = d;
    const out = [];
    const tiles = [];
    if (d.time) {
        tiles.push(w.month >= 0 && w.day
            ? `<div class="tks-dk-tile tks-dk-cal" role="group" aria-label="Date: ${esc(d.time.value)}">${d.dot(d.time.changed)}<span class="tks-dk-band">${esc(DK_MONTHS[w.month][0].toUpperCase() + DK_MONTHS[w.month].slice(1))}${w.year ? ` ${esc(w.year)}` : ''}</span><span class="tks-dk-big">${w.day}</span><span class="tks-dk-small">${esc(w.weekday || '')}</span></div>`
            : `<div class="tks-dk-tile" role="group" aria-label="Date: ${esc(d.time.value)}">${d.dot(d.time.changed)}<i class="fa-regular fa-calendar tks-dk-ico" aria-hidden="true"></i><span class="tks-dk-small tks-dk-clamp">${esc(bnSplitTime(d.time.value).date || d.time.value)}</span></div>`);
        tiles.push(`<div class="tks-dk-tile tks-dkc-clock" role="group" aria-label="Time: ${esc(w.clock || d.time.value)}${d.elapsed ? `, ${esc(d.elapsed)}` : ''}">${dkClockSvg(w, 38)}<span class="tks-dkc-clocktext"><b>${esc(w.clock || '—')}</b>${d.elapsed ? `<span class="tks-dk-chg">${esc(d.elapsed)}</span>` : ''}</span></div>`);
        out.push(`<div class="tks-dk-status" style="--dk-cols: ${tiles.length}">${tiles.join('')}</div>`);
    }
    if (d.place) out.push(`<div class="tks-dk-place" title="${esc(d.place.value)}"><i class="fa-solid fa-location-dot tks-dk-ico" aria-hidden="true"></i><span><small>Location</small>${esc(d.place.value)}</span>${d.dot(d.place.changed)}${d.place.field ? lkBtn([d.place.field], d.place.value, 'the location') : ''}</div>`);
    if (d.wx) out.push(`<div class="tks-dk-place" title="${esc(d.wx.value)}"><i class="fa-solid ${bnWeatherIcon(d.wx.value)} tks-dk-ico" aria-hidden="true"></i><span><small>Weather</small>${esc(d.wx.value)}</span>${d.dot(d.wx.changed)}${d.wx.field ? lkBtn([d.wx.field], d.wx.value, 'the weather') : ''}</div>`);
    for (const c of m.chips.filter(c => c.kind === 'other')) out.push(`<div class="tks-dk-place"><i class="fa-solid fa-circle-info tks-dk-ico" aria-hidden="true"></i><span><small>${esc(c.label)}</small>${esc(c.value)}</span>${d.dot(c.changed)}${c.field ? lkBtn([c.field], c.value, c.label.toLowerCase()) : ''}</div>`);
    // 1.18: Chronicle's open threads, soonest due first
    out.push(chrComingUp(d.time?.value || ''));
    // 1.16: what changed this turn (was its own tab), with the tracker corrections folded under it
    const nCh = d.marks ? m.changes.length : 0;
    out.push(`<section class="tks-dkc-sec tks-dkc-chsec" aria-label="Changes"><h4 class="tks-dk-h">Changes${nCh ? ` · ${nCh}` : ''}</h4>${dkChangesTab(m, d, dkFixesOf(Number(d.at)))}</section>`);
    // who's here: the main cast first (with their pictures), then everyone else
    const mainList = m.groups.filter(g => !g.npc).flatMap(g => g.cards.map(c => c.name.toLowerCase()));
    const mainNames = new Set(mainList);
    const people = d.present ? d.present.items : m.groups.flatMap(g => g.cards.map(c => ({ name: c.name, changed: false })));
    if (people.length) {
        const find = dkAvatarIndex();
        const isMain = p => mainNames.has(p.name.toLowerCase()) || [...mainNames].some(n => n.split(/\s+/)[0] === p.name.toLowerCase().split(/\s+/)[0]);
        const at = p => { const n = p.name.toLowerCase(); const i = mainList.indexOf(n); return i >= 0 ? i : mainList.findIndex(x => x.split(/\s+/)[0] === n.split(/\s+/)[0]); };
        const sorted = [...people.filter(isMain).sort((a, b) => at(a) - at(b)), ...people.filter(p => !isMain(p))];
        out.push(`<section class="tks-dkc-sec" aria-label="Who's here"><h4 class="tks-dk-h">Who's here · ${people.length}</h4><div class="tks-dkc-who">${sorted.map(p => isMain(p)
            ? `<span class="tks-dkc-chip is-main">${dkAvatar(p.name, find, ' is-xs')}${esc(p.name)}${d.dot(p.changed)}</span>`
            : `<span class="tks-dkc-chip">${esc(p.name)}${d.dot(p.changed)}</span>`).join('')}</div></section>`);
    }
    // 1.11.3: Living World's off-screen events, drawn by Living World itself (same cards and buttons as its workspace)
    const lw = lwScene();
    if (lw) out.push(lw);
    const locks = lkList();
    if (locks.length) out.push(`<section class="tks-dkc-sec" aria-label="Locked fields"><h4 class="tks-dk-h">Locked fields · ${locks.length}</h4><div class="tks-dk-locks-list tks-dkc-locks">${locks.map(l => { const v = typeof l.value === 'string' ? l.value : JSON.stringify(l.value); return `<span class="tks-dk-k">${esc(l.path.map(dkLabel).join(' · '))}</span><span class="tks-dkc-clip" title="${esc(v)}">${esc(v)}</span>${lkBtn(l.path, v, l.path.join(' '))}`; }).join('')}</div></section>`);
    const left = s.dockSide === 'left';
    out.push(`<div class="tks-dkc-show"><span>Show as</span><span class="tks-bn-modes" role="group" aria-label="Show as">${BN_MODES.map(([k]) => `<button type="button" class="tks-bn-btn${k === mode ? ' is-on' : ''}" data-bn="mode" data-mode="${k}" aria-pressed="${k === mode}" title="${BN_MODE_NAME[k]}" aria-label="${BN_MODE_NAME[k]}"><i class="fa-solid ${BN_MODE_ICON[k]}" aria-hidden="true"></i></button>`).join('')}</span>
        <button type="button" class="tks-bn-btn" data-bn="side" title="Move the dock to the ${left ? 'right' : 'left'}" aria-label="Move the dock to the ${left ? 'right' : 'left'}"><i class="fa-solid fa-arrow-right-arrow-left" aria-hidden="true"></i></button></div>`);
    return out.join('');
}
// 1.16: the Timeline tab: the milestones, how long ago each was, and where the story is now
function dkTimelineTab(m, d) {
    const n = m.milestones?.items.length || 0;
    const now = d.time?.value || '';
    const w = d.w || {};
    const nowText = now ? (w.month >= 0 && w.day ? `${w.weekday ? `${w.weekday}, ` : ''}${DK_MONTHS[w.month][0].toUpperCase()}${DK_MONTHS[w.month].slice(1, 3)} ${w.day}${w.clock ? ` · ${w.clock}` : ''}` : now) : '';
    const list = n ? msList(m.milestones, now, d.marks, true, msChronicle() ? msLimit() : 0)
        : '<p class="tks-dkc-empty">No milestones yet. One is added when something major happens: a first meeting, a confession, a move, an injury.</p>';
    return `<section class="tks-dkc-sec tks-dkc-mssec" aria-label="Timeline"><h4 class="tks-dk-h">Milestones${n ? ` · ${n}` : ''}</h4>${list}${nowText ? `<p class="tks-dkc-note tks-ms-now"><i class="fa-regular fa-clock" aria-hidden="true"></i> Now: ${esc(nowText)}</p>` : ''}</section>`;
}
function dkCastRender(bar, m, s, mode) {
    const d = dkTileData(m, s);
    const n = d.marks ? m.changes.length : 0;
    const min = bar.classList.contains('is-min');
    const left = s.dockSide === 'left';
    const tab = bar.querySelector('.tks-dk-tab');
    const tabName = min ? 'Open the scene panel' : 'Fold the scene panel to the edge';
    tab.setAttribute('aria-label', tabName);
    tab.title = tabName;
    tab.setAttribute('aria-expanded', String(!min));
    tab.innerHTML = `<i class="fa-solid ${min === left ? 'fa-chevron-right' : 'fa-chevron-left'}" aria-hidden="true"></i>`;
    const rail = bar.querySelector('.tks-dk-rail'), body = bar.querySelector('.tks-bn-body'), head = bar.querySelector('.tks-bn-head');
    if (min) { rail.innerHTML = dkRail(d, n).replace(/data-bn="open"(?! data-tab)/g, 'data-bn="open" data-tab="cast"'); body.innerHTML = ''; head.innerHTML = ''; return; }
    const { w } = d;
    const date = d.time ? (w.month >= 0 && w.day ? [w.weekday, `${w.day} ${DK_MONTHS[w.month][0].toUpperCase()}${DK_MONTHS[w.month].slice(1, 3)}`, w.year].filter(Boolean).join(' ') : (bnSplitTime(d.time.value).date || '')) : '';
    const sub = [
        date && esc(date),
        d.time && (w.clock || d.elapsed) ? `${esc(w.clock || '')}${d.elapsed ? ` <span class="tks-dk-chg">${esc(d.elapsed)}</span>` : ''}` : '',
        d.wx ? esc([d.weather.main, d.weather.temp].filter(Boolean).join(', ')) : '',
    ].filter(Boolean).join(' · ');
    dkHasAway = !!m.away;
    dkHasTimeline = !!(m.hasMilestones || m.milestones);
    const t = dkTab();
    const at = Number(bar.dataset.mesid), latest = Number(bar.dataset.latest);
    d.at = at; // 1.16: the Scene tab shows this message's tracker corrections
    head.innerHTML = `<div class="tks-dkc-bar">${dkHistory(at, latest)}
          ${globalThis.Chronicle?.open ? '<button type="button" class="tks-bn-btn tks-dkc-tool" data-bn="chronicle-open" title="Open Chronicle beside the chat" aria-label="Open Chronicle"><i class="fa-solid fa-book-journal-whills" aria-hidden="true"></i></button>' : ''}
          <button type="button" class="tks-bn-btn tks-dkc-tool" data-bn="edit" title="Open this tracker in Tracker Enhanced (edit or regenerate)" aria-label="Edit tracker"><i class="fa-solid fa-pen" aria-hidden="true"></i></button>
        </div>
        <div class="tks-dkc-top">
          <div class="tks-dkc-titles">
            ${d.where.rest ? `<span class="tks-dkc-sup">${esc(d.where.rest)}</span>` : ''}
            <span class="tks-dkc-title">${esc(d.where.name || 'Scene')}${d.place ? d.dot(d.place.changed) : ''}</span>
            ${sub ? `<span class="tks-dkc-sub">${sub}</span>` : ''}
          </div>
        </div>
        <div class="tks-dkc-tabs" role="tablist" aria-label="Scene panel">${dkTabs().map(([k, label]) => `<button type="button" class="tks-dkc-tab${k === t ? ' is-on' : ''}" role="tab" data-bn="tab" data-tab="${k}" aria-selected="${k === t}" tabindex="${k === t ? 0 : -1}">${label}${k === 'scene' && n ? `<span class="tks-dkc-badge">${n}</span>` : ''}${k === 'away' && d.marks && m.away?.changed ? d.dot(true) : ''}${k === 'timeline' && d.marks && m.milestones?.changed ? d.dot(true) : ''}</button>`).join('')}</div>`;
    const top = body.scrollTop;
    body.setAttribute('role', 'tabpanel');
    body.setAttribute('aria-label', DK_TABS.find(([k]) => k === t)[1]);
    body.innerHTML = t === 'timeline' ? dkTimelineTab(m, d) : t === 'scene' ? dkSceneTab(m, s, d, mode) : t === 'away' ? `<section class="tks-dkc-sec" aria-label="Off-screen"><h4 class="tks-dk-h">Off-screen · ${m.away.items.length}</h4>${bnAwayList(m.away, d.marks, dkAvatarIndex(), true)}</section>` : dkCastTab(m, s, d);
    // an older tracker is for looking back: new locks belong to the latest one (the locked list can still unlock)
    if (at !== latest) for (const b of body.querySelectorAll('.tks-dk-lock:not(.tks-dkc-locks .tks-dk-lock)')) b.remove();
    rail.innerHTML = '';
    if (bar.dataset.tab === t) body.scrollTop = top;
    bar.dataset.tab = t;
}

// ------------------------------------------------ the dock: story column ---
// 1.20: a wide column beside the chat (30–40% of the screen) that pushes the chat aside instead of lying
// over it. On top: Time, Location and Weather as tiles (click one to correct it), then who's here in one
// of four layouts (portraits, roster, filmstrip, or a rail down the chat-side edge). A person's details
// open below the cast or as a pop-up. Under that, Chronicle draws its own sections (coming up, in play,
// just recorded, timeline) and the quick-add bar: Chronicle.mountColumn(). "Set cast" edits the
// Author's Note's Main characters / Supporting characters / Also track lines.
const COL_CASTS = [['portraits', 'Portraits'], ['roster', 'Roster'], ['film', 'Filmstrip'], ['rail', 'Side rail']];
const COL_DETAILS = [['below', 'Below'], ['popup', 'Pop-up']];
const COL_CAP = 10;   // portraits and filmstrip: more than this many people here, and the rest wait behind "+N"
const COL_SIZES = [['s', 'Small'], ['m', 'Medium'], ['l', 'Large'], ['xl', 'Extra large']];
const COL_SCALE = { s: 1, m: 1.4, l: 1.8, xl: 2.25 };
const colSize = s => (COL_SCALE[s.colSize] ? s.colSize : 'm');
const colLook = s => s.dockLook === 'column' || s.dockLook === 'portrait' || s.dockLook === 'scene';   // 1.21: the portrait column is a column too (1.22: and the scene column)
const colCast = s => (COL_CASTS.some(([k]) => k === s.colCast) ? s.colCast : 'portraits');
const colDetails = s => (s.colDetails === 'popup' ? 'popup' : 'below');
const colPct = s => num(s.colWidth, 25, 55, 36);
const colWidthCss = s => (pxCol(s) ? `clamp(340px, ${num(s.ptWidth, 360, 640, 440)}px, 44vw)` : `clamp(320px, ${colPct(s)}vw, 72vw)`);
let colEdit = null;          // { field, label, value } while a scene tile is being corrected
let colSetup = false;        // the Set cast panel is open
let colRosterMore = false;   // the roster shows everyone, not just the first four
let colAwayOpen = false;     // the off-screen list is open
let colNoteDraft = null;     // the cast lists being edited in Set cast

// the column's cast: the main group(s), the supporting group, and the NPCs ("also here"), each card with its field
function colPeople(m) {
    const out = { main: [], support: [], npc: [] };
    for (const g of m.groups) for (const c of g.cards) (g.npc ? out.npc : g.support ? out.support : out.main).push({ c, field: g.field, npc: g.npc });
    return out;
}
const colFind = (p, name) => [...p.main, ...p.support, ...p.npc].find(x => x.c.name === name) || null;
const colSummary = c => (c.rows.find(r => DK_SUMMARY.test(r.key)) || c.rows.find(r => !DK_HEALTH.test(r.key) && !DK_THOUGHT.test(r.key)))?.v || '';
const colHurt = c => c.rows.some(r => DK_HEALTH.test(r.key) && r.v && !dkMinorHealth(r.v) && !dkFineHealth(r.v));
function colFace(x, find, d, size) {
    const c = x.c, url = find.full(c.name), sel = dkSel === c.name && !x.npc;
    const label = [c.name, d.marks && c.changed ? 'changed this turn' : '', colHurt(c) ? 'hurt' : '', sel ? 'details shown' : ''].filter(Boolean).join(', ');
    return `<button type="button" class="tks-col-face is-${size}${sel ? ' is-sel' : ''}" data-bn="pick" data-name="${esc(c.name)}" aria-pressed="${sel}" aria-label="${esc(label)}" title="${esc(c.name)}${colSummary(c) ? ` · ${esc(colSummary(c))}` : ''}">
        <span class="tks-col-av" style="--dk-hue: ${dkHue(c.name)}"><b>${esc(dkInitial(c.name))}</b>${url ? `<img src="${esc(url)}" alt="" loading="lazy" onerror="this.remove()">` : ''}${d.marks && c.changed ? '<span class="tks-col-dot"></span>' : ''}${colHurt(c) ? '<span class="tks-col-hurt" title="Hurt"><i class="fa-solid fa-heart-pulse" aria-hidden="true"></i></span>' : ''}</span>
        ${size.startsWith('rail') ? '' : `<span class="tks-col-name">${esc(c.name)}</span>`}
      </button>`;
}
const colPill = (x, d, short = false) => `<button type="button" class="tks-col-pill${dkNpcSel === x.c.name ? ' is-on' : ''}" data-bn="npc" data-name="${esc(x.c.name)}" aria-expanded="${dkNpcSel === x.c.name}" title="${esc(x.c.name)}${colSummary(x.c) ? ` · ${esc(colSummary(x.c))}` : ''}">${esc(short ? x.c.name.slice(0, 2) : x.c.name)}${d.marks && x.c.changed ? '<span class="tks-col-dot"></span>' : ''}</button>`;
const colSetBtn = (wide = false) => `<button type="button" class="tks-bn-btn tks-col-setbtn${wide ? ' is-wide' : ''}" data-bn="col-setup" title="Set the cast: who is main, supporting or also tracked, their order and portraits, and how the column shows them" aria-label="Set cast"><i class="fa-solid fa-user-gear" aria-hidden="true"></i>${wide ? '<span>Set cast</span>' : ''}</button>`;
function colAwayBtn(m) {
    const n = m.away?.items.length || 0;
    return n ? `<button type="button" class="tks-col-away" data-bn="col-away" aria-expanded="${colAwayOpen}">${n} off-screen${m.away.changed ? '<span class="tks-col-dot"></span>' : ''}</button>` : '';
}
function colCastHtml(m, s, d, p, find) {
    const kind = colCast(s);
    const npcs = s.bannerNpcs === 'hide' ? [] : p.npc;
    if (!p.main.length && !p.support.length && !npcs.length) return `<div class="tks-col-cast is-empty"><span class="tks-dkc-empty">No one in this tracker.</span>${colSetBtn(true)}</div>`;
    if (kind === 'rail') return '';
    const tail = `<div class="tks-col-castfoot">${npcs.map(x => colPill(x, d)).join('')}${colAwayBtn(m)}<span class="tks-bn-gap"></span>${colSetBtn()}</div>`;
    if (kind === 'roster') {
        const all = [...p.main.map(x => ({ ...x, main: true })), ...p.support, ...npcs];
        const shown = colRosterMore ? all : all.slice(0, 4);
        return `<div class="tks-col-cast is-roster">${shown.map(x => {
            const c = x.c, url = find.full(c.name), on = x.npc ? dkNpcSel === c.name : dkSel === c.name;
            return `<button type="button" class="tks-col-row${x.main ? ' is-main' : ''}${on ? ' is-sel' : ''}" data-bn="${x.npc ? 'npc' : 'pick'}" data-name="${esc(c.name)}" aria-pressed="${on}">
                <span class="tks-col-av" style="--dk-hue: ${dkHue(c.name)}"><b>${esc(dkInitial(c.name))}</b>${url ? `<img src="${esc(url)}" alt="" loading="lazy" onerror="this.remove()">` : ''}${d.marks && c.changed ? '<span class="tks-col-dot"></span>' : ''}</span>
                <b class="tks-col-rname">${esc(c.name)}</b><span class="tks-col-rline">${esc(colSummary(c))}</span>${colHurt(c) ? '<i class="fa-solid fa-heart-pulse tks-col-rhurt" title="Hurt" aria-hidden="true"></i>' : ''}</button>`;
        }).join('')}
          <div class="tks-col-castfoot">${all.length > 4 ? `<button type="button" class="tks-col-away" data-bn="col-more">${colRosterMore ? 'Show fewer' : `+${all.length - 4} more here`}</button>` : ''}${colAwayBtn(m)}<span class="tks-bn-gap"></span>${colSetBtn()}</div></div>`;
    }
    if (kind === 'film') {
        const card = (x, main) => {
            const c = x.c, url = find.full(c.name), sel = dkSel === c.name;
            return `<button type="button" class="tks-col-film${main ? ' is-main' : ''}${sel ? ' is-sel' : ''}" data-bn="pick" data-name="${esc(c.name)}" aria-pressed="${sel}" title="${esc(c.name)}${colSummary(c) ? ` · ${esc(colSummary(c))}` : ''}">
                <span class="tks-col-filmimg" style="--dk-hue: ${dkHue(c.name)}"><b>${esc(dkInitial(c.name))}</b>${url ? `<img src="${esc(url)}" alt="" loading="lazy" onerror="this.remove()">` : ''}</span>
                ${d.marks && c.changed ? '<span class="tks-col-dot"></span>' : ''}${colHurt(c) ? '<span class="tks-col-hurt"><i class="fa-solid fa-heart-pulse" aria-hidden="true"></i></span>' : ''}
                <span class="tks-col-filmname">${esc(c.name)}</span></button>`;
        };
        const cap = Math.max(0, COL_CAP - p.main.length), sup = colRosterMore ? p.support : p.support.slice(0, cap);
        const more = p.support.length - sup.length;
        return `<div class="tks-col-cast is-film"><div class="tks-col-strip">${p.main.map(x => card(x, true)).join('')}${sup.map(x => card(x, false)).join('')}${more ? `<button type="button" class="tks-col-more is-film" data-bn="col-more" title="Show everyone here">+${more}</button>` : colRosterMore && p.support.length > cap ? '<button type="button" class="tks-col-more is-film" data-bn="col-more" title="Show fewer" aria-label="Show fewer"><i class="fa-solid fa-minus" aria-hidden="true"></i></button>' : ''}</div>${tail}</div>`;
    }
    const cap = Math.max(0, COL_CAP - p.main.length), sup = colRosterMore ? p.support : p.support.slice(0, cap);
    const more = p.support.length - sup.length;
    const moreBtn = more ? `<button type="button" class="tks-col-more" data-bn="col-more" title="Show everyone here">+${more}</button>` : colRosterMore && p.support.length > cap ? '<button type="button" class="tks-col-more" data-bn="col-more" title="Show fewer" aria-label="Show fewer"><i class="fa-solid fa-minus" aria-hidden="true"></i></button>' : '';
    return `<div class="tks-col-cast is-portraits"><div class="tks-col-faces">${p.main.length ? `<div class="tks-col-main">${p.main.map(x => colFace(x, find, d, 'lg')).join('')}</div>` : ''}${sup.length || moreBtn ? `<div class="tks-col-sup">${sup.map(x => colFace(x, find, d, 'sm')).join('')}${moreBtn}</div>` : ''}</div>${tail}</div>`;
}
function colRailHtml(m, s, d, p, find) {
    const npcs = s.bannerNpcs === 'hide' ? [] : p.npc;
    const n = m.away?.items.length || 0;
    return `${p.main.map(x => colFace(x, find, d, 'rail')).join('')}${p.main.length && p.support.length ? '<span class="tks-col-railsep" aria-hidden="true"></span>' : ''}${p.support.map(x => colFace(x, find, d, 'rail is-sm')).join('')}
        ${npcs.map(x => colPill(x, d, true)).join('')}${n ? `<button type="button" class="tks-col-away is-rail" data-bn="col-away" aria-expanded="${colAwayOpen}" title="${n} off-screen">+${n}</button>` : ''}
        <span class="tks-bn-gap"></span>${colSetBtn()}`;
}
function colTiles(d, at, latest) {
    const t = (field, kind, label, value, changed, span) => `<button type="button" class="tks-col-tile${span ? ' is-wide' : ''}${colEdit?.field === field ? ' is-editing' : ''}" data-bn="col-edit" data-field="${esc(field || '')}" data-label="${esc(label)}" ${at !== latest || !field ? 'disabled ' : ''}title="${at !== latest ? 'An older tracker: go back to the latest to correct it' : `Click to correct the ${label.toLowerCase()}`}">
        <span class="tks-col-tl"><i class="fa-solid ${kind}" aria-hidden="true"></i>${esc(label)}${d.dot(changed)}</span><span class="tks-col-tv">${esc(value || '—')}</span></button>`;
    const { w } = d;
    const time = d.time ? `${bnSplitTime(d.time.value).date.replace(/,\s*$/, '')}${w.clock ? ` · ${w.clock}` : ''}` : '';
    const out = [];
    if (d.time) out.push(t(d.time.field, 'fa-clock', 'Time', time + (d.elapsed ? `  (${d.elapsed})` : ''), d.time.changed, true));
    if (d.place) out.push(t(d.place.field, 'fa-location-dot', 'Location', d.place.value, d.place.changed));
    if (d.wx) out.push(t(d.wx.field, bnWeatherIcon(d.wx.value), 'Weather', d.wx.value, d.wx.changed));
    if (!out.length) return '';
    let editor = '';
    if (colEdit) {
        const locked = !!lkGet([colEdit.field]);
        editor = `<form class="tks-col-editor" data-col-form="1">
            <label><span>${esc(colEdit.label)}</span><input type="text" class="text_pole" name="v" value="${esc(colEdit.value)}" autocomplete="off"></label>
            <div class="tks-col-editbtns">${colEdit.label !== 'Time' ? lkBtn([colEdit.field], colEdit.value, `the ${colEdit.label.toLowerCase()}`) : ''}<span class="tks-bn-gap"></span>
              <button type="button" class="tks-bn-btn tks-col-txt" data-bn="col-edit-cancel">Cancel</button><button type="submit" class="tks-bn-btn tks-col-txt is-primary">Save</button></div>
            <small>Saves to the tracker on the latest message${locked ? ' (and the lock keeps it)' : ''}, so the next reply sees it.</small></form>`;
    }
    return `<div class="tks-col-tiles">${out.join('')}</div>${editor}`;
}
function colPopHtml(x, d, find) {
    const c = x.c, url = find.full(c.name);
    return `<div class="tks-col-popbg" data-bn="col-pop-close"></div><div class="tks-col-popbox" role="dialog" aria-label="${esc(c.name)}">
        <div class="tks-col-pophead"><span class="tks-col-popimg" style="--dk-hue: ${dkHue(c.name)}"><b>${esc(dkInitial(c.name))}</b>${url ? `<img src="${esc(url)}" alt="" loading="lazy" onerror="this.remove()">` : ''}</span>
          <span class="tks-col-poptitle"><b>${esc(c.name)}</b>${colSummary(c) ? `<small>${esc(colSummary(c))}</small>` : ''}</span>
          <button type="button" class="tks-bn-btn" data-bn="col-pop-close" aria-label="Close"><i class="fa-solid fa-xmark" aria-hidden="true"></i></button></div>
        ${dkDetail(c, d, x.field, x.npc)}</div>`;
}

// ---- Set cast: the Author's Note lines (the chat's note, else the character's) ----
const COL_LINES = [['main', 'Main characters', BN_CAST, 'Big portraits, always shown'], ['support', 'Supporting characters', BN_SUPPORT, 'Smaller portraits when in the scene'], ['also', 'Also track', BN_ALSO, 'Names only when in the scene; kept in Whereabouts when away']];
function colNote() {
    const c = ctx();
    const chatText = String(c.chatMetadata?.note_prompt || '');
    let where = 'chat', text = chatText, entry = null;
    if (!COL_LINES.some(([, , re]) => re.test(chatText)) && !c.groupId && c.characterId != null) {
        const file = String(c.characters?.[c.characterId]?.avatar || '').replace(/\.[^.]+$/, '');
        entry = c.extensionSettings?.note?.chara?.find(n => n.name === file) || null;
        if (entry && COL_LINES.some(([, , re]) => re.test(String(entry.prompt || '')))) { where = 'char'; text = String(entry.prompt || ''); }
    }
    const split = v => v.split(/\s*(?:,|;|\/|&|\band\b)\s*/i).map(n => n.replace(/^[\s"'`*_-]+|[\s"'`*_.!-]+$/g, '').trim()).filter(Boolean);
    const lists = {};
    for (const [k, , re] of COL_LINES) { const m = text.match(re); lists[k] = m ? split(m[1]) : []; }
    return { where, text, entry, lists };
}
async function colSaveNote(lists) {
    const c = ctx();
    const note = colNote();
    let text = note.text;
    const style = /\{\{\/\//.test(text) || !text.trim();
    for (const [k, label, re] of COL_LINES) {
        const val = lists[k].join(', ');
        const m = text.match(re);
        if (m) {
            const start = m.index + m[0].lastIndexOf(m[1]);
            text = text.slice(0, start) + val + text.slice(start + m[1].length);
        } else if (val) {
            text = `${text.replace(/\s+$/, '')}${text.trim() ? '\n' : ''}${style ? `{{// ${label}: ${val}}}` : `${label}: ${val}`}`;
        }
    }
    if (note.where === 'char' && note.entry) {
        note.entry.prompt = text;
        c.saveSettingsDebounced();
        $('#extension_floating_chara').val(text);
    } else {
        c.chatMetadata.note_prompt = text;
        $('#extension_floating_prompt').val(text);
        try { await (c.saveMetadata ? c.saveMetadata() : c.saveMetadataDebounced?.()); } catch (e) { console.warn('[Tracker Styles] saving the Author\'s Note', e); }
    }
    toastr.success('Cast saved to the Author\'s Note.', 'Tracker Styles', { timeOut: 2000 });
}
function colSetupHtml(s, p) {
    const here = new Set([...p.main, ...p.support, ...p.npc].map(x => bnNorm(x.c.name)));
    const lists = colNoteDraft || colNote().lists;
    const me = String(ctx().name1 || '').trim();
    const find = dkAvatarIndex();
    const chip = (k, name, i) => `<span class="tks-col-chip" draggable="true" data-col-chip="${esc(k)}" data-i="${i}">
        <i class="fa-solid fa-grip-vertical tks-col-grab" aria-hidden="true" title="Drag to reorder, or onto another group"></i>${dkAvatar(name, find, ' is-xs')}<span>${esc(name)}</span>${here.has(bnNorm(name)) ? '<span class="tks-col-here" title="In this scene"></span>' : ''}
        ${ppCardKey() ? `<button type="button" class="tks-bn-btn" data-bn="portrait" data-name="${esc(name)}" title="Pick ${esc(name)}'s portrait" aria-label="Pick ${esc(name)}'s portrait"><i class="fa-solid fa-image-portrait" aria-hidden="true"></i></button>` : ''}
        <button type="button" class="tks-bn-btn" data-bn="col-chip-del" data-k="${esc(k)}" data-i="${i}" aria-label="Remove ${esc(name)}"><i class="fa-solid fa-xmark" aria-hidden="true"></i></button></span>`;
    const seg = (key, opts, cur) => `<div class="tks-col-seg" role="radiogroup">${opts.map(([v, l]) => `<button type="button" role="radio" aria-checked="${v === cur}" class="${v === cur ? 'is-on' : ''}" data-bn="col-opt" data-key="${key}" data-v="${v}">${l}</button>`).join('')}</div>`;
    return `<div class="tks-col-popbg" data-bn="col-setup-close"></div><div class="tks-col-popbox tks-col-setup" role="dialog" aria-label="Set the cast">
        <div class="tks-col-pophead"><span class="tks-col-poptitle"><b>Set the cast</b><small>Your Author's Note lines, in order. Drag a name to reorder it or move it to another group.</small></span>
          <button type="button" class="tks-bn-btn" data-bn="col-setup-close" aria-label="Close"><i class="fa-solid fa-xmark" aria-hidden="true"></i></button></div>
        ${COL_LINES.map(([k, label, , hint]) => `<section class="tks-col-group" data-col-drop="${k}"><h4 class="tks-dk-h">${label} <small>${hint}</small></h4>
          <div class="tks-col-chips">${lists[k].map((n, i) => chip(k, n, i)).join('')}
          <form class="tks-col-addname" data-col-add="${k}"><input type="text" class="text_pole" placeholder="Add a name" aria-label="Add a name to ${label}"><button type="submit" class="tks-bn-btn" aria-label="Add"><i class="fa-solid fa-plus" aria-hidden="true"></i></button></form></div>
          ${k === 'main' && me && !lists.main.some(n => bnNorm(n) === bnNorm(me)) ? `<p class="tks-dkc-note">${esc(me)} (your persona) is added ${ctx().extensionSettings?.['tracker-enhanced']?.mainCastPersona === 'last' ? 'last' : 'first'} automatically.</p>` : ''}</section>`).join('')}
        <div class="tks-col-setfoot">${colNoteDraft ? '<span class="tks-col-unsaved">Not saved yet</span>' : ''}<span class="tks-bn-gap"></span><button type="button" class="tks-bn-btn tks-col-txt" data-bn="col-setup-close">Close</button><button type="button" class="tks-bn-btn tks-col-txt is-primary" data-bn="col-setup-save"${colNoteDraft ? '' : ' disabled'}>Save to the Author's Note</button></div>
        ${scLook(s) ? `<section class="tks-col-group"><h4 class="tks-dk-h">Time</h4>${seg('ptTime', PT_TIMES.map(([k, l]) => [k, l.split(':')[0]]), s.ptTime === 'ribbon' ? 'ribbon' : 'dial')}</section>` : ptLook(s) ? `<section class="tks-col-group"><h4 class="tks-dk-h">Time</h4>${seg('ptTime', PT_TIMES.map(([k, l]) => [k, l.split(':')[0]]), s.ptTime === 'ribbon' ? 'ribbon' : 'dial')}</section>
        <section class="tks-col-group"><h4 class="tks-dk-h">A face you click</h4>${seg('ptAfterPick', PT_AFTER, s.ptAfterPick === 'switch' ? 'switch' : 'stays')}</section>` : `<section class="tks-col-group"><h4 class="tks-dk-h">Cast layout</h4>${seg('colCast', COL_CASTS, colCast(s))}</section>
        <section class="tks-col-group"><h4 class="tks-dk-h">Portrait size</h4>${seg('colSize', COL_SIZES, colSize(s))}</section>
        <section class="tks-col-group"><h4 class="tks-dk-h">Show a person's details</h4>${seg('colDetails', COL_DETAILS, colDetails(s))}<p class="tks-dkc-note">${colCast(s) === 'rail' ? 'Below: under Time, Location and Weather.' : 'Below: under the cast.'}</p></section>`}
      </div>`;
}

// Chronicle draws its own part of the column (and keeps it current); without it, the column is the tracker alone
function colMountChronicle(bar, nowText) {
    const body = bar.querySelector('.tks-col-chr'), foot = bar.querySelector('.tks-col-foot');
    let ok = false;
    try { ok = typeof globalThis.Chronicle?.mountColumn === 'function' && !!globalThis.Chronicle.mountColumn({ body, foot, now: nowText }); } catch (e) { console.warn('[Tracker Styles] Chronicle column', e); }
    if (!ok) { if (body) body.innerHTML = ''; if (foot) { foot.innerHTML = ''; foot.hidden = true; } }
}

function colRender(bar, m, s, mode) {
    const d = dkTileData(m, s);
    const n = d.marks ? m.changes.length : 0;
    const min = bar.classList.contains('is-min');
    const left = s.dockSide === 'left';
    for (const [cls, tag] of [['tks-col-castrail', 'nav'], ['tks-col-foot', 'div'], ['tks-col-pop', 'div'], ['tks-col-grip', 'div']]) {
        if (!bar.querySelector(`:scope > .${cls}`)) { const el = document.createElement(tag); el.className = cls; bar.append(el); }
    }
    const tab = bar.querySelector('.tks-dk-tab');
    const tabName = min ? 'Open the story column' : 'Fold the story column to the edge';
    tab.setAttribute('aria-label', tabName); tab.title = tabName; tab.setAttribute('aria-expanded', String(!min));
    tab.innerHTML = `<i class="fa-solid ${min === left ? 'fa-chevron-right' : 'fa-chevron-left'}" aria-hidden="true"></i>`;
    const rail = bar.querySelector('.tks-dk-rail'), body = bar.querySelector('.tks-bn-body'), head = bar.querySelector('.tks-bn-head');
    const castRail = bar.querySelector('.tks-col-castrail'), foot = bar.querySelector('.tks-col-foot'), pop = bar.querySelector('.tks-col-pop'), grip = bar.querySelector('.tks-col-grip');
    grip.setAttribute('aria-hidden', 'true'); grip.title = 'Drag to make the column wider or narrower';
    if (min) {
        rail.innerHTML = dkRail(d, n);
        body.innerHTML = ''; head.innerHTML = ''; castRail.innerHTML = ''; foot.innerHTML = ''; pop.innerHTML = '';
        bar.classList.remove('has-castrail'); colSetup = false;
        return;
    }
    rail.innerHTML = '';
    const at = Number(bar.dataset.mesid), latest = Number(bar.dataset.latest);
    if (at !== latest) colEdit = null;
    if (scLook(s)) { scRender(bar, m, s, d, at, latest); return; }
    if (ptLook(s)) { ptRender(bar, m, s, d, at, latest); return; }
    bar.classList.remove('tks-pt');
    if (dkSel === undefined) dkSel = null;
    const p = colPeople(m);
    const find = dkAvatarIndex();
    const kind = colCast(s);
    bar.classList.toggle('has-castrail', kind === 'rail');
    bar.dataset.cast = kind;
    bar.style.setProperty('--col-k', String(COL_SCALE[colSize(s)]));
    head.innerHTML = `<div class="tks-col-bar">${dkHistory(at, latest)}<span class="tks-bn-gap"></span>
          <button type="button" class="tks-bn-btn tks-col-txt" data-bn="edit" title="Open this tracker in Tracker Enhanced (edit or regenerate)"><i class="fa-solid fa-pen" aria-hidden="true"></i><span>Edit tracker</span></button>
          ${globalThis.Chronicle?.open ? '<button type="button" class="tks-bn-btn" data-bn="chronicle-open" title="Open Chronicle\'s workspace" aria-label="Open Chronicle"><i class="fa-solid fa-book-open" aria-hidden="true"></i></button>' : ''}
          <button type="button" class="tks-bn-btn" data-bn="side" title="Move the column to the ${left ? 'right' : 'left'}" aria-label="Move the column to the ${left ? 'right' : 'left'}"><i class="fa-solid fa-arrow-right-arrow-left" aria-hidden="true"></i></button>
          <button type="button" class="tks-bn-btn" data-bn="min" title="Fold the column to the edge" aria-label="Fold the column"><i class="fa-solid ${left ? 'fa-chevron-left' : 'fa-chevron-right'}" aria-hidden="true"></i></button>
        </div>
        ${colTiles(d, at, latest)}
        ${colCastHtml(m, s, d, p, find)}`;
    castRail.innerHTML = kind === 'rail' ? colRailHtml(m, s, d, p, find) : '';
    // the body: the open person (below), off-screen, Living World, then Chronicle's sections
    const sel = dkSel ? p.main.concat(p.support).find(x => x.c.name === dkSel) : null;
    const npcSel = dkNpcSel ? p.npc.find(x => x.c.name === dkNpcSel) : null;
    const open = sel || npcSel;
    const parts = [];
    if (open && colDetails(s) === 'below') parts.push(dkDetail(open.c, d, open.field, open.npc));
    if (colAwayOpen && m.away?.items.length) parts.push(`<section class="tks-dkc-sec" aria-label="Off-screen"><h4 class="tks-dk-h">Off-screen · ${m.away.items.length}</h4>${bnAwayList(m.away, d.marks, find, true)}</section>`);
    const lw = lwScene();
    if (lw) parts.push(lw);
    parts.push('<div class="tks-col-chr"></div>');
    const top = body.scrollTop;
    body.removeAttribute('role');
    body.innerHTML = parts.join('');
    if (at !== latest) for (const b of body.querySelectorAll('.tks-dk-lock')) b.remove();
    body.scrollTop = top;
    pop.innerHTML = colSetup ? colSetupHtml(s, p) : open && colDetails(s) === 'popup' ? colPopHtml(open, d, find) : '';
    pop.classList.toggle('is-open', !!pop.innerHTML);
    if (at !== latest) for (const b of pop.querySelectorAll('.tks-dk-lock')) b.remove();
    colMountChronicle(bar, d.time?.value || '');
    if (colEdit) { const inp = head.querySelector('.tks-col-editor input'); if (inp && document.activeElement?.closest?.('#tks-banner') == null) inp.focus(); }
}

// saving a corrected scene value to the latest tracker, through Tracker Enhanced when it's there
async function colSaveField(field, value) {
    const c = ctx();
    const idx = bnLastTracked();
    if (idx < 0 || !field) return;
    const t = structuredClone(c.chat[idx].tracker || {});
    t[field] = value;
    let done = false;
    try {
        const mod = await import('/scripts/extensions/third-party/SillyTavern-Tracker/src/trackerDataHandler.js');
        const def = c.extensionSettings?.['tracker-enhanced']?.trackerDef;
        if (typeof mod.saveTracker === 'function' && def) { mod.saveTracker(t, def, idx, true); done = true; }
    } catch (e) { console.warn('[Tracker Styles] Tracker Enhanced save', e); }
    if (!done) { c.chat[idx].tracker = t; try { await c.saveChat(); } catch { c.saveChatDebounced?.(); } }
    // a locked value follows the correction
    const lock = lkGet([field]);
    if (lock) { lock.value = value; try { await (c.saveMetadata ? c.saveMetadata() : c.saveMetadataDebounced?.()); } catch { /* kept in memory */ } }
}

// the column's own clicks, forms and drags (the shared ones are in bnBind)
function colBind(bar) {
    if (bar.dataset.colBound) return;
    bar.dataset.colBound = '1';
    const redraw = () => { bnLastSig = ''; renderBanner(); };
    bar.addEventListener('click', async e => {
        const t = e.target.closest('[data-bn]');
        if (!t || !bar.contains(t)) return;
        const k = t.dataset.bn;
        if (k === 'col-edit') {
            const f = t.dataset.field;
            if (colEdit?.field === f) { colEdit = null; redraw(); return; }
            const idx = bnLastTracked();
            const v = idx >= 0 ? bnText(ctx().chat[idx].tracker?.[f]) : '';
            colEdit = { field: f, label: t.dataset.label, value: v };
            redraw();
            bar.querySelector('.tks-col-editor input')?.focus();
        } else if (k === 'col-edit-cancel') { colEdit = null; redraw(); }
        else if (k === 'col-setup') { colSetup = true; colNoteDraft = null; redraw(); }
        else if (k === 'col-setup-close') {
            if (colNoteDraft && !(await ctx().Popup?.show?.confirm?.('Close without saving?', 'Your changes to the cast lines haven\'t been saved to the Author\'s Note.'))) return;
            colSetup = false; colNoteDraft = null; redraw();
        } else if (k === 'col-setup-save') { await colSaveNote(colNoteDraft || colNote().lists); colNoteDraft = null; colSetup = false; redraw(); }
        else if (k === 'col-chip-del') {
            colNoteDraft = colNoteDraft || structuredClone(colNote().lists);
            colNoteDraft[t.dataset.k].splice(Number(t.dataset.i), 1);
            redraw();
        } else if (k === 'col-opt') {
            const s = settings();
            s[t.dataset.key] = t.dataset.v;
            ctx().saveSettingsDebounced();
            redraw();
        } else if (k === 'col-pop-close') { dkSel = null; dkNpcSel = null; redraw(); }
        else if (k === 'col-away') { colAwayOpen = !colAwayOpen; redraw(); bar.querySelector('[data-bn="col-away"]')?.focus(); }
        else if (k === 'sc-colour-clear') { scSetColour(t.dataset.name, ''); redraw(); }
        else if (k === 'sc-open') {
            const name = t.dataset.name;
            scOpen = scOpen === name ? null : name;
            redraw();
            bar.querySelector(`[data-bn="sc-open"][data-name="${CSS.escape(name)}"]`)?.focus();
        }
        else if (k === 'pt-pick') {
            const name = t.dataset.name;
            if (ptPick === name) ptPick = null;
            else { ptPick = name; ptPickAt = (ctx().chat || []).length; }
            redraw();
            bar.querySelector(`[data-bn="pt-pick"][data-name="${CSS.escape(name)}"]`)?.focus();
        } else if (k === 'pt-follow') {
            if (ptPick) ptPick = null;
            else { ptPick = bar.querySelector('.tks-pt-name')?.textContent || null; ptPickAt = (ctx().chat || []).length; }
            redraw();
            bar.querySelector('.tks-pt-follow')?.focus();
        }
        else if (k === 'col-more') { colRosterMore = !colRosterMore; redraw(); }
    });
    // 1.22.4: a person's dot colour: shown while picking, saved when the picker closes
    bar.addEventListener('input', e => {
        const inp = e.target.closest?.('[data-sc-colour]');
        if (!inp) return;
        const hue = [...bar.querySelectorAll('[data-bn="sc-open"]')].find(b => b.dataset.name === inp.dataset.scColour)?.querySelector('.tks-sc-hue');
        if (hue) { hue.classList.add('has-own'); hue.style.setProperty('--sc-own', inp.value); }
    });
    bar.addEventListener('change', e => {
        const inp = e.target.closest?.('[data-sc-colour]');
        if (!inp) return;
        scSetColour(inp.dataset.scColour, inp.value);
        redraw();
    });
    bar.addEventListener('submit', async e => {
        const form = e.target;
        if (form.dataset.colForm) {
            e.preventDefault();
            const v = form.querySelector('input')?.value.trim() ?? '';
            const f = colEdit?.field;
            colEdit = null;
            if (f && v) await colSaveField(f, v);
            redraw();
        } else if (form.dataset.colAdd) {
            e.preventDefault();
            const inp = form.querySelector('input');
            const name = inp.value.trim();
            if (!name) return;
            colNoteDraft = colNoteDraft || structuredClone(colNote().lists);
            for (const key of Object.keys(colNoteDraft)) colNoteDraft[key] = colNoteDraft[key].filter(n => bnNorm(n) !== bnNorm(name));
            colNoteDraft[form.dataset.colAdd].push(name);
            redraw();
            bar.querySelector(`[data-col-add="${form.dataset.colAdd}"] input`)?.focus();
        }
    });
    bar.addEventListener('keydown', e => {
        if (e.key === 'Escape' && bar.querySelector('.tks-col-pop.is-open')) {
            e.stopPropagation();
            if (colSetup && !colNoteDraft) { colSetup = false; redraw(); } else if (!colSetup) { dkSel = null; dkNpcSel = null; redraw(); }
        }
        if (e.key === 'Escape' && colEdit) { colEdit = null; redraw(); }
    });
    // Set cast: drag a name to reorder it or move it to another group
    let drag = null;
    bar.addEventListener('dragstart', e => {
        const chip = e.target.closest?.('[data-col-chip]');
        if (!chip) return;
        drag = { k: chip.dataset.colChip, i: Number(chip.dataset.i) };
        e.dataTransfer.effectAllowed = 'move';
        try { e.dataTransfer.setData('text/plain', chip.textContent.trim()); } catch { /* not needed */ }
        chip.classList.add('is-dragging');
    });
    bar.addEventListener('dragover', e => { if (drag && e.target.closest?.('[data-col-drop]')) { e.preventDefault(); e.target.closest('[data-col-drop]').classList.add('is-over'); } });
    bar.addEventListener('dragleave', e => { e.target.closest?.('[data-col-drop]')?.classList.remove('is-over'); });
    bar.addEventListener('drop', e => {
        const group = e.target.closest?.('[data-col-drop]');
        if (!drag || !group) return;
        e.preventDefault();
        const lists = colNoteDraft || structuredClone(colNote().lists);
        const [name] = lists[drag.k].splice(drag.i, 1);
        const to = group.dataset.colDrop;
        const before = e.target.closest('[data-col-chip]');
        let at = before && before.dataset.colChip === to ? Number(before.dataset.i) : lists[to].length;
        if (drag.k === to && before && drag.i < at) at--;
        lists[to].splice(Math.max(0, at), 0, name);
        colNoteDraft = lists;
        drag = null;
        redraw();
    });
    bar.addEventListener('dragend', () => { drag = null; bar.querySelectorAll('.is-over, .is-dragging').forEach(el => el.classList.remove('is-over', 'is-dragging')); });
    // the chat-side edge: drag to set the column's width (a share of the window)
    bar.addEventListener('pointerdown', e => {
        if (!e.target.classList?.contains('tks-col-grip')) return;
        e.preventDefault();
        const s = settings();
        const leftSide = s.dockSide === 'left';
        const move = ev => {
            const px = leftSide ? ev.clientX : window.innerWidth - ev.clientX;
            if (pxCol(s)) s.ptWidth = Math.round(num(px - (DK_TAB - 6), 360, 640, 440));
            else s.colWidth = Math.round(num(px / window.innerWidth * 100, 25, 55, 36));
            bnDockClasses('dock', s);
        };
        const up = () => { window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); document.documentElement.classList.remove('tks-col-resizing'); ctx().saveSettingsDebounced(); try { syncPanel(); } catch { /* panel not built */ } };
        document.documentElement.classList.add('tks-col-resizing');
        window.addEventListener('pointermove', move);
        window.addEventListener('pointerup', up);
    });
}

// ------------------------------------------------ the dock: portrait column ---
// 1.21 (Layout → Dock design: Portrait column): the tracker alone, beside the chat. Chronicle has a column
// of its own now. On top: the tracker history (dots for the last few), the hour as a small dial or a day
// ribbon, the place and the weather (click any of them to correct it). Then one person large: the portrait
// edge to edge with their posture and thoughts over it, the main cast as round faces on its lower edge, and
// under it their fields (with locks) and the top of what Chronicle knows about them. Supporting characters
// (in the scene, then away) and NPCs sit in a rail down the chat-side edge. The big portrait follows whoever
// spoke last; a face picked by hand stays, or gives way at the next message (ptAfterPick).
const PT_TIMES = [['dial', 'Dial: a small arc from dusk to dawn (or dawn to dusk)'], ['ribbon', 'Ribbon: the whole day as a bar, the time riding on it']];
const PT_AFTER = [['stays', 'Stays until you choose "follow" again'], ['switch', 'Gives way at the next message']];
const PT_RAIL = 58;
// "collapse the sidebar": a panel with its side strip filled and an arrow toward it (mirrored for the right side)
const PT_FOLD_SVG = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2.5"></rect><path d="M5.5 4H9v16H5.5A2.5 2.5 0 0 1 3 17.5v-11A2.5 2.5 0 0 1 5.5 4z" fill="currentColor"></path><path d="M16 9.5l-2.5 2.5 2.5 2.5"></path></svg>';
const ptLook = s => s.dockLook === 'portrait';
const ptWidth = s => num(s.ptWidth, 360, 640, 440);
let ptPick = null;      // a person chosen by hand (null: follow whoever spoke last)
let ptPickAt = -1;      // the chat's length when they were chosen

/** The main character who spoke last: the persona for your messages, the speaker's name for the others. */
function ptSpeaker(p) {
    const c = ctx(), chat = c.chat || [];
    const me = String(c.name1 || '');
    for (let i = chat.length - 1; i >= 0; i--) {
        const msg = chat[i];
        if (!msg || msg.is_system) continue;
        const name = msg.is_user ? (me || msg.name) : msg.name;
        const hit = p.main.find(x => chrSame(x.c.name, name));
        if (hit) return hit.c.name;
        if (msg.is_user) return p.main[0]?.c.name || null;
        return (p.main.find(x => !chrSame(x.c.name, me)) || p.main[0])?.c.name || null;
    }
    return p.main[0]?.c.name || null;
}

/** Supporting characters from the Author's Note who aren't in this tracker, with their last known place. */
function ptAway(m, p) {
    const here = [...p.main, ...p.support, ...p.npc].map(x => x.c.name);
    const items = m.away?.items || [];
    return colNote().lists.support.filter(n => !here.some(h => chrSame(h, n))).map(name => {
        const it = items.find(x => x.name && chrSame(x.name, name));
        return { name, place: it?.place || '', changed: !!it?.changed };
    });
}

/** Where the hour sits: on the night arc (6 PM → 6 AM) or the day arc (6 AM → 6 PM), 0–1. */
function ptHour(w) {
    const h = w.hour != null ? w.hour + (w.minute || 0) / 60 : w.hourGuess;
    if (h == null) return null;
    const day = h >= 6 && h < 18;
    return { h, day, f: day ? (h - 6) / 12 : ((h - 18 + 24) % 24) / 12 };
}
function ptDial(d) {
    const hr = ptHour(d.w);
    const R = 40, CX = 46, CY = 48;
    const clock = d.w.clock || '';
    const m = clock.match(/^(.*?)\s*([AP]\.?M\.?)$/i);
    const num1 = m ? m[1] : clock, ap = m ? m[2].replace(/\./g, '').toUpperCase() : '';
    let arc = '', mark = '';
    if (hr) {
        const a = Math.PI - hr.f * Math.PI;
        const x = (CX + R * Math.cos(a)).toFixed(1), y = (CY - R * Math.sin(a)).toFixed(1);
        arc = `<path d="M ${CX - R} ${CY} A ${R} ${R} 0 0 1 ${x} ${y}" class="tks-pt-arcpast${hr.day ? ' is-day' : ''}"></path>`;
        mark = `<circle cx="${x}" cy="${y}" r="6" class="tks-pt-arcmark"></circle>`;
    }
    const label = hr ? `${clock || d.time?.value || ''}, ${hr.day ? 'between dawn and dusk' : 'between dusk and dawn'}` : (d.time?.value || '');
    return `<button type="button" class="tks-pt-dial" data-bn="col-edit" data-field="${esc(d.time?.field || '')}" data-label="Time" title="Click to correct the time" aria-label="${esc(label)}">
        <svg width="92" height="62" viewBox="0 0 92 62" aria-hidden="true"><path d="M ${CX - R} ${CY} A ${R} ${R} 0 0 1 ${CX + R} ${CY}" class="tks-pt-arc"></path>${arc}${mark}</svg>
        ${d.w.zone ? `<span class="tks-pt-zone">${esc(d.w.zone)}</span>` : ''}<span class="tks-pt-clock">${esc(num1 || '—')}${ap ? `<small>${esc(ap)}</small>` : ''}</span>${d.dot(d.time?.changed)}</button>`;
}
function ptRibbon(d) {
    const hr = ptHour(d.w);
    const pct = hr ? (hr.h / 24) * 100 : null;
    const clock = d.w.clock || '';
    const shift = pct == null ? '' : pct > 85 ? 'is-end' : pct < 15 ? 'is-start' : '';
    return `<button type="button" class="tks-pt-ribbon" data-bn="col-edit" data-field="${esc(d.time?.field || '')}" data-label="Time" title="Click to correct the time" aria-label="${esc(clock || d.time?.value || 'Time')}">
        ${pct != null ? `<span class="tks-pt-ribclock ${shift}" style="left: ${pct.toFixed(2)}%">${esc(clock)}${d.dot(d.time?.changed)}</span><span class="tks-pt-ribmark" style="left: ${pct.toFixed(2)}%"></span>` : `<span class="tks-pt-ribclock is-start">${esc(clock || '—')}</span>`}
        <span class="tks-pt-ribbar" aria-hidden="true"></span>
        <span class="tks-pt-ribticks" aria-hidden="true"><span>midnight</span><span>6 AM</span><span>noon</span><span>6 PM</span><span>midnight</span></span></button>`;
}
function ptWhere(d) {
    const date = d.time ? bnSplitTime(d.time.value).date.replace(/,\s*$/, '') : '';
    const ed = (field, label, inner, cls) => `<button type="button" class="${cls}" data-bn="col-edit" data-field="${esc(field || '')}" data-label="${label}" title="Click to correct the ${label.toLowerCase()}">${inner}</button>`;
    const parts = [];
    if (d.place) {
        if (d.where.rest) parts.push(ed(d.place.field, 'Location', esc(d.where.rest), 'tks-pt-wide'));
        parts.push(ed(d.place.field, 'Location', `${esc(d.where.name || d.place.value)}${d.dot(d.place.changed)}`, 'tks-pt-place'));
    }
    const sub = [];
    if (date) sub.push(`<span>${esc(date)}</span>`);
    if (d.elapsed) sub.push(`<span class="tks-pt-el">${esc(d.elapsed)}</span>`);
    if (d.wx) sub.push(ed(d.wx.field, 'Weather', `<i class="fa-solid ${bnWeatherIcon(d.wx.value)}" aria-hidden="true"></i>${esc(d.wx.value)}${d.dot(d.wx.changed)}`, 'tks-pt-wx'));
    if (sub.length) parts.push(`<span class="tks-pt-sub">${sub.join('<span aria-hidden="true">·</span>')}</span>`);
    return `<div class="tks-pt-where">${parts.join('')}</div>`;
}
function ptEditor() {
    if (!colEdit) return '';
    const locked = !!lkGet([colEdit.field]);
    return `<form class="tks-col-editor" data-col-form="1">
        <label><span>${esc(colEdit.label)}</span><input type="text" class="text_pole" name="v" value="${esc(colEdit.value)}" autocomplete="off"></label>
        <div class="tks-col-editbtns">${colEdit.label !== 'Time' ? lkBtn([colEdit.field], colEdit.value, `the ${colEdit.label.toLowerCase()}`) : ''}<span class="tks-bn-gap"></span>
          <button type="button" class="tks-bn-btn tks-col-txt" data-bn="col-edit-cancel">Cancel</button><button type="submit" class="tks-bn-btn tks-col-txt is-primary">Save</button></div>
        <small>Saves to the tracker on the latest message${locked ? ' (and the lock keeps it)' : ''}, so the next reply sees it.</small></form>`;
}
/** History: arrows, a dot for each of the last few trackers, the message number, Latest. */
function ptHistory(at, latest) {
    const chat = ctx().chat || [];
    const recent = [];
    for (let i = latest; i >= 0 && recent.length < 4; i--) if (bnHasTracker(chat[i])) recent.unshift(i);
    if (!recent.includes(at)) { recent.shift(); recent.unshift(at); recent.sort((a, b) => a - b); }
    const before = bnLastTracked(at - 1), after = at < latest ? dkNextTracked(at + 1) : -1;
    const arrow = (dir, to, icon, name) => `<button type="button" class="tks-bn-btn tks-dkc-arrow" data-bn="hist" data-dir="${dir}" data-to="${to}"${to < 0 ? ' disabled' : ''} title="${name}" aria-label="${name}"><i class="fa-solid ${icon}" aria-hidden="true"></i></button>`;
    const dots = recent.map(i => {
        const tm = dkWhen(bnText(chat[i]?.tracker?.Time ?? chat[i]?.tracker?.time ?? '')).clock;
        return `<button type="button" class="tks-pt-hdot${i === at ? ' is-on' : ''}" data-bn="hist" data-dir="dot" data-to="${i === latest ? 'latest' : i}" title="Message #${i}${tm ? ` · ${esc(tm)}` : ''}" aria-label="The tracker on message #${i}${tm ? `, ${esc(tm)}` : ''}" aria-pressed="${i === at}"><span></span></button>`;
    }).join('');
    return `<div class="tks-dkc-nav tks-pt-hist" role="group" aria-label="Tracker history">
        ${arrow('prev', before, 'fa-chevron-left', before < 0 ? 'No earlier tracker' : `The tracker on message #${before}`)}${dots}${arrow('next', after, 'fa-chevron-right', after < 0 ? 'This is the latest tracker' : `The tracker on message #${after}`)}
        <span class="tks-dkc-post" tabindex="-1">#${at}</span>
        ${at !== latest ? `<button type="button" class="tks-dkc-latest" data-bn="hist" data-dir="latest" data-to="latest" title="Back to the tracker on message #${latest}">Latest</button>` : '<span class="tks-dkc-now">Latest</span>'}
      </div>`;
}
function ptImg(name, find, cls) {
    const url = find.full(name);
    return `<span class="${cls}" style="--dk-hue: ${dkHue(name)}"><b>${esc(dkInitial(name))}</b>${url ? `<img src="${esc(url)}" alt="" loading="lazy" onerror="this.remove()">` : ''}</span>`;
}
function ptHero(cur, d, find) {
    const rows = cur.c?.rows || [];
    const poseRow = rows.find(r => DK_SUMMARY.test(r.key) && r.v);
    const poseLock = poseRow && cur.field ? lkBtn([cur.field, cur.name, poseRow.key], poseRow.v, `${cur.name}'s ${dkLabel(poseRow.key).toLowerCase()}`) : '';
    const pose = poseRow?.v || (cur.away ? (cur.place ? `Away · ${cur.place}` : 'Not in this scene') : cur.c ? colSummary(cur.c) : '');
    const thought = thMode(settings()) === 'off' ? null : rows.find(r => DK_THOUGHT.test(r.key) && r.v);
    const shown = thought && dkThShown(cur.name);
    return `<div class="tks-pt-hero">
        ${ptImg(cur.name, find, 'tks-pt-img')}
        ${ppCardKey() ? `<button type="button" class="tks-bn-btn tks-pt-ppbtn" data-bn="portrait" data-name="${esc(cur.name)}" title="Choose ${esc(cur.name)}'s portrait" aria-label="Choose ${esc(cur.name)}'s portrait"><i class="fa-solid fa-image-portrait" aria-hidden="true"></i></button>` : ''}
        <div class="tks-pt-over">
          <div class="tks-pt-nameline"><span class="tks-pt-name">${esc(cur.name)}</span>${d.dot(cur.c?.changed)}<span class="tks-bn-gap"></span>
            ${thought ? `<button type="button" class="tks-pt-thbtn${shown ? ' is-on' : ''}" data-bn="thought" data-name="${esc(cur.name)}" aria-pressed="${!!shown}" title="Private thoughts: shown only to you, never sent to the story"><i class="fa-solid ${shown ? 'fa-eye-slash' : 'fa-eye'}" aria-hidden="true"></i>${shown ? 'Hide thoughts' : 'Thoughts'}</button>` : ''}</div>
          ${pose ? `<p class="tks-pt-pose"><span>${esc(pose)}</span>${poseLock}</p>` : ''}
          ${shown ? `<p class="tks-pt-thought"><i class="fa-solid fa-cloud" aria-hidden="true"></i><span>${esc(thought.v)}</span></p>` : ''}
        </div></div>`;
}
function ptFaces(p, d, find, curName, speaker, following, s) {
    const faces = p.main.map(x => {
        const c = x.c, on = c.name === curName, hurt = colHurt(c), last = speaker && c.name === speaker;
        const label = [c.name, d.marks && c.changed ? 'changed this turn' : '', hurt ? 'hurt' : '', last ? 'spoke last' : '', on ? 'shown' : ''].filter(Boolean).join(', ');
        return `<button type="button" class="tks-pt-face${on ? ' is-on' : ''}" data-bn="pt-pick" data-name="${esc(c.name)}" aria-pressed="${on}" aria-label="${esc(label)}" title="${esc(c.name)}">
            ${ptImg(c.name, find, 'tks-pt-av')}${d.marks && c.changed ? '<span class="tks-col-dot"></span>' : ''}${hurt ? '<span class="tks-col-hurt" title="Hurt"><i class="fa-solid fa-heart-pulse" aria-hidden="true"></i></span>' : ''}${last ? '<span class="tks-pt-last">last</span>' : ''}</button>`;
    }).join('');
    const sw = s.ptAfterPick === 'switch';
    const label = following ? 'Follows who spoke last' : sw ? `${curName} until the next message` : `Stays on ${curName} · follow`;
    const title = following ? 'Click a face to keep someone else in view' : 'Go back to showing whoever spoke last';
    return `<div class="tks-pt-faces">${faces}<span class="tks-bn-gap"></span>
        <button type="button" class="tks-pt-follow${following ? '' : ' is-held'}" data-bn="pt-follow" aria-pressed="${following}" title="${title}"><i class="fa-solid ${following ? 'fa-arrows-rotate' : 'fa-thumbtack'}" aria-hidden="true"></i><span>${esc(label)}</span></button></div>`;
}
function ptFields(cur, d) {
    if (!cur.c) return '';
    const c = cur.c, field = cur.field, marks = d.marks;
    const lock = (r, what) => (field && r.key ? lkBtn([field, c.name, r.key], r.v, `${c.name}'s ${what}`) : '');
    const health = c.rows.filter(r => DK_HEALTH.test(r.key) && r.v);
    const rows = c.rows.filter(r => !health.includes(r) && !DK_THOUGHT.test(r.key) && !DK_SUMMARY.test(r.key) && r.v);
    return `<div class="tks-pt-fields">${health.map(r => dkHealthRow(r, marks, lock(r, dkLabel(r.key).toLowerCase()))).join('')}
        ${rows.map(r => `<div class="tks-pt-f"><div class="tks-dkc-fl"><span>${esc(dkLabel(r.key))}${d.dot(r.changed)}</span>${lock(r, dkLabel(r.key).toLowerCase())}</div><div class="tks-dkc-fv${marks && r.changed ? ' is-changed' : ''}">${esc(r.v)}</div></div>`).join('')}</div>`;
}
/** The first few things Chronicle holds about the person (relationships, then promises). */
function ptChronicle(name) {
    const r = chrFor(name);
    if (!r) return '';
    const all = [...r.rel.map(x => ({ k: `With ${x.with}`, icon: 'fa-heart-pulse', text: x.text, cls: '' })), ...r.prom.map(x => ({ k: 'Promised', icon: 'fa-handshake', text: x.text, cls: ' is-promise' }))];
    const shown = all.slice(0, 4);
    return `<section class="tks-pt-chr" aria-label="From Chronicle"><div class="tks-pt-chrhead"><h4 class="tks-dk-h">From Chronicle</h4><span class="tks-bn-gap"></span>
        <button type="button" class="tks-pt-chrall" data-bn="chronicle-person" data-name="${esc(name)}" title="Everything Chronicle has on ${esc(name)}"><i class="fa-solid fa-book-open" aria-hidden="true"></i>${all.length > shown.length ? `All ${all.length} in Chronicle` : 'Open in Chronicle'}</button></div>
        ${shown.map(x => `<div class="tks-pt-chrrow${x.cls}"><span class="tks-chr-k"><i class="fa-solid ${x.icon}" aria-hidden="true"></i>${esc(x.k)}</span><span class="tks-pt-chrv" title="${esc(x.text)}">${esc(x.text)}</span></div>`).join('')}</section>`;
}
function ptRail(m, s, d, p, find, away, curName) {
    const face = (name, changed, cls, title, extra = '') => `<button type="button" class="tks-pt-rface${cls}${name === curName ? ' is-on' : ''}" data-bn="pt-pick" data-name="${esc(name)}" aria-pressed="${name === curName}" aria-label="${esc(title)}" title="${esc(title)}">${ptImg(name, find, 'tks-pt-av')}${d.marks && changed ? '<span class="tks-col-dot"></span>' : ''}${extra}</button>`;
    const sup = p.support.map(x => face(x.c.name, x.c.changed, '', `${x.c.name} · here${colSummary(x.c) ? ` · ${colSummary(x.c)}` : ''}`)).join('');
    const gone = away.map(a => face(a.name, a.changed, ' is-away', `${a.name}${a.place ? ` · ${a.place}` : ' · away'}`)).join('');
    const npcs = s.bannerNpcs === 'hide' ? [] : p.npc;
    const npcHtml = npcs.length ? `<span class="tks-pt-railsep">NPCs</span>${npcs.map(x => face(x.c.name, x.c.changed, ' is-npc', `${x.c.name}${colSummary(x.c) ? ` · ${colSummary(x.c)}` : ''}`)).join('')}` : '';
    return `${sup || gone ? `<span class="tks-pt-railsep">Cast</span>${sup}${gone}` : ''}${npcHtml}<span class="tks-bn-gap"></span>${colSetBtn()}`;
}

function ptRender(bar, m, s, d, at, latest) {
    const head = bar.querySelector('.tks-bn-head'), body = bar.querySelector('.tks-bn-body');
    const rail = bar.querySelector('.tks-col-castrail'), foot = bar.querySelector('.tks-col-foot'), pop = bar.querySelector('.tks-col-pop');
    const left = s.dockSide === 'left';
    const p = colPeople(m);
    const find = dkAvatarIndex();
    const away = ptAway(m, p);
    bar.classList.add('has-castrail');
    bar.dataset.cast = 'rail';
    bar.style.setProperty('--col-k', '1');
    // who is shown: the person picked by hand, else whoever spoke last
    if (ptPick && s.ptAfterPick === 'switch' && (ctx().chat || []).length !== ptPickAt) ptPick = null;
    const all = [...p.main, ...p.support, ...p.npc];
    if (ptPick && !all.some(x => x.c.name === ptPick) && !away.some(a => a.name === ptPick)) ptPick = null;
    const speaker = ptSpeaker(p);
    const following = !ptPick;
    const curName = ptPick || speaker || all[0]?.c.name || null;
    const hit = all.find(x => x.c.name === curName);
    const gone = !hit && away.find(a => a.name === curName);
    const cur = hit ? { name: hit.c.name, c: hit.c, field: hit.field, npc: hit.npc } : gone ? { name: gone.name, away: true, place: gone.place } : null;
    const time = s.ptTime === 'ribbon' ? 'ribbon' : 'dial';
    head.innerHTML = `<div class="tks-col-bar">${ptHistory(at, latest)}<span class="tks-bn-gap"></span>
          <button type="button" class="tks-bn-btn" data-bn="edit" title="Open this tracker in Tracker Enhanced (edit or regenerate)" aria-label="Edit tracker"><i class="fa-solid fa-pen" aria-hidden="true"></i></button>
          <button type="button" class="tks-bn-btn" data-bn="side" title="Move the column to the ${left ? 'right' : 'left'}" aria-label="Move the column to the ${left ? 'right' : 'left'}"><i class="fa-solid fa-arrow-right-arrow-left" aria-hidden="true"></i></button>
          <button type="button" class="tks-bn-btn tks-pt-foldbtn${left ? '' : ' is-right'}" data-bn="min" title="Fold the column to the edge" aria-label="Fold the column">${PT_FOLD_SVG}</button></div>
        ${time === 'dial' ? `<div class="tks-pt-scene">${d.time ? ptDial(d) : ''}${ptWhere(d)}</div>` : `<div class="tks-pt-scene is-ribbon">${ptWhere(d)}${d.time ? ptRibbon(d) : ''}</div>`}
        ${ptEditor()}`;
    rail.innerHTML = ptRail(m, s, d, p, find, away, curName);
    const parts = [];
    if (cur) {
        parts.push(ptHero(cur, d, find));
        if (p.main.length) parts.push(ptFaces(p, d, find, curName, speaker, following, s));
        else parts.push(`<div class="tks-pt-faces is-empty"><span class="tks-bn-gap"></span><button type="button" class="tks-pt-follow${following ? '' : ' is-held'}" data-bn="pt-follow">${following ? 'Follows who spoke last' : 'Follow who spoke last'}</button></div>`);
        parts.push(ptFields(cur, d));
        if (!cur.npc) parts.push(ptChronicle(cur.name));
    } else parts.push(`<div class="tks-col-cast is-empty"><span class="tks-dkc-empty">No one in this tracker.</span>${colSetBtn(true)}</div>`);
    // (Living World's off-screen events stay in its own banner here)
    const top = body.scrollTop;
    body.removeAttribute('role');
    body.innerHTML = parts.join('');
    if (at !== latest) for (const b of bar.querySelectorAll('.tks-dk-lock')) b.remove();
    body.scrollTop = top;
    foot.innerHTML = ''; foot.hidden = true;
    pop.innerHTML = colSetup ? colSetupHtml(s, p) : '';
    pop.classList.toggle('is-open', !!pop.innerHTML);
    if (colEdit) { const inp = head.querySelector('.tks-col-editor input'); if (inp && document.activeElement?.closest?.('#tks-banner') == null) inp.focus(); }
}

// --------------------------------------------------- the dock: scene column ---
// 1.22.1: the whole row (thought included) is one button, and every colour starts from the theme.
// 1.22 (Layout → Dock design: Scene column): the tracker with no pictures, beside the chat (the avatars
// stay in the chat). On top, four tiles: the date, the hour (dial or ribbon, tinted by the time of day),
// the place (a faded compass) and the weather (a faded drawing and a colour for its type); click any to
// correct it. Then who's here as a short list: name, posture, the main cast's thoughts, and a health mark
// (a heart when hurt, a droplet for tiredness and the like). Click a name to open their fields with locks.
// NPCs share one line. Off-screen folds to a count; Coming up shows Chronicle's next thread.
const scLook = s => s.dockLook === 'scene';
const pxCol = s => ptLook(s) || scLook(s);   // the columns sized in pixels, with no pull tab
let scOpen = null;   // the person whose fields are open (one at a time)
// 1.22.4: a dot colour you pick for someone (every chat, by name, like portrait picks)
const scOwnColour = name => okColor(settings().scColors?.[String(name || '').trim().toLowerCase()]);
function scSetColour(name, colour) {
    const s = settings();
    const key = String(name || '').trim().toLowerCase();
    if (!key) return;
    s.scColors = { ...(s.scColors || {}) };
    if (colour && okColor(colour)) s.scColors[key] = colour; else delete s.scColors[key];
    ctx().saveSettingsDebounced();
}
const SC_TILES = [['own', 'Their own (follow the hour and the weather)'], ['theme', 'Your theme\'s accent']];
const SC_DOTS = [['one', 'One colour (your theme\'s accent, or the colour below)'], ['person', 'Each person\'s own colour'], ['off', 'None']];

const SC_DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const SC_MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
/** the time of day for the hour tile: its word and its tint */
function scPhase(w) {
    const h = w.hour != null ? w.hour + (w.minute || 0) / 60 : w.hourGuess;
    if (h == null) return { k: 'none', word: '' };
    if (h < 5) return { k: 'night', word: 'night' };
    if (h < 7) return { k: 'dawn', word: 'dawn' };
    if (h < 12) return { k: 'morning', word: 'morning' };
    if (h < 17) return { k: 'day', word: 'afternoon' };
    if (h < 18) return { k: 'dusk', word: 'late afternoon' };
    if (h < 20) return { k: 'dusk', word: 'dusk' };
    if (h < 22) return { k: 'night', word: 'evening' };
    return { k: 'night', word: 'night' };
}
// the faded drawings (stroke only, so they take the theme's colours)
const SC_CLOUD = 'M25 62a15 15 0 1 1 6-29 20 20 0 0 1 38 6 12 12 0 0 1 6 23z';
const SC_WX = {
    clear: 'M30 50a20 20 0 1 0 40 0a20 20 0 1 0 -40 0 M50 8v12 M50 80v12 M8 50h12 M80 50h12 M20 20l8 8 M72 72l8 8 M80 20l-8 8 M28 72l-8 8',
    night: 'M60 18a32 32 0 1 0 24 50 26 26 0 1 1 -24 -50z M22 20l2 4 4 2-4 2-2 4-2-4-4-2 4-2z',
    cloud: SC_CLOUD,
    rain: `${SC_CLOUD} M34 72l-5 12 M50 72l-5 12 M66 72l-5 12`,
    snow: `${SC_CLOUD} M34 72l-4 9 M50 72l-4 9 M66 72l-4 9 M42 86l-2 4 M58 86l-2 4`,
    storm: `${SC_CLOUD} M54 66l-9 14h9l-7 14`,
    mist: 'M14 36h72 M22 50h64 M10 64h70 M26 78h56',
    wind: 'M10 38h52a10 10 0 1 0 -10 -10 M10 54h70a12 12 0 1 1 -12 12 M10 70h36',
};
const SC_COMPASS = '<svg class="tks-sc-art" viewBox="0 0 100 100" aria-hidden="true"><path d="M50 10a40 40 0 1 0 0.1 0 M50 20a30 30 0 1 0 0.1 0 M50 4v8 M50 88v8 M4 50h8 M88 50h8 M50 24L58 50L50 76L42 50Z"></path><path class="is-fill" d="M50 24L58 50H42Z"></path></svg>';
// 1.23: Meteocons (Bas Milius, MIT; meteocons/ in this folder) for the weather tile. Inline, so they
// animate and Monochrome takes the tile's colour; still when Weather → Motion asks for it.
const SC_MC_BASE = '/scripts/extensions/third-party/SillyTavern-TrackerStyles/meteocons/';
const SC_MC_STYLES = ['fill', 'flat', 'line', 'monochrome'];
const SC_WX_ICONS = [['fill', 'Meteocons: fill'], ['flat', 'Meteocons: flat'], ['line', 'Meteocons: line'], ['monochrome', 'Meteocons: one colour (follows the tile)'], ['drawing', 'A simple faded drawing']];
const scMcCache = new Map();
/** the Meteocons icon for this weather */
function scMeteo(text, k, w) {
    const low = String(text || '').toLowerCase();
    const night = scPhase(w).k === 'night';
    if (k === 'storm') return /rain|shower|downpour|pour/.test(low) ? 'thunderstorms-rain' : 'thunderstorms';
    if (k === 'snow') return /sleet/.test(low) ? 'sleet' : /hail/.test(low) ? 'hail' : 'snow';
    if (k === 'rain') return /drizzle/.test(low) ? 'drizzle' : 'rain';
    if (k === 'mist') return /smok/.test(low) ? 'smoke' : /haz/.test(low) ? 'haze' : /dust|sand/.test(low) ? 'dust' : /mist/.test(low) ? 'mist' : night ? 'fog-night' : 'fog';
    if (k === 'wind') return 'wind';
    if (k === 'night') return 'clear-night';
    if (k === 'clear') return 'clear-day';
    if (/partly|scattered|broken|patchy|some cloud/.test(low)) return night ? 'partly-cloudy-night' : 'partly-cloudy-day';
    if (/overcast|grey|gray|heavy cloud/.test(low)) return 'overcast';
    if (/cloud/.test(low)) return 'cloudy';
    return night ? 'partly-cloudy-night' : 'partly-cloudy-day';   // words the tile can't place
}
function scMcStill() {
    const m = settings().weatherMotion || 'system';
    return m === 'still' || (m === 'system' && !!globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
}
function scMcPause(el) { if (scMcStill()) { const svg = el.querySelector('svg'); try { svg?.pauseAnimations?.(); svg?.setCurrentTime?.(0.4); } catch { /* ignore */ } } }
/** fills each icon slot (cached after the first fetch) */
async function scLoadIcons(root) {
    for (const el of root.querySelectorAll('.tks-sc-mc[data-mc]')) {
        if (el.querySelector('svg')) { scMcPause(el); continue; }
        const key = el.dataset.mc;
        let svg = scMcCache.get(key);
        if (svg == null) {
            try {
                const r = await fetch(SC_MC_BASE + key + '.svg');
                svg = r.ok ? await r.text() : '';
                if (!/^\s*<svg[\s>]/.test(svg)) svg = '';
            } catch { svg = ''; }
            scMcCache.set(key, svg);
        }
        if (!el.isConnected || el.dataset.mc !== key) continue;
        if (svg) { el.innerHTML = svg; scMcPause(el); } else el.classList.add('is-missing');
    }
}

/** the weather tile's kind and headline word */
function scWeather(text, w) {
    const t = String(text || ''), low = t.toLowerCase();
    const type = wxType(t);
    const phase = scPhase(w).k;
    if (type === 'storm') return { k: 'storm', word: /thunder/.test(low) ? 'Thunderstorm' : 'Storm' };
    if (type === 'snow') return { k: 'snow', word: /sleet/.test(low) ? 'Sleet' : /blizzard/.test(low) ? 'Blizzard' : 'Snow' };
    if (type === 'rain') return { k: 'rain', word: /drizzle/.test(low) ? 'Drizzle' : /shower/.test(low) ? 'Showers' : 'Rain' };
    if (type === 'mist') return { k: 'mist', word: /fog/.test(low) ? 'Fog' : /haze/.test(low) ? 'Haze' : 'Mist' };
    if (/\b(wind|windy|gust\w*|gale|breez\w*)\b/.test(low)) return { k: 'wind', word: /gale/.test(low) ? 'Gale' : /breez/.test(low) ? 'Breezy' : 'Windy' };
    if (/\b(cloud\w*|overcast|grey|gray)\b/.test(low)) return { k: 'cloud', word: /overcast/.test(low) ? 'Overcast' : /partly|scattered|broken|patchy/.test(low) ? 'Partly cloudy' : 'Cloudy' };
    if (type === 'clear') return phase === 'night' ? { k: 'night', word: 'Clear night' } : { k: 'clear', word: /sunny|sun\b/.test(low) ? 'Sunny' : 'Clear' };
    return { k: 'cloud', word: dkWeather(t).main || 'Weather', plain: true };
}

function scWxArt(text, k, w) {
    const st = settings().scWxIcons;
    if (!SC_MC_STYLES.includes(st)) return `<svg class="tks-sc-art" viewBox="0 0 100 100" aria-hidden="true"><path d="${SC_WX[k.k]}"></path></svg>`;
    const key = `${st}/${scMeteo(text, k.k, w)}`;
    return `<span class="tks-sc-mc is-${st}" data-mc="${key}" aria-hidden="true">${scMcCache.get(key) || ''}</span>`;
}
function scTiles(d, at, latest) {
    const w = d.w, edit = (field, label) => `data-bn="col-edit" data-field="${esc(field || '')}" data-label="${label}"`;
    const tiles = [];
    if (d.time) {
        const month = w.month >= 0 ? SC_MONTHS[w.month] : '';
        const wd = w.weekday ? SC_DAYS.find(x => x.startsWith(w.weekday)) || w.weekday : '';
        const sub = [w.year, d.elapsed ? `${d.elapsed.replace(/^\+/, '')} later` : ''].filter(Boolean).join(' · ');
        const top = month ? `${month}${w.day ? ` ${w.day}` : ''}` : '';
        const big = wd || (month ? '' : bnSplitTime(d.time.value).date.replace(/,\s*$/, '') || d.time.value);
        tiles.push(`<button type="button" class="tks-sc-tile is-date" ${edit(d.time.field, 'Time')} title="Click to correct the date and time" aria-label="${esc(d.time.value)}. Click to correct">
            ${w.day ? `<span class="tks-sc-bigday" aria-hidden="true">${w.day}</span>` : ''}
            ${top ? `<span class="tks-sc-kicker">${esc(top)}</span>` : ''}${big ? `<span class="tks-sc-title">${esc(big)}</span>` : ''}${sub ? `<span class="tks-sc-sub">${esc(sub)}</span>` : ''}</button>`);
        const ph = scPhase(w);
        const ribbon = settings().ptTime === 'ribbon';
        tiles.push(`<div class="tks-sc-tile is-time is-${ph.k}${ribbon ? ' is-ribbon' : ''}">${ribbon ? scRibbon(d) : ptDial(d)}${ph.word ? `<span class="tks-sc-phase">${ph.word}</span>` : ''}</div>`);
    }
    if (d.place) {
        tiles.push(`<button type="button" class="tks-sc-tile is-place" ${edit(d.place.field, 'Location')} title="Click to correct the location">${SC_COMPASS}
            <span class="tks-sc-title">${esc(d.where.name || d.place.value)}${d.dot(d.place.changed)}</span>${d.where.rest ? `<span class="tks-sc-sub">${esc(d.where.rest)}</span>` : ''}</button>`);
    }
    if (d.wx) {
        const k = scWeather(d.wx.value, w);
        const inside = d.place ? wxIndoors(d.place.value) : null;   // 1.22.5: Inside or Outside, as the weather layer decides
        tiles.push(`<button type="button" class="tks-sc-tile is-wx is-${k.k}" ${edit(d.wx.field, 'Weather')} title="Click to correct the weather">
            ${scWxArt(d.wx.value, k, w)}
            <span class="tks-sc-title"><span>${esc(k.word)}</span>${inside == null ? '' : `<span class="tks-sc-tag${inside ? ' is-in' : ' is-out'}">${inside ? 'Inside' : 'Outside'}</span>`}${d.dot(d.wx.changed)}</span>${k.plain && k.word === d.wx.value ? '' : `<span class="tks-sc-sub">${esc(d.wx.value)}</span>`}</button>`);
    }
    return tiles.length ? `<div class="tks-sc-tiles${tiles.length % 2 ? ' is-odd' : ''}">${tiles.join('')}</div>` : '';
}
/** the hour on a day bar, short enough for a tile */
function scRibbon(d) {
    const hr = ptHour(d.w);
    const pct = hr ? (hr.h / 24) * 100 : null;
    const clock = d.w.clock || '';
    const m = clock.match(/^(.*?)\s*([AP]\.?M\.?)$/i);
    const num1 = m ? m[1] : clock, ap = m ? m[2].replace(/\./g, '').toUpperCase() : '';
    return `<button type="button" class="tks-sc-ribbon" data-bn="col-edit" data-field="${esc(d.time?.field || '')}" data-label="Time" title="Click to correct the time" aria-label="${esc(clock || d.time?.value || 'Time')}">
        <span class="tks-sc-clock">${esc(num1 || '—')}${ap ? `<small>${esc(ap)}</small>` : ''}${d.w.zone ? `<small class="tks-sc-zone">${esc(d.w.zone)}</small>` : ''}${d.dot(d.time?.changed)}</span>
        <span class="tks-sc-ribbar" aria-hidden="true">${pct != null ? `<span class="tks-sc-ribmark" style="left: ${pct.toFixed(2)}%"></span>` : ''}</span>
        <span class="tks-sc-ribticks" aria-hidden="true"><span>12</span><span>6</span><span>noon</span><span>6</span><span>12</span></span></button>`;
}

/** one person's row: name, marks, posture, (thought), and their fields when open */
function scPerson(x, d, at, latest) {
    const c = x.c, name = c.name, open = scOpen === name;
    const health = c.rows.filter(r => DK_HEALTH.test(r.key) && r.v && !dkFineHealth(r.v));   // 1.23.6: asleep / fine → no mark
    const hurt = health.some(r => !dkMinorHealth(r.v)), minor = !hurt && health.length > 0;
    const thoughtRow = thMode(settings()) === 'off' ? null : c.rows.find(r => DK_THOUGHT.test(r.key) && r.v);
    const shown = thoughtRow && dkThShown(name);
    const showThought = shown && (open || !x.npc);   // 1.23.3: supporting cast too, not only the main cast
    const pose = colSummary(c);
    const own = scOwnColour(name);
    const mark = hurt ? `<span class="tks-sc-hurt" title="Hurt: ${esc(health.map(r => r.v).join('; '))}"><i class="fa-solid fa-heart-pulse" aria-hidden="true"></i><span class="tks-dk-sr">hurt</span></span>`
        : minor ? `<span class="tks-sc-minor" title="${esc(health.map(r => r.v).join('; '))}"><i class="fa-solid fa-droplet" aria-hidden="true"></i><span class="tks-dk-sr">tired or worn</span></span>` : '';
    let fields = '';
    if (open) {
        const field = x.field, live = at === latest;
        const lock = r => (live && field && r.key ? lkBtn([field, name, r.key], r.v, `${name}'s ${dkLabel(r.key).toLowerCase()}`) : '');
        const poseRow = c.rows.find(r => DK_SUMMARY.test(r.key) && r.v);
        const rows = [...(poseRow ? [poseRow] : []), ...health, ...c.rows.filter(r => r.v && !DK_HEALTH.test(r.key) && !DK_THOUGHT.test(r.key) && !DK_SUMMARY.test(r.key))];
        const chr = !x.npc && chrFor(name);
        const nChr = chr ? chr.rel.length + chr.prom.length : 0;
        fields = `<div class="tks-sc-fields">
            ${rows.map(r => { const h = DK_HEALTH.test(r.key); return `<div class="tks-sc-f${h ? (dkMinorHealth(r.v) ? ' is-minor' : ' is-hurt') : ''}${d.marks && r.changed ? ' is-changed' : ''}"><span class="tks-sc-k">${esc(dkLabel(r.key))}</span><span class="tks-sc-v">${esc(r.v)}</span>${lock(r)}</div>`; }).join('')}
            <div class="tks-sc-links">
              ${thoughtRow && !x.npc ? `<button type="button" class="tks-sc-link" data-bn="thought" data-name="${esc(name)}" aria-pressed="${!!shown}">${shown ? 'Hide thoughts' : 'Thoughts'}</button>` : ''}
              ${!x.npc && ppCardKey() ? `<button type="button" class="tks-sc-link" data-bn="portrait" data-name="${esc(name)}">Portrait</button>` : ''}
              ${!x.npc ? `<label class="tks-sc-link tks-sc-pick" title="The dot by ${esc(name)}'s name, in every chat"><input type="color" data-sc-colour="${esc(name)}" value="${own && /^#[0-9a-f]{6}$/i.test(own) ? own : '#b7a6e8'}" aria-label="Dot colour for ${esc(name)}">Dot colour</label>${own ? `<button type="button" class="tks-sc-link" data-bn="sc-colour-clear" data-name="${esc(name)}">Reset dot</button>` : ''}` : ''}
              ${nChr ? `<button type="button" class="tks-sc-link" data-bn="chronicle-person" data-name="${esc(name)}">In Chronicle · ${nChr}</button>` : ''}
            </div></div>`;
    }
    return `<div class="tks-sc-person${open ? ' is-open' : ''}">
        <button type="button" class="tks-sc-row" data-bn="sc-open" data-name="${esc(name)}" aria-expanded="${open}">
          <span class="tks-sc-nameline"><span class="tks-sc-hue${own ? ' has-own' : ''}" style="--dk-hue: ${dkHue(name)}${own ? `; --sc-own: ${own}` : ''}"></span><span class="tks-sc-name">${esc(name)}</span>${d.dot(c.changed)}${mark}<span class="tks-bn-gap"></span><i class="fa-solid fa-chevron-right tks-sc-chev" aria-hidden="true"></i></span>
          ${pose && !open ? `<span class="tks-sc-pose">${esc(pose)}</span>` : ''}
          ${showThought ? `<span class="tks-sc-thought">“${esc(thoughtRow.v)}”</span>` : ''}</button>
        ${fields}</div>`;
}

/** Chronicle's soonest thread, in two lines */
function scComingUp(nowText) {
    if (!chrState()) return '';
    let row = null, total = 0;
    try {
        const cu = typeof globalThis.Chronicle?.comingUp === 'function' ? globalThis.Chronicle.comingUp({ now: nowText || '', max: 1 }) : null;
        if (cu) { total = cu.total || 0; const t = cu.rows?.[0]; if (t) row = { title: t.title || String(t.text || '').slice(0, 60), due: t.due, rel: t.rel, late: t.late }; }
        else {
            const open = (chrState().threads || []).filter(t => t.status === 'open');
            total = open.length;
            const nw = dkWhen(nowText || '');
            const at = t => (t.due ? msStamp(dkWhen(t.due), nw.year) : null);
            const t = open.map((t, i) => ({ t, i, a: at(t) })).sort((x, y) => (x.a ?? Infinity) - (y.a ?? Infinity) || x.i - y.i)[0]?.t;
            if (t) { const r = t.due ? chrRel(t.due, nowText) : { text: '', late: false }; row = { title: t.title || chrCur(t).slice(0, 60), due: t.due, rel: r.text, late: r.late }; }
        }
    } catch (e) { console.warn('[Tracker Styles] Chronicle threads:', e); }
    if (!row) return '';
    const due = row.due ? `<span class="tks-sc-due${row.late ? ' is-late' : ''}">${row.late ? 'was due' : 'due'} ${esc(row.due)}${row.rel ? ` · ${esc(row.rel)}` : ''}</span>` : '';
    return `<section class="tks-sc-sec tks-sc-coming" aria-label="Coming up"><div class="tks-sc-head"><h4 class="tks-sc-h">Coming up</h4>${total > 1 ? `<span class="tks-sc-n">${total}</span>` : ''}<span class="tks-bn-gap"></span>
        <button type="button" class="tks-sc-link" data-bn="chronicle-threads">Chronicle</button></div>
        <span class="tks-sc-thread">${esc(row.title)}</span>${due}</section>`;
}

function scRender(bar, m, s, d, at, latest) {
    const head = bar.querySelector('.tks-bn-head'), body = bar.querySelector('.tks-bn-body');
    const rail = bar.querySelector('.tks-col-castrail'), foot = bar.querySelector('.tks-col-foot'), pop = bar.querySelector('.tks-col-pop');
    const left = s.dockSide === 'left';
    const p = colPeople(m);
    bar.classList.remove('has-castrail', 'tks-pt');
    bar.dataset.cast = '';
    rail.innerHTML = '';
    const all = [...p.main, ...p.support, ...p.npc];
    if (scOpen && !all.some(x => x.c.name === scOpen)) scOpen = null;
    head.innerHTML = `<div class="tks-col-bar">${dkHistory(at, latest)}<span class="tks-bn-gap"></span>
          <button type="button" class="tks-bn-btn" data-bn="edit" title="Open this tracker in Tracker Enhanced (edit or regenerate)" aria-label="Edit tracker"><i class="fa-solid fa-pen" aria-hidden="true"></i></button>
          <button type="button" class="tks-bn-btn" data-bn="side" title="Move the column to the ${left ? 'right' : 'left'}" aria-label="Move the column to the ${left ? 'right' : 'left'}"><i class="fa-solid fa-arrow-right-arrow-left" aria-hidden="true"></i></button>
          <button type="button" class="tks-bn-btn tks-pt-foldbtn${left ? '' : ' is-right'}" data-bn="min" title="Fold the column to the edge" aria-label="Fold the column">${PT_FOLD_SVG}</button></div>
        ${scTiles(d, at, latest)}
        ${ptEditor()}`;
    scLoadIcons(head);
    const parts = [];
    const people = [...p.main.map(x => ({ ...x, main: true })), ...p.support];
    const nHere = people.length, nNpc = s.bannerNpcs === 'hide' ? 0 : p.npc.length;
    const count = [nHere ? String(nHere) : '', nNpc ? `${nNpc} NPC${nNpc === 1 ? '' : 's'}` : ''].filter(Boolean).join(' + ');
    let list = '';
    if (people.length) {
        list = p.main.map(x => scPerson({ ...x, main: true }, d, at, latest)).join('');
        if (p.support.length) list += `${p.main.length ? '<span class="tks-sc-sub-h">Supporting</span>' : ''}${p.support.map(x => scPerson(x, d, at, latest)).join('')}`;
    }
    if (nNpc) {
        list += `<div class="tks-sc-npcs"><span class="tks-sc-npch">Also here</span> ${p.npc.map(x => {
            const doing = colSummary(x.c);
            return `<button type="button" class="tks-sc-npc${scOpen === x.c.name ? ' is-on' : ''}" data-bn="sc-open" data-name="${esc(x.c.name)}" aria-expanded="${scOpen === x.c.name}" title="${esc(doing)}">${esc(x.c.name)}${d.dot(x.c.changed)}</button>`;
        }).join('<span aria-hidden="true"> · </span>')}</div>`;
        const npcOpen = p.npc.find(x => x.c.name === scOpen);
        if (npcOpen) list += scPerson({ ...npcOpen, npc: true }, d, at, latest).replace('class="tks-sc-person is-open"', 'class="tks-sc-person is-open is-npc"');
    }
    parts.push(`<section class="tks-sc-sec tks-sc-here" aria-label="Here"><div class="tks-sc-head"><h4 class="tks-sc-h">Here</h4>${count ? `<span class="tks-sc-n">${count}</span>` : ''}<span class="tks-bn-gap"></span>${colSetBtn()}</div>
        ${list || '<span class="tks-dkc-empty">No one in this tracker.</span>'}</section>`);
    const away = m.away?.items || [];
    if (away.length) {
        const first = away[0];
        parts.push(`<section class="tks-sc-sec tks-sc-away" aria-label="Off-screen"><button type="button" class="tks-sc-awaybtn" data-bn="col-away" aria-expanded="${colAwayOpen}">
            <h4 class="tks-sc-h">Off-screen</h4><span class="tks-sc-n">${away.length}</span>${m.away.changed ? '<span class="tks-bn-dot"></span>' : ''}<span class="tks-bn-gap"></span>
            ${colAwayOpen ? '' : `<span class="tks-sc-hint">${esc(first.name)}${first.place ? ` · ${esc(first.place)}` : ''}</span>`}<i class="fa-solid fa-chevron-right tks-sc-chev" aria-hidden="true"></i></button>
            ${colAwayOpen ? `<div class="tks-sc-awaylist">${away.map(a => `<span class="tks-sc-an">${esc(a.name || '')}${d.dot(a.changed)}</span><span class="tks-sc-ap">${esc(a.place || '')}</span>`).join('')}</div>` : ''}</section>`);
    }
    const cu = scComingUp(d.time?.value || '');
    if (cu) parts.push(cu);
    const top = body.scrollTop;
    body.removeAttribute('role');
    body.innerHTML = parts.join('');
    if (at !== latest) for (const b of bar.querySelectorAll('.tks-dk-lock')) b.remove();
    body.scrollTop = top;
    foot.innerHTML = ''; foot.hidden = true;
    pop.innerHTML = colSetup ? colSetupHtml(s, p) : '';
    pop.classList.toggle('is-open', !!pop.innerHTML);
    if (colEdit) { const inp = head.querySelector('.tks-col-editor input'); if (inp && document.activeElement?.closest?.('#tks-banner') == null) inp.focus(); }
}

// --------------------------------------------------------- weather layer ---
// Rain, snow, mist, stars, sun and the low light of dawn and dusk, drawn behind the chat
// from the newest tracker's Weather and Time (and Location, to tell inside from outside).
const WX_LEVELS = [['off', 'Off'], ['subtle', 'Subtle'], ['full', 'Full']];
const WX_INDOOR = [['faint', 'Faint'], ['hide', 'Hidden'], ['same', 'The same as outside']];
const WX_MOTION = [['system', 'Follow the system (still when it asks for less motion)'], ['still', 'Always still'], ['moving', 'Always moving']];
const WX_TYPES = [
    ['storm', /thunder|lightning|storm/],
    ['snow', /snow|sleet|blizzard|flurr/],
    ['rain', /rain|drizzle|shower|downpour/],
    ['mist', /mist|fog|haze|misty|foggy/],
    ['clear', /clear|sunny|sun\b|cloudless|starry|bright/],
];
// "rain thinning, thunder passed": a word followed by passed/stopped/over no longer counts
const WX_PAST = /^\W{0,3}(?:has\s+|had\s+)?(?:passed|stopped|ended|cleared|over|gone|lifted|eased off|let up)\b/;
function wxType(text) {
    const t = String(text || '').toLowerCase();
    let best = null, at = Infinity;
    for (const [type, re] of WX_TYPES) {
        const g = new RegExp(re.source, 'g');
        let mm;
        while ((mm = g.exec(t))) {
            if (WX_PAST.test(t.slice(mm.index + mm[0].length))) continue;
            if (mm.index < at) { at = mm.index; best = type; }
            break;
        }
    }
    return best;
}
const WX_INSIDE = /\b(room|suite|bay|hall|chamber|quarters|office|lab|laboratory|kitchen|bedroom|bathroom|library|corridor|hallway|inside|indoors|interior|apartment|flat|house|lounge|bar|tavern|inn|cell|ward|infirmary|medical|hospital|cockpit|cabin|tent|cave|study|gym|throne|vault|basement|attic|elevator|lobby|foyer|car|jet|quinjet|ship)\b/i;
const WX_OUTSIDE = /\b(garden|courtyard|balcony|street|road|field|forest|woods|beach|roof|rooftop|terrace|park|outside|outdoors|yard|deck|porch|bridge|plaza|square|meadow|shore|harbou?r|dock|lake|river|mountain|cliff|desert|camp)\b/i;
const wxIndoors = loc => !WX_OUTSIDE.test(loc || '') && WX_INSIDE.test(loc || '');
const wxPhase = h => (h == null ? '' : h >= 5 && h < 7 ? 'dawn' : h >= 18 && h < 20 ? 'dusk' : h >= 20 || h < 5 ? 'night' : 'day');
// spread particles with a fixed pattern, so redraws don't jump
const wxRand = seed => { let x = seed; return () => { x = (x * 9301 + 49297) % 233280; return x / 233280; }; };
let wxSig = '';
function wxRemove() { document.getElementById('tks-weather')?.remove(); wxSig = ''; document.documentElement.classList.remove('tks-wx-on'); }
function updateWeather() {
    const s = settings();
    if (!isOn(s) || !s.weatherFx || s.weatherFx === 'off') { wxRemove(); return; }
    const chat = ctx().chat || [];
    const idx = bnLastTracked();
    if (idx < 0) { wxRemove(); return; }
    const t = chat[idx].tracker || {};
    const fields = bnFields(t).filter(f => f.type === 'STRING');
    const val = re => { const f = fields.find(f => re.test(f.name)); return f && !bnBlank(t[f.name]) ? String(t[f.name]) : ''; };
    const weather = val(/weather/i), when = dkWhen(val(/^time$|clock|date|^when/i) || val(/time/i)), place = val(/locat|place|where|setting/i);
    const type = wxType(weather);
    const phase = wxPhase(when.hour ?? when.hourGuess);
    const inside = wxIndoors(place);
    if (inside && s.weatherIndoor === 'hide') { wxRemove(); return; }
    const full = s.weatherFx === 'full';
    const strength = (full ? 1 : .55) * (inside && s.weatherIndoor !== 'same' ? .35 : 1);
    const sig = JSON.stringify([type, phase, strength, full, s.weatherMotion, s.weatherTint]);
    if (!type && !['dawn', 'dusk', 'night'].includes(phase)) { wxRemove(); return; }
    if (sig === wxSig && document.getElementById('tks-weather')) return;
    wxSig = sig;
    const r = wxRand(idx + 7);
    const parts = [];
    if (phase === 'dawn' || phase === 'dusk') parts.push('<i class="tks-wx-glow"></i>');
    if (phase === 'night') parts.push('<i class="tks-wx-night"></i>');
    if (type === 'rain' || type === 'storm') {
        const n = full ? 110 : 55;
        for (let i = 0; i < n; i++) parts.push(`<i class="tks-wx-drop" style="left:${(r() * 100).toFixed(2)}%;animation-duration:${(.55 + r() * .5).toFixed(2)}s;animation-delay:-${(r() * 2).toFixed(2)}s;opacity:${(.35 + r() * .65).toFixed(2)}"></i>`);
        if (type === 'storm') parts.push('<i class="tks-wx-flash"></i>');
    }
    if (type === 'snow') {
        const n = full ? 70 : 36;
        for (let i = 0; i < n; i++) { const sz = (2 + r() * 4).toFixed(1); parts.push(`<i class="tks-wx-flake" style="left:${(r() * 100).toFixed(2)}%;width:${sz}px;height:${sz}px;animation-duration:${(9 + r() * 10).toFixed(1)}s,${(3 + r() * 3).toFixed(1)}s;animation-delay:-${(r() * 18).toFixed(1)}s,-${(r() * 6).toFixed(1)}s"></i>`); }
    }
    if (type === 'mist') {
        for (let i = 0; i < 5; i++) parts.push(`<i class="tks-wx-band" style="top:${(8 + i * 18 + r() * 6).toFixed(1)}%;animation-duration:${(38 + r() * 30).toFixed(0)}s;animation-delay:-${(r() * 40).toFixed(0)}s"></i>`);
    }
    if (type === 'clear' && phase === 'night') {
        for (let i = 0; i < (full ? 70 : 40); i++) parts.push(`<i class="tks-wx-star" style="left:${(r() * 100).toFixed(2)}%;top:${(r() * 70).toFixed(2)}%;animation-duration:${(2 + r() * 4).toFixed(1)}s;animation-delay:-${(r() * 5).toFixed(1)}s"></i>`);
    }
    if (type === 'clear' && phase === 'day') parts.push('<i class="tks-wx-sun"></i>');
    let el = document.getElementById('tks-weather');
    if (!el) {
        el = document.createElement('div');
        el.id = 'tks-weather';
        el.setAttribute('aria-hidden', 'true');
        document.body.prepend(el);
    }
    el.className = `tks-wx tks-wx-${type || 'none'} tks-wx-${phase || 'any'} tks-wx-motion-${s.weatherMotion || 'system'}${s.weatherTint !== false ? ' is-tinted' : ''}`;
    el.style.setProperty('--wx-k', String(strength));
    el.innerHTML = parts.join('');
    document.documentElement.classList.add('tks-wx-on');
}

// ------------------------------------------------ the floating window ---
function bnFloatClamp(g) {
    const top = document.getElementById('top-bar')?.getBoundingClientRect().bottom || 40;
    const w = Math.min(Math.max(g.w || 390, 280), window.innerWidth - 16);
    const h = Math.min(Math.max(g.h || 640, 160), window.innerHeight - top - 16);
    return { w, h, x: Math.min(Math.max(g.x ?? window.innerWidth - w - 24, 8), window.innerWidth - w - 8), y: Math.min(Math.max(g.y ?? top + 16, top + 4), window.innerHeight - 60) };
}
function bnFloatPlace(bar) {
    const g = bnFloatClamp(bnLoad(BN_FLOAT_KEY, {}));
    Object.assign(bar.style, { left: `${g.x}px`, top: `${g.y}px`, width: `${g.w}px`, height: `${g.h}px` });
    // moving: drag the title bar
    bar.addEventListener('pointerdown', e => {
        if (e.button !== 0 || !e.target.closest('.tks-bn-head') || e.target.closest('button')) return;
        e.preventDefault();
        const r = bar.getBoundingClientRect(), dx = e.clientX - r.left, dy = e.clientY - r.top;
        bar.classList.add('is-moving');
        const move = ev => {
            const c = bnFloatClamp({ x: ev.clientX - dx, y: ev.clientY - dy, w: r.width, h: r.height });
            bar.style.left = `${c.x}px`; bar.style.top = `${c.y}px`;
        };
        const up = () => {
            window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up);
            bar.classList.remove('is-moving');
            const nr = bar.getBoundingClientRect();
            bnStore(BN_FLOAT_KEY, { ...bnLoad(BN_FLOAT_KEY, {}), x: Math.round(nr.left), y: Math.round(nr.top) });
        };
        window.addEventListener('pointermove', move); window.addEventListener('pointerup', up);
    });
    // resizing: the corner handle (CSS resize); the size is remembered on this device
    let t;
    new ResizeObserver(() => {
        if (bar.classList.contains('is-min') || !bar.isConnected) return;
        clearTimeout(t);
        t = setTimeout(() => {
            const r = bar.getBoundingClientRect();
            if (r.width && r.height) bnStore(BN_FLOAT_KEY, { ...bnLoad(BN_FLOAT_KEY, {}), w: Math.round(r.width), h: Math.round(r.height) });
        }, 250);
    }).observe(bar);
}
let bnWasNarrow = null;
function bnOnResize() {
    const narrow = bnNarrow();
    if (narrow !== bnWasNarrow) { bnWasNarrow = narrow; bnLastSig = ''; scheduleBanner(); return; }
    const bar = document.getElementById('tks-banner');
    if (bar?.dataset.mode === 'float') {
        const r = bar.getBoundingClientRect();
        const c = bnFloatClamp({ x: r.left, y: r.top, w: r.width, h: bar.classList.contains('is-min') ? 160 : r.height });
        bar.style.left = `${c.x}px`; bar.style.top = `${c.y}px`;
    }
}

function ppWatch() {
    const { eventSource, event_types: E } = ctx();
    const go = () => ppLoad().then(() => { bnLastSig = ''; scheduleBanner(); }).catch(() => {});
    if (E?.CHAT_CHANGED) eventSource.on(E.CHAT_CHANGED, go);
    go();
}
function watchBanner() {
    ppWatch();
    bnWasNarrow = bnNarrow();
    let rt;
    window.addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(bnOnResize, 120); });
    const { eventSource, event_types: E } = ctx();
    const evs = ['CHAT_CHANGED', 'MESSAGE_DELETED', 'MESSAGE_SWIPED', 'MESSAGE_EDITED', 'MESSAGE_UPDATED', 'CHARACTER_MESSAGE_RENDERED', 'USER_MESSAGE_RENDERED', 'MORE_MESSAGES_LOADED'];
    for (const k of evs) if (E?.[k]) eventSource.on(E[k], scheduleBanner);
    eventSource.on(E?.CHAT_CHANGED, () => bnSetOpen(false));
    for (const ev of ['TRACKER_ENHANCED_PREVIEW_ADDED', 'TRACKER_ENHANCED_PREVIEW_UPDATED']) eventSource.on(ev, scheduleBanner);
    // the sheet closes when you go back to typing, or with Escape
    document.addEventListener('focusin', e => { if (bnOpen && e.target?.id === 'send_textarea') bnSetOpen(false); });
    document.addEventListener('keydown', e => { if (bnOpen && e.key === 'Escape' && !document.querySelector('dialog[open], .popup[open]')) bnSetOpen(false); });
    scheduleBanner();
}

// ------------------------------------------- Tracker Enhanced window ---
// Tracker Enhanced only refreshes its Tracker window on a chat switch when the new chat already has
// a tracker; otherwise the window keeps the previous chat's tracker and message number (and its
// Edit / Regenerate / Delete would act on that number in the new chat). Kept here rather than as a
// patch to Tracker Enhanced so its updates can't undo it. Works through TE's own UI: reopening from
// its wand-menu item loads the current chat's last message, as when you open it yourself.
const TE_WINDOW = '#trackerEnhancedInterface';
const TE_MENU_ITEM = '#tracker-ui-item';
const TE_CLOSE = '#trackerInterfaceClose';
function teWindowFollowChat() {
    const win = document.querySelector(TE_WINDOW);
    if (!win || win.style.display === 'none') return;      // window not open
    const chat = ctx().chat || [];
    if (bnLastTracked() >= 0) return;                       // TE refreshes it itself
    if (chat.some(m => m && !m.is_system)) document.querySelector(TE_MENU_ITEM)?.click();
    else document.querySelector(TE_CLOSE)?.click();         // no messages: nothing to show
}
function watchTeWindow() {
    const { eventSource, event_types: E } = ctx();
    // after TE's own (async) chat-change handler has had its turn
    if (E?.CHAT_CHANGED) eventSource.on(E.CHAT_CHANGED, () => setTimeout(teWindowFollowChat, 250));
}

// ------------------------------------------------------------- apply ---
const isOn = s => !!s.style && s.style !== 'off';

function apply() {
    const s = settings();
    const root = document.documentElement;
    root.classList.remove(...ALL_CLASSES);
    const styleEl = document.getElementById('tks-vars');
    if (!isOn(s)) { styleEl?.remove(); scheduleTrackers(true); scheduleBanner(); return; }

    const on = ['tks-on'];
    for (const [part, list] of Object.entries(PART_KEYS)) on.push(`tks-${part}-${list.includes(s[part]) ? s[part] : list[0]}`);
    if (!s.labels) on.push('tks-nolabels');
    if (s.icons) on.push('tks-icons');
    if (s.present === false) on.push('tks-nopresent');
    if (s.npcs === false) on.push('tks-nonpcs');
    if (s.banner) {
        on.push('tks-bn', `tks-bn-msg-${BN_MSGS.some(([k]) => k === s.bannerMsgs) ? s.bannerMsgs : 'strip'}`);
        if (s.bannerGlow !== false) on.push('tks-bn-glow');
    }
    root.classList.add(...on);

    const v = [`--tks-size: ${num(s.size, 60, 120, 86) / 100}em;`, `--tks-card-min: ${num(s.cardMin, 140, 500, 230)}px;`];
    const accent = okColor(s.accent);
    if (accent) v.push(`--tks-accent: ${accent};`);
    const change = okColor(s.bannerChange);
    if (change) v.push(`--tks-bn-change: ${change};`);
    // 1.22.2: the scene column's own colours (empty: the theme's)
    for (const [k, name] of [['scThought', 'thought'], ['scDot', 'dot'], ['scHurt', 'hurt'], ['scMinor', 'minor']]) { const c = okColor(s[k]); if (c) v.push(`--tks-sc-${name}: ${c};`); }
    if (s.scTiles === 'theme') root.classList.add('tks-sc-tiles-theme');
    if (s.scDots !== 'person') root.classList.add(`tks-sc-dots-${s.scDots === 'off' ? 'off' : 'one'}`);
    const inks = [];
    for (const [part, list] of Object.entries(COLOURS)) {
        for (const [k] of list) {
            const col = okColor(s[part + k]);
            if (!col) continue;
            if (k === 'Ink') inks.push([part, col]);
            else v.push(`--tks-${part}-${k.toLowerCase()}: ${col};`);
        }
    }
    const PART_SEL = {
        top: 'html.tks-on .mes_tracker :is(.trk-pills, .trk-present)',
        fold: 'html.tks-on .mes_tracker summary',
        cards: 'html.tks-on .mes_tracker .mes_tracker_characters',
    };
    const css = [`:root:root { ${v.join(' ')} }`];
    for (const [part, col] of inks) css.push(`${PART_SEL[part]} { color: ${col} !important; }`, `:root:root { --tks-${part}-ink: ${col}; }`);
    for (const [k, [sel, prop]] of Object.entries(SPACING)) {
        if (s[k] === '' || s[k] == null) continue;
        css.push(`${sel} { ${prop}: ${num(s[k], 0, 3, 0)}em !important; }`);
    }
    css.push(dividerCss(s));

    const el = styleEl || Object.assign(document.createElement('style'), { id: 'tks-vars' });
    el.textContent = css.join('\n');
    document.head.appendChild(el);   // re-append so it stays after theme stylesheets
    scheduleTrackers(true);
    bnLastSig = '';
    scheduleBanner();
}

// ------------------------------------------- fold button text, start open ---
let queued = 0;
function paintTrackers(force = false) {
    queued = 0;
    scheduleTrackersThen();
    const s = settings();
    const on = isOn(s);
    const label = on ? String(s.foldWords || '').trim().slice(0, 40) : '';
    const open = on && !!s.foldOpen;
    for (const det of document.querySelectorAll('#chat .mes_tracker details')) {
        const sum = det.querySelector(':scope > summary');
        const target = sum?.querySelector(':scope > span') || sum;
        if (target) {
            if (!target.hasAttribute('data-tks-text')) target.setAttribute('data-tks-text', target.textContent);
            const want = label || target.getAttribute('data-tks-text');
            if (target.textContent !== want) target.textContent = want;
        }
        // only touch the open state of trackers not seen yet, unless the setting just changed
        if (force || !det.hasAttribute('data-tks-seen')) {
            det.setAttribute('data-tks-seen', '');
            if (open || force) det.open = open;
        }
    }
}
function scheduleTrackersThen() {
    try { paintThoughts(); } catch (e) { console.warn('[Tracker Styles] thoughts:', e); }
    try { paintMilestones(); } catch (e) { console.warn('[Tracker Styles] milestones:', e); }
}
function scheduleTrackers(force = false) {
    if (force) { cancelAnimationFrame(queued); queued = 0; requestAnimationFrame(() => paintTrackers(true)); return; }
    if (queued) return;
    queued = requestAnimationFrame(() => paintTrackers(false));
}
// Trackers are drawn at any time and redrawn when they update: Tracker Enhanced says so
// with its own events, and an observer catches anything else (older chats, other paths).
function watchTrackers() {
    const { eventSource } = ctx();
    // 1.15: Tracker Enhanced's milestones lorebook changed (new milestone, or edited by hand)
    document.addEventListener('tracker-milestones', () => { scheduleTrackers(); scheduleBanner(); });
    // 1.18: Chronicle's relationships, promises and threads in the dock
    document.addEventListener('chronicle-changed', () => { bnLastSig = ''; scheduleBanner(); });
    document.addEventListener('click', e => {
        const b = e.target.closest?.('.tks-th-btn');
        if (!b) return;
        e.preventDefault(); e.stopPropagation();
        thToggle(b);
    }, true);
    for (const ev of ['TRACKER_ENHANCED_PREVIEW_ADDED', 'TRACKER_ENHANCED_PREVIEW_UPDATED']) eventSource.on(ev, () => scheduleTrackers());
    const chat = document.getElementById('chat');
    if (!chat) return;
    new MutationObserver(list => {
        for (const m of list) {
            for (const n of m.addedNodes) {
                if (n.nodeType === 1 && (n.classList?.contains('mes_tracker') || n.querySelector?.('.mes_tracker'))) { scheduleTrackers(); scheduleBanner(); return; }
                // messages drawn again (a chat loaded, more messages shown) need the newest one's mark and strip
                if (n.nodeType === 1 && n.classList?.contains('mes')) { scheduleBanner(); return; }
            }
        }
    }).observe(chat, { childList: true, subtree: true });
    scheduleTrackers();
}

// -------------------------------------------------------------- panel ---
const opt = (list, v) => list.map(([k, l]) => `<option value="${esc(k)}"${String(v) === k ? ' selected' : ''}>${esc(l)}</option>`).join('');
// Laid out like Yggdrasil's panel: underlined tabs, sections with a title bar
// that folds away, and settings that read title, a short description, then
// the control (on/off switches sit on the right).
const text = (title, hint) => `<div class="tks-item-text"><b>${esc(title)}</b>${hint ? `<small>${esc(hint)}</small>` : ''}</div>`;
const row = (label, hint, control) => `<div class="tks-item">${text(label, hint)}<div class="tks-item-control">${control}</div></div>`;
const sel = (k, label, hint, list) => row(label, hint, `<select class="text_pole" data-k="${k}">${opt(list, '')}</select>`);
const tog = (k, label, hint = '') => `<label class="tks-item tks-toggle">${text(label, hint)}<input type="checkbox" data-k="${k}"></label>`;
const rng = (k, label, hint, lo, hi, step) => row(label, hint, `<div class="tks-range"><input type="range" data-k="${k}" min="${lo}" max="${hi}" step="${step}"><output data-v="${k}"></output></div>`);
// a slider that can also be left to the style ("own"), with a button to go back to that
const space = (k, label, hint) => row(label, hint, `<div class="tks-range"><input type="range" data-k="${k}" min="0" max="3" step="0.1"><output data-v="${k}"></output><button type="button" class="menu_button tks-clear" data-clear="${k}" title="Back to the style's own spacing"><i class="fa-solid fa-rotate-left"></i></button></div>`);
const col = (k, label, hint) => row(label, hint, `<div class="tks-colour"><input type="color" data-swatch="${k}"><input type="text" class="text_pole tks-hex" data-k="${k}" maxlength="40" placeholder="the style's own" spellcheck="false"><button type="button" class="menu_button tks-clear" data-clear="${k}" title="Use the style's own colour"><i class="fa-solid fa-xmark"></i></button></div>`);
const when = (cond, html) => `<div data-when="${cond}">${html}</div>`;
const section = (id, title, icon, html, collapsed = false) => `
      <section class="tks-sec${collapsed ? ' is-collapsed' : ''}" data-sec="${id}">
        <header class="tks-sec-head" role="button" tabindex="0"><i class="fa-solid ${icon}"></i><span>${esc(title)}</span><i class="fa-solid fa-chevron-up tks-sec-chevron"></i></header>
        <div class="tks-sec-body">${html}</div>
      </section>`;
const colours = part => COLOURS[part].map(([k, desc]) => col(part + k, k === 'Ink' ? 'Text colour' : `${k} colour`, desc)).join('');
const TABS = [['general', 'General'], ['layout', 'Layout'], ['top', 'Top line'], ['fold', 'Fold button'], ['cards', 'Cards'], ['divider', 'Divider']];

function panelHtml() {
    const imports = asgardProfiles();
    const L = 'line,double,fade,ornament,fadeornament,dashed,dotted,wave,taper,stub';
    return `
<div id="tks-settings" class="tks-settings">
  <div class="inline-drawer">
    <div class="inline-drawer-toggle inline-drawer-header">
      <b>Tracker Styles</b>
      <div id="tks-popout" class="tks-head-btn fa-solid fa-up-right-from-square" title="Open these settings in a floating window"></div>
      <div class="inline-drawer-icon fa-solid fa-circle-chevron-down down"></div>
    </div>
    <div class="inline-drawer-content">
    <p id="tks-float-note" class="tks-note" hidden>These settings are open in a floating window. <a href="#" id="tks-float-back">Put them back here</a></p>
    <div id="tks-body" class="tks-settings tks-ui">
      <p class="tks-note">Restyles Tracker Enhanced's tracker when its message template uses the <code>trk-</code> classes. Empty colours follow your theme, or Yggdrasil's look when it's on.</p>
      <div id="tks-warn" class="tks-warn" hidden></div>
      <div class="tks-preset">
        <h4>Style</h4>
        <select class="text_pole" data-k="style">${opt(STYLES, '')}</select>
        <small>Sets the top line, fold button and cards together. Change any of them in their tabs to mix styles.</small>
        <i class="fa-solid fa-layer-group tks-preset-mark" aria-hidden="true"></i>
      </div>
      <div data-when="style!=off" class="tks-tabbed">
        <nav class="tks-tabs" role="tablist">${TABS.map(([id, l], i) => `<button type="button" class="tks-tab${i ? '' : ' is-active'}" role="tab" data-tab="${id}">${l}</button>`).join('')}</nav>

        <div class="tks-tab-panel" data-tab-panel="general">
          ${section('text', 'Text and accent', 'fa-font', `
            ${rng('size', 'Text size', 'Relative to the message text', 60, 120, 2)}
            ${col('accent', 'Accent colour', 'Shared by all three parts unless a part has its own')}`)}
          ${section('backup', 'Reset and import', 'fa-box-archive', `
            <div class="tks-buttons">
              ${imports.length ? `<select id="tks-import-from" class="text_pole" title="A Yggdrasil (Asgard Rail) profile">${imports.map(p => `<option value="${esc(p.id)}">${esc(p.name)}</option>`).join('')}</select>
              <button type="button" id="tks-import" class="menu_button" title="Copy that profile's tracker settings, colours included"><i class="fa-solid fa-file-import"></i> Import from Yggdrasil</button>` : ''}
              <button type="button" id="tks-reset" class="menu_button"><i class="fa-solid fa-rotate-left"></i> Reset everything</button>
            </div>`)}
        </div>

        <div class="tks-tab-panel" data-tab-panel="layout" hidden>
          ${section('banner', 'Scene banner', 'fa-window-maximize', `
            ${tog('banner', 'Show the scene banner', 'A strip above the chat with the latest tracker. Click it for the details.')}
            ${when('banner=true', `
              ${sel('bannerMode', 'Show as', 'The buttons on the banner, window and dock switch between these too. At 1000px wide or less it is always the banner.', BN_MODES)}
              ${when('bannerMode=dock', `${sel('dockLook', 'Dock design', 'Portrait column, Scene column, Story column, Cast and Tiles fold to a rail of date, time, place, weather and who is present', DOCK_LOOKS)}${sel('dockSide', 'Dock side', '', BN_SIDES)}${when('dockLook=column', `${rng('colWidth', 'Column width', 'A share of the window; you can also drag the column\'s inner edge', 25, 55, 1)}${sel('colCast', 'Cast layout', 'Also in the column\'s Set cast panel', COL_CASTS)}${sel('colSize', 'Portrait size', 'How big the cast pictures are, in every layout', COL_SIZES)}${sel('colDetails', 'A person\'s details', 'Open below the cast, or as a pop-up over the column', COL_DETAILS)}`)}${when('dockLook=portrait,scene', `${rng('ptWidth', 'Column width', 'In pixels; you can also drag the column\'s inner edge', 360, 640, 10)}${sel('ptTime', 'Time', 'How the hour is drawn at the top', PT_TIMES)}`)}${when('dockLook=scene', `${sel('scWxIcons', 'Weather icons', 'Meteocons by Bas Milius (animated; still when Weather → Motion says so), or the simple drawing', SC_WX_ICONS)}${sel('scTiles', 'Tile colours', 'Their own: the time tile follows the hour and the weather tile the weather. Your theme: every tile in your accent', SC_TILES)}${col('scThought', 'Thoughts colour', 'The thoughts under the names. Empty follows your theme: SillyTavern\'s quote colour')}${sel('scDots', 'Dots by the names', '', SC_DOTS)}${when('scDots=one', col('scDot', 'Dot colour', 'Empty follows your theme\'s accent'))}${col('scHurt', 'Hurt colour', 'The heart. Empty: the same as the other docks')}${col('scMinor', 'Tired colour', 'The droplet. Empty: the same as the other docks')}`)}${when('dockLook=portrait', `${sel('ptAfterPick', 'A face you click', 'The big portrait follows whoever spoke last; a face you click', PT_AFTER)}`)}${when('dockLook!=column,portrait,scene', `${tog('dockOver', 'Open over the chat', 'The open dock lies over the messages instead of narrowing the chat; the chat keeps only the folded dock\'s room')}${rng('dockWidth', 'Dock width', 'How wide the open dock is', 260, 640, 10)}`)}${rng('timelineCount', 'Timeline entries shown', 'With Chronicle: how many of the latest milestones the dock and banner show; the button opens the full timeline in Chronicle\'s window', 3, 20, 1)}`)}
              ${row('Shared portraits folder', 'Pictures here can be portraits in every chat. A folder in SillyTavern\'s images (data/default-user/user/images); the portrait picker in the dock can add to it.', `<input type="text" class="text_pole" data-k="portraitFolder" maxlength="80" placeholder="Tracker Portraits" spellcheck="false">`)}
              ${sel('bannerLook', 'Banner design', 'Your tracker style follows the Style, Top line and Cards settings. Phones always get the compact line.', BN_LOOKS)}
              ${sel('bannerMsgs', 'Under the messages', 'What stays in the chat itself', BN_MSGS)}
              ${sel('bannerNpcs', 'NPCs in the details', '', BN_NPCS)}
              ${tog('bannerMarks', 'Mark what changed', 'A dot on each field that changed in the latest message, and a count in the banner')}
              ${tog('bannerGlow', 'Glow', 'A soft glow along the banner and the details\' edges')}
              ${col('bannerChange', 'Change colour', 'The dots, count and strips. Empty follows your theme: Yggdrasil\'s warm colour, or amber blended with your text colour')}`)}`)}
          ${section('weather', 'Weather behind the chat', 'fa-cloud-rain', `
            ${sel('weatherFx', 'Weather effects', 'Rain, snow, mist, stars and dawn or dusk light, from the newest tracker\'s Weather and Time', WX_LEVELS)}
            ${when('weatherFx!=off', `
              ${sel('weatherIndoor', 'Indoors', 'Guessed from the Location (room, suite, bay, hall…)', WX_INDOOR)}
              ${sel('weatherMotion', 'Motion', '', WX_MOTION)}
              ${tog('weatherTint', 'Tint with the accent colour', 'Off: plain white and grey')}`)}`)}
        </div>

        <div class="tks-tab-panel" data-tab-panel="top" hidden>
          ${section('top-style', 'Time, place, weather, who is present', 'fa-clock', `
            ${sel('top', 'Style', '', PARTS.top)}
            ${tog('labels', 'Show labels', 'Elapsed, Time, Location…')}
            ${tog('icons', 'Show icons', 'Hourglass, clock, pin, cloud, people')}
            ${tog('present', 'Show who is present')}`)}
          ${section('top-space', 'Spacing', 'fa-arrows-up-down', `
            ${space('topAbove', 'Space above', 'Between the message header and the top line, in lines')}
            ${space('topBelow', 'Space below', 'Between the top line and the fold button, in lines')}`)}
          ${section('top-colours', 'Colours', 'fa-palette', colours('top'), true)}
        </div>

        <div class="tks-tab-panel" data-tab-panel="fold" hidden>
          ${section('fold-style', 'The button that opens the details', 'fa-caret-down', `
            ${sel('fold', 'Style', '', PARTS.fold)}
            ${row('Button text', 'Your own words instead of the template\'s', '<input type="text" class="text_pole" data-k="foldWords" maxlength="40" placeholder="the template\'s own">')}
            ${tog('foldOpen', 'Start open', 'New trackers show their details without a click')}`)}
          ${section('fold-space', 'Spacing', 'fa-arrows-up-down', `
            ${space('foldAbove', 'Space above', 'Above the button, in lines')}
            ${space('foldBelow', 'Space below', 'Between the button and the cards, in lines')}`)}
          ${section('fold-colours', 'Colours', 'fa-palette', colours('fold'), true)}
        </div>

        <div class="tks-tab-panel" data-tab-panel="cards" hidden>
          ${section('cards-style', 'The character cards inside', 'fa-id-card', `
            ${sel('cards', 'Style', '', PARTS.cards)}
            ${rng('cardMin', 'Card width', 'The narrowest a card gets before they stack', 140, 500, 10)}
            ${tog('npcs', 'Show NPCs')}
            ${sel('thoughts', 'Thoughts', 'Main characters\' private thoughts, in every style and in the banner, window and docks. They\'re never sent to the story.', BN_THOUGHTS)}`)}
          ${section('cards-space', 'Spacing', 'fa-arrows-up-down', `
            ${space('cardsAbove', 'Space above', 'Above the cards, in lines')}
            ${space('cardsBelow', 'Space below', 'Below the cards, before the message, in lines')}`)}
          ${section('cards-colours', 'Colours', 'fa-palette', colours('cards'), true)}
        </div>

        <div class="tks-tab-panel" data-tab-panel="divider" hidden>
          ${section('hr-style', 'The line after the tracker', 'fa-minus', `
            <p class="tks-note">Give the line in your template <code>class="trk-hr"</code>, or leave a plain <code>&lt;hr&gt;</code> right after the tracker.</p>
            ${sel('hr', 'Divider', '', DIVIDERS)}
            ${when('hr=ornament,glyphs,fadeornament', row('Ornament', 'A character or two, or a Font Awesome icon name', `<input type="text" class="text_pole" data-k="hrGlyph" maxlength="40" spellcheck="false">`) + `<div class="tks-glyphs">${GLYPHS.map(g => `<button type="button" class="menu_button tks-glyph" data-glyph="${esc(g)}">${/^[a-z]+$/.test(g) ? `<i class="${faClasses(g)}"></i>` : esc(g)}</button>`).join('')}</div>`)}
            ${when('hr=ornament,glyphs,fadeornament', rng('hrSize', 'Ornament size', 'Relative to the tracker text', .6, 3, .1))}
            ${when(`hr=${L},glyphs`, col('hrColor', 'Colour', 'Empty for the tracker\'s accent'))}
            ${when(`hr=${L}`, rng('hrThick', 'Line thickness', 'In pixels', 1, 6, 1))}
            ${when(`hr=${L},glyphs`, rng('hrWidth', 'Width', 'Of the message', 10, 100, 5))}`)}
          ${when('hr!=hide', section('hr-space', 'Spacing', 'fa-arrows-up-down', `
            ${rng('hrAbove', 'Space above', 'In lines', 0, 4, .1)}
            ${rng('hrBelow', 'Space below', 'In lines', 0, 4, .1)}`))}
        </div>
      </div>
      <p class="tks-version">Tracker Styles <b>${VERSION}</b></p>
    </div>
    </div>
  </div>
</div>`;
}

function label(k, v) {
    if (v === '' && k in SPACING) return 'own';
    const n = Number(v);
    return Number.isFinite(n) ? String(+n.toFixed(2)) + (UNITS[k] ?? '') : '';
}

function syncPanel() {
    const s = settings();
    const box = $('#tks-body');
    box.find('[data-k]').each(function () {
        const v = s[this.dataset.k];
        if (this.type === 'checkbox') this.checked = !!v;
        else if (this.type === 'range' && (v === '' || v == null)) this.value = 0;
        else this.value = v ?? '';
    });
    box.find('[data-v]').each(function () { this.textContent = label(this.dataset.v, s[this.dataset.v]); });
    box.find('[data-swatch]').each(function () { const v = s[this.dataset.swatch]; this.value = /^#[0-9a-f]{6}$/i.test(v || '') ? v : '#888888'; });
    refreshConditions();
    warnOldCss();
}
// show the settings that apply: data-when="hr=line,double" or "style!=off"
function refreshConditions() {
    const s = settings();
    $('#tks-body [data-when]').each(function () {
        const m = this.dataset.when.match(/^(\w+)(!?=)(.*)$/);
        if (!m) return;
        const has = m[3].split(',').includes(String(s[m[1]]));
        this.hidden = m[2] === '=' ? !has : has;
    });
}
// Old tracker CSS pasted elsewhere fights these styles: say where it is.
function warnOldCss() {
    const box = document.getElementById('tks-warn');
    if (!box) return;
    const c = ctx();
    const re = /tracker_default_mes_template|trk-pill|mes_tracker/;
    const where = [];
    if (re.test(c.powerUserSettings?.custom_css || '')) where.push('SillyTavern\'s Custom CSS (User Settings)');
    if (re.test(c.extensionSettings?.SillyTavernMoonlitEchoesTheme?.rawCustomCss || '')) where.push('Moonlit Echoes\' Custom CSS');
    box.hidden = !isOn(settings()) || !where.length;
    box.textContent = where.length ? `Older tracker CSS is still saved in ${where.join(' and ')}. Remove it there if it mixes with these styles.` : '';
}

function bindPanel() {
    const box = $('#tks-body');
    let typing;
    // tabs (the last one used is remembered on this device)
    box.on('click', '.tks-tab', function () {
        const id = this.dataset.tab;
        box.find('.tks-tab').each(function () { const on = this.dataset.tab === id; this.classList.toggle('is-active', on); this.setAttribute('aria-selected', String(on)); });
        box.find('.tks-tab-panel').each(function () { this.hidden = this.dataset.tabPanel !== id; });
        try { localStorage.setItem('tks-tab', id); } catch { /* not available */ }
    });
    try { const last = localStorage.getItem('tks-tab'); if (last) box.find(`.tks-tab[data-tab="${last}"]`).trigger('click'); } catch { /* not available */ }
    // sections fold away from their title bar
    box.on('click keydown', '.tks-sec-head', function (e) {
        if (e.type === 'keydown' && e.key !== 'Enter' && e.key !== ' ') return;
        e.preventDefault();
        this.parentElement.classList.toggle('is-collapsed');
    });
    box.on('input change', '[data-k]', function (e) {
        if (e.type === 'input' && (this.type === 'checkbox' || this.tagName === 'SELECT')) return;
        const s = settings();
        const k = this.dataset.k;
        let v = this.type === 'checkbox' ? this.checked : this.value;
        if (this.type === 'range') v = Number(v);
        if (this.classList.contains('tks-hex')) {
            v = String(v).trim();
            if (v && !okColor(v)) {
                if (e.type === 'change') { toastr.warning('Use a colour like #c9a227 or rgba(…), or leave it empty.'); this.value = s[k] || ''; }
                return;
            }
            if (/^#[0-9a-f]{6}$/i.test(v)) box.find(`[data-swatch="${k}"]`).val(v);
        }
        s[k] = v;
        box.find(`[data-v="${k}"]`).text(label(k, v));
        if (k === 'style' && PRESETS[v]) { Object.assign(s, PRESETS[v]); syncPanel(); }
        if (['top', 'fold', 'cards'].includes(k)) {
            // the style shows the preset these parts match, or Mixed
            const match = Object.entries(PRESETS).find(([, p]) => p.top === s.top && p.fold === s.fold && p.cards === s.cards);
            s.style = match ? match[0] : 'mix';
            box.find('[data-k="style"]').val(s.style);
        }
        refreshConditions();
        if (k === 'style') warnOldCss();
        if (this.type === 'text' && e.type === 'input') { clearTimeout(typing); typing = setTimeout(() => { save(); apply(); }, 350); return; }
        if (e.type === 'change' && this.type === 'range') { save(); return; }   // applied while dragging
        save(); apply();
    });
    box.on('input', '[data-swatch]', function () {
        const k = this.dataset.swatch;
        settings()[k] = this.value;
        box.find(`[data-k="${k}"]`).val(this.value);
        save(); apply();
    });
    box.on('click', '[data-clear]', function () { settings()[this.dataset.clear] = ''; save(); apply(); syncPanel(); });
    box.on('click', '.tks-glyph', function () { settings().hrGlyph = this.dataset.glyph; save(); apply(); syncPanel(); });
    box.on('click', '#tks-import', function () {
        const id = String($('#tks-import-from').val() || '');
        const got = importFromAsgard(true, id);
        if (!Object.keys(got).length) { toastr.info('That profile has no tracker settings.'); return; }
        Object.assign(settings(), got);
        save(); apply(); syncPanel();
        toastr.success(`Copied the tracker settings from "${$('#tks-import-from option:selected').text()}".`, 'Tracker Styles');
    });
    box.on('click', '#tks-reset', async function () {
        const { Popup, POPUP_RESULT } = ctx();
        if (Popup?.show?.confirm) {
            const r = await Popup.show.confirm('Reset Tracker Styles?', 'Every style, colour and divider setting goes back to its default.');
            if (r !== POPUP_RESULT.AFFIRMATIVE && r !== true) return;
        }
        const es = ctx().extensionSettings;
        es[MODULE] = { ...DEFAULTS };
        save(); apply(); syncPanel();
    });
}

// ------------------------------------------------------------- start ---
let started = false;
function init() {
    if (started) return;
    const host = document.getElementById('extensions_settings2') || document.getElementById('extensions_settings');
    if (!host) return;
    started = true;
    settings();
    $(host).append(panelHtml());
    bindPanel();
    // the header's pop-out button shouldn't also open or close the drawer
    $('#tks-popout').on('click', e => { e.stopPropagation(); e.preventDefault(); document.getElementById('tks-float') ? closeFloat() : openFloat(); });
    $('#tks-float-back').on('click', e => { e.preventDefault(); closeFloat(); });
    addWandEntry();
    syncPanel();
    apply();
    watchTrackers();
    watchBanner();
    watchTeWindow();
}

jQuery(() => {
    const { eventSource, event_types } = ctx();
    init();
    eventSource.on(event_types.APP_READY, init);
    // keep the style element after themes that add their stylesheets late
    eventSource.on(event_types.SETTINGS_UPDATED, () => started && document.getElementById('tks-vars') && document.head.appendChild(document.getElementById('tks-vars')));
});
