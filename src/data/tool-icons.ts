// Logo art for the footer's draggable tool stickers.
//
// Every tool shows its real mark. HTML5 and Unity paths come from
// Simple Icons (CC0); Figma is its official five-shape mark. The others are
// the brands' own icon files in public/assets/tools (Illustrator via
// Wikimedia Commons, the rest from each company's site), lightly cleaned:
// white backgrounds removed and the HeyGen wordmark cropped off. Claude's
// mark is from Simple Icons; Higgsfield's app icon and Lovable's mark are from their sites; ChatGPT
// uses the OpenAI mark (Simple Icons) and Codex its app icon (LobeHub Icons).
// C# has no official logo file, so it keeps the familiar purple hexagon.

export interface ToolIcon {
  /** Short name printed under the logo on the tile. */
  short: string;
  /** Inline SVG markup for the logo... */
  svg?: string;
  /** ...or the path of a logo file in /public. */
  src?: string;
}

const monogram = (letters: string) =>
  `<svg viewBox="0 0 48 48"><text x="24" y="33" text-anchor="middle" font-family="Inter Tight, Inter, sans-serif" font-weight="800" font-size="${
    letters.length > 1 ? 25 : 30
  }" letter-spacing="-1" fill="#a58cff" stroke="#3f25b0" stroke-width="1.6" paint-order="stroke">${letters}</text></svg>`;

const ICONS: Record<string, ToolIcon> = {
  'Articulate Storyline': { short: 'Storyline', src: '/assets/tools/storyline.svg' },
  Genially: { short: 'Genially', src: '/assets/tools/genially.webp' },
  Camtasia: { short: 'Camtasia', src: '/assets/tools/camtasia.svg' },
  HeyGen: { short: 'HeyGen', src: '/assets/tools/heygen.svg' },
  'Adobe Illustrator': { short: 'Illustrator', src: '/assets/tools/illustrator.svg' },
  Antigravity: { short: 'Antigravity', src: '/assets/tools/antigravity.svg' },
  Claude: { short: 'Claude', src: '/assets/tools/claude.svg' },
  Higgsfield: { short: 'Higgsfield', src: '/assets/tools/higgsfield.webp' },
  Lovable: { short: 'Lovable', src: '/assets/tools/lovable.svg' },
  ChatGPT: { short: 'ChatGPT', src: '/assets/tools/chatgpt.svg' },
  Codex: { short: 'Codex', src: '/assets/tools/codex.svg' },
  Figma: {
    short: 'Figma',
    svg: `<svg viewBox="0 0 38 57"><path fill="#1ABCFE" d="M19 28.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0z"/><path fill="#0ACF83" d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 1 1-19 0z"/><path fill="#FF7262" d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19z"/><path fill="#F24E1E" d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5z"/><path fill="#A259FF" d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5z"/></svg>`,
  },
  Canva: { short: 'Canva', src: '/assets/tools/canva.webp' },
  Unity: {
    short: 'Unity',
    svg: `<svg viewBox="0 0 24 24"><path fill="#1c1b22" d="m12.9288 4.2939 3.7997 2.1929c.1366.077.1415.2905 0 .3675l-4.515 2.6076a.4192.4192 0 0 1-.4246 0L7.274 6.8543c-.139-.0745-.1415-.293 0-.3675l3.7972-2.193V0L1.3758 5.5977V16.793l3.7177-2.1456v-4.3858c-.0025-.1565.1813-.2682.318-.1838l4.5148 2.6076a.4252.4252 0 0 1 .2136.3676v5.2127c.0025.1565-.1813.2682-.3179.1838l-3.7996-2.1929-3.7178 2.1457L12 24l9.6954-5.5977-3.7178-2.1457-3.7996 2.1929c-.1341.082-.3229-.0248-.3179-.1838V13.053c0-.1565.087-.2956.2136-.3676l4.5149-2.6076c.134-.082.3228.0224.3179.1838v4.3858l3.7177 2.1456V5.5977L12.9288 0Z"/></svg>`,
  },
  'C#': {
    short: 'C#',
    svg: `<svg viewBox="0 0 48 48"><path fill="#9B4F96" d="M24 3 42 13.5v21L24 45 6 34.5v-21z"/><path fill="#68217A" d="M24 45 42 34.5v-21L24 24z"/><text x="23.5" y="30" text-anchor="middle" font-family="Inter Tight, Inter, sans-serif" font-weight="800" font-size="16" fill="#fff">C#</text></svg>`,
  },
  HTML: {
    short: 'HTML',
    svg: `<svg viewBox="0 0 24 24"><path fill="#E34F26" d="M1.5 0h21l-1.91 21.563L11.977 24l-8.564-2.438L1.5 0zm7.031 9.75l-.232-2.718 10.059.003.23-2.622L5.412 4.41l.698 8.01h9.126l-.326 3.426-2.91.804-2.955-.81-.188-2.11H6.248l.33 4.171L12 19.351l5.379-1.443.744-8.157H8.531z"/></svg>`,
  },
  JavaScript: {
    short: 'JavaScript',
    // The JS shield, drawn to match the HTML5 shield next to it.
    svg: `<svg viewBox="0 0 1000 1000"><path fill="#D4B830" d="M62 0h878l-82 898-360 102-358-102z"/><path fill="#FCD83A" d="M500 78h360l-67 772-293 78z"/><path fill="#EBEBEB" d="M380 192h87v589l-259-68V607l170 45z"/><path fill="#fff" d="M536 192h281l-7 105-187 1v154l174-19-23 287-237 61-1-104 170-45 2-84-170 28z"/></svg>`,
  },
};

export const toolIcon = (name: string): ToolIcon =>
  ICONS[name] ?? { short: name, svg: monogram(name.slice(0, 2)) };

/** Small playful shapes that fall with the tool tiles. */
export const DECOR: { name: string; svg: string }[] = [
  {
    name: 'bolt',
    svg: `<svg viewBox="0 0 40 48"><path d="M24 2 6 28h12l-4 18 20-28H22z" fill="#8f73ff" stroke="#1c1b22" stroke-width="2.4" stroke-linejoin="round"/></svg>`,
  },
  {
    name: 'smile',
    svg: `<svg viewBox="0 0 44 44"><circle cx="22" cy="22" r="19" fill="#ece5ff" stroke="#1c1b22" stroke-width="2.4"/><circle cx="16" cy="18" r="2.4" fill="#1c1b22"/><circle cx="28" cy="18" r="2.4" fill="#1c1b22"/><path d="M14 26c4 5 12 5 16 0" fill="none" stroke="#1c1b22" stroke-width="2.4" stroke-linecap="round"/></svg>`,
  },
  {
    name: 'flower',
    svg: `<svg viewBox="0 0 48 48"><path d="M24 3l4.6 6.2 7.5-2 .6 7.7 7.2 2.8-3.6 6.8 3.6 6.8-7.2 2.8-.6 7.7-7.5-2L24 45l-4.6-6.2-7.5 2-.6-7.7-7.2-2.8 3.6-6.8-3.6-6.8 7.2-2.8.6-7.7 7.5 2z" fill="#ece5ff" stroke="#1c1b22" stroke-width="2.2" stroke-linejoin="round"/><circle cx="24" cy="24" r="6" fill="#8f73ff"/></svg>`,
  },
  {
    name: 'star',
    svg: `<svg viewBox="0 0 44 44"><path d="M22 3l5.6 11.4 12.6 1.8-9.1 8.9 2.1 12.5L22 31.7l-11.2 5.9 2.1-12.5-9.1-8.9 12.6-1.8z" fill="#c8f53c" stroke="#1c1b22" stroke-width="2.4" stroke-linejoin="round"/></svg>`,
  },
];
