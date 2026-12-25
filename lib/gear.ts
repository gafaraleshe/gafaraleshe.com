/*
 * The /gear page's products. GEAR_LIST below is the base, written the same way
 * as a YouTube description: a heading in capitals, then "Name (note): link"
 * lines. Paste a new block in to change it.
 *
 * On top of that, the page reads the descriptions of the channel's recent
 * uploads: an Amazon product under a capitals heading there is added, and a
 * product already listed takes the newest link. Nothing is ever dropped
 * automatically (descriptions get trimmed to fit YouTube's limit), so to retire
 * a product remove it here and from the recent descriptions.
 */

import { fetchFeed } from "@/lib/youtube";

export type GearItem = { name: string; note?: string; href: string };
export type GearSection = { title: string; items: GearItem[] };

const GEAR_LIST = `
CAMERA + LENSES
Sony A7 V (main camera): https://www.amazon.co.uk/s?k=Sony+A7+V&tag=gafaraleshe00-21
Sony A6700 (second angle): https://www.amazon.co.uk/dp/B0CB8T476W?tag=gafaraleshe00-21
Thypoch Voyager 24-50mm f/2.8 (full frame): https://www.amazon.co.uk/s?k=Thypoch+Voyager+24-50mm+Sony+E&tag=gafaraleshe00-21
Sirui Swift 20mm f/2.4 (full frame): https://www.amazon.co.uk/s?k=Sirui+Swift+20mm+Sony+E&tag=gafaraleshe00-21
Tamron 17-70mm f/2.8: https://www.amazon.co.uk/dp/B08PFNNKCC?tag=gafaraleshe00-21
Viltrox 9mm (Sony E): https://www.amazon.co.uk/s?k=Viltrox+9mm+Sony+E&tag=gafaraleshe00-21
K&F 67mm variable ND: https://www.amazon.co.uk/dp/B00LL1TB84?tag=gafaraleshe00-21

CAGE + RIG
SmallRig Rhinoceros cage (A7 V): https://www.amazon.co.uk/s?k=SmallRig+6029+Rhinoceros+cage&tag=gafaraleshe00-21
SmallRig A6700 cage kit: https://www.amazon.co.uk/dp/B0CF54GL7B?tag=gafaraleshe00-21
SmallRig HawkLock quick release: https://www.amazon.co.uk/dp/B0D5H84SMC?tag=gafaraleshe00-21
SmallRig 10 inch magic arm: https://www.amazon.co.uk/dp/B08B63WXWN?tag=gafaraleshe00-21
DJI RS 4 Mini gimbal: https://www.amazon.co.uk/dp/B0DJ2WQ498?tag=gafaraleshe00-21
Ulanzi MT-08 mini tripod: https://www.amazon.co.uk/dp/B08162D5YZ?tag=gafaraleshe00-21

CARDS, POWER + STORAGE
Lexar 128GB V60 SD (2 pack): https://www.amazon.co.uk/dp/B07RCN2BFM?tag=gafaraleshe00-21
Chipfancier 512GB CFexpress Type A (main camera): https://www.amazon.co.uk/dp/B0F8QDBD74?tag=gafaraleshe00-21
K&F NP-FZ100 batteries + charger: https://www.amazon.co.uk/dp/B0C5MLWDBZ?tag=gafaraleshe00-21
Lexar SL500M 1TB portable SSD: https://www.amazon.co.uk/dp/B0D59MFRSX?tag=gafaraleshe00-21
LaCie Rugged 5TB: https://www.amazon.co.uk/dp/B079H7JVL3?tag=gafaraleshe00-21
K&F camera sling bag: https://www.amazon.co.uk/dp/B0DG8JQYWQ?tag=gafaraleshe00-21

LIGHTS
Neewer FS230B 230W light: https://www.amazon.co.uk/dp/B0CW924PM1?tag=gafaraleshe00-21
SmallRig 90cm softbox: https://www.amazon.co.uk/dp/B0D3QHF71T?tag=gafaraleshe00-21
Neewer 660 PRO II RGB panels: https://www.amazon.co.uk/dp/B0BKS8B1ZM?tag=gafaraleshe00-21
Godox V1S flash (Sony): https://www.amazon.co.uk/dp/B0DQPDSKTF?tag=gafaraleshe00-21
SmallRig light stand: https://www.amazon.co.uk/dp/B09ZYMML34?tag=gafaraleshe00-21

AUDIO
DJI Mic 2: https://www.amazon.co.uk/s?k=DJI+Mic+2&tag=gafaraleshe00-21
RØDE PodMic: https://www.amazon.co.uk/dp/B07MSCRCVK?tag=gafaraleshe00-21
Focusrite Scarlett Solo: https://www.amazon.co.uk/dp/B0C5JSHP7M?tag=gafaraleshe00-21
FIFINE mic arm: https://www.amazon.co.uk/dp/B0C45H4WG9?tag=gafaraleshe00-21
PreSonus Eris 3.5BT speakers: https://www.amazon.co.uk/dp/B0CC37D4H6?tag=gafaraleshe00-21

DESK SETUP
ASUS ROG 27 inch OLED: https://www.amazon.co.uk/dp/B08HLRSNS3?tag=gafaraleshe00-21
Elgato Stream Deck MK.2: https://www.amazon.co.uk/dp/B09738CV2G?tag=gafaraleshe00-21
Logitech MX Master 3S: https://www.amazon.co.uk/dp/B07W5JKHFZ?tag=gafaraleshe00-21
Aula F75 MAX keyboard: https://www.amazon.co.uk/dp/B0DPWX3WTL?tag=gafaraleshe00-21
Corsair TC100 chair: https://www.amazon.co.uk/dp/B0BN4HZT35?tag=gafaraleshe00-21
Grandder L-shaped standing desk: https://www.amazon.co.uk/dp/B0DTQ6Q2WH?tag=gafaraleshe00-21

EDITING PC
Ryzen 9 9900X: https://www.amazon.co.uk/dp/B0D6NN87T8?tag=gafaraleshe00-21
ASUS ROG Crosshair X870E Hero: https://www.amazon.co.uk/dp/B0DDZSP2BG?tag=gafaraleshe00-21
Corsair Vengeance 32GB DDR5: https://www.amazon.co.uk/dp/B0BZHTVHN5?tag=gafaraleshe00-21
Lexar NM1090 PRO 1TB Gen5 SSD: https://www.amazon.co.uk/dp/B0DZ6DVLDD?tag=gafaraleshe00-21
Corsair TITAN 360 LCD cooler: https://www.amazon.co.uk/dp/B0DF7CZ9D8?tag=gafaraleshe00-21
Corsair RM1000e PSU: https://www.amazon.co.uk/dp/B0DMTKVDYR?tag=gafaraleshe00-21
Corsair 3500X case: https://www.amazon.co.uk/dp/B0CZV112KZ?tag=gafaraleshe00-21
`;

const AMAZON_HOSTS = new Set(["www.amazon.co.uk", "amazon.co.uk", "amzn.to"]);

/** The base list plus whatever recent video descriptions add to it. */
export async function fetchGear(): Promise<GearSection[]> {
  const feed = await fetchFeed();
  // Oldest first, so the newest video has the last word on a link.
  const lists = feed.map(entry => entry.description).reverse();
  return mergeGear([GEAR_LIST, ...lists].map(parseGear));
}

export function parseGear(text: string): GearSection[] {
  const sections: GearSection[] = [];
  let current: GearSection | null = null;

  for (const raw of text.split("\n")) {
    const line = raw.trim();
    if (!line) continue;

    const product = /^(.+?)\s*:\s*(https:\/\/\S+)$/.exec(line);
    if (product) {
      if (!current || !isAmazon(product[2])) continue;
      const [, name, note] = /^(.*?)(?:\s*\(([^()]*)\))?$/.exec(product[1])!;
      if (name) current.items.push({ name, note, href: product[2] });
      continue;
    }

    // A heading, less its leading emoji. Any other prose ends the section.
    const title = line.replace(/^[^\p{L}\p{N}]+/u, "");
    const isHeading =
      title.length <= 40 &&
      /\p{L}/u.test(title) &&
      title === title.toUpperCase();
    current = isHeading ? { title, items: [] } : null;
    if (current) sections.push(current);
  }
  return sections.filter(section => section.items.length > 0);
}

export function mergeGear(lists: GearSection[][]): GearSection[] {
  const merged: GearSection[] = [];
  for (const { title, items } of lists.flat()) {
    for (const item of items) {
      const known = merged
        .flatMap(section => section.items)
        .find(
          other =>
            other.name.toLowerCase() === item.name.toLowerCase() ||
            other.href === item.href
        );
      if (known) {
        Object.assign(known, item);
        continue;
      }
      let section = merged.find(other => other.title === title);
      if (!section) merged.push((section = { title, items: [] }));
      section.items.push({ ...item });
    }
  }
  return merged;
}

function isAmazon(href: string) {
  try {
    return AMAZON_HOSTS.has(new URL(href).hostname);
  } catch {
    return false;
  }
}
