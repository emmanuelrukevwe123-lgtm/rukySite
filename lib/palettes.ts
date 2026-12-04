/**
 * Weekly colour palettes.
 *
 * Every palette repaints the original sage design in one hue, backgrounds
 * included (see "Weekly palettes" in app/globals.css). A new one is picked at random each
 * Monday (UTC); every visitor sees the same one that week, and it never
 * repeats two weeks running. No rebuild or deploy is needed for it to change.
 *
 * Preview any palette with ?palette=<name>, e.g. https://manuelruky.dev/?palette=clay
 */

type Palette = {
  name: string;
  /** Browser toolbar colour on phones: the palette's page background, [light, dark]. */
  themeColor: [string, string];
};

export const palettes: Palette[] = [
  { name: "sage", themeColor: ["#dbf4e2", "#081b0f"] },
  { name: "harbour", themeColor: ["#deefff", "#071825"] }, // blue
  { name: "clay", themeColor: ["#ffe7df", "#24100a"] }, // terracotta
  { name: "heather", themeColor: ["#f6e6fd", "#1c1121"] }, // plum
  { name: "ochre", themeColor: ["#f6ecd3", "#1d1503"] }, // gold
  { name: "lagoon", themeColor: ["#d3f5f4", "#001b1b"] }, // teal
  { name: "dusk", themeColor: ["#ffe5ea", "#230f14"] }, // rose
  { name: "indigo", themeColor: ["#e7ecff", "#121526"] }, // blue-violet
];

/** The week of 30 Nov 2026, when palettes started. Weeks are counted from 1 Jan 1970, starting on Mondays. */
const FIRST_WEEK = 2970;

/** Wraps every hex colour in a CSS value so it follows the week's palette, like the variables in globals.css. */
export const inPalette = (css: string) =>
  css.replace(/#[0-9a-f]{3,8}\b/gi, (hex) => `oklch(from ${hex} l max(calc(c * var(--cs)), var(--wash)) var(--hue))`);

/**
 * Runs in <head> before the page paints, so there is no flash of the wrong colours.
 * It also adds the theme-color tags (the phone toolbar colour). They are not in the
 * layout's metadata, because React re-adds those after loading with the sage colours.
 * The week's pick is a hash of the week number: random-looking, but the same for everyone.
 * Stepping from FIRST_WEEK, each week moves 1 to n-1 places on, so a palette never shows twice in a row.
 */
export const paletteInitScript = `(function(){var P=${JSON.stringify(palettes.map((p) => p.name))},T=${JSON.stringify(
  palettes.map((p) => p.themeColor),
)},n=P.length,p,i;try{p=new URLSearchParams(location.search).get("palette")}catch(e){}i=P.indexOf(p);if(i<0){var h=function(x){x=Math.imul(x^0x5bd1e995,0x9e3779b1);x^=x>>>15;x=Math.imul(x,0x85ebca6b);x^=x>>>13;return x>>>0},w=Math.floor((Date.now()/864e5+3)/7);i=h(${FIRST_WEEK})%n;for(var k=${FIRST_WEEK}+1;k<=w;k++)i=(i+1+h(k)%(n-1))%n}document.documentElement.dataset.palette=P[i];["light","dark"].forEach(function(s,j){var m=document.createElement("meta");m.name="theme-color";m.media="(prefers-color-scheme: "+s+")";m.content=T[i][j];document.head.appendChild(m)})})();`;
