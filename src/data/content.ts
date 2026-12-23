// Facts only from veon/client.json (ids in comments). Prices in USD.
import type images from "./images.json";
type ImgName = keyof typeof images;

export const money = (v: number) => v.toLocaleString("uk-UA").replace(/ | /g, " ");

// B-005, company.products_services
export const layers: { name: string; title: string; rate: number; short: string; adds: string; items: string[]; img: ImgName; alt: string; cap: string }[] = [
  {
    name: "Базовий", title: "коробка будинку", rate: 380,
    short: "коробка: фундамент, каналізація, стіни, перекриття, дах",
    adds: "Зведені всі загальнобудівельні роботи з влаштування коробки — від фундаменту до даху.",
    items: [
      "Фундамент: монолітний стрічковий 400 мм, армована монолітна плита або палі",
      "Каналізація в межах плями забудови",
      "Стіни: газоблок або керамоблок ECOBLOCK товщиною 380 мм",
      "Монолітне перекриття",
      "Дах: металочерепиця або плоский з ПВХ-мембраною",
    ],
    img: "box", alt: "Монолітна коробка двоповерхового будинку з цегляними стінами взимку", cap: "зведено",
  },
  {
    name: "Контурний", title: "+ тепловий контур", rate: 520,
    short: "+ тепловий контур, вікна і вхідні двері",
    adds: "Коробка з тепловим контуром, вікна та вхідні двері встановлені.",
    items: [
      "Усе, що входить у «Базовий»",
      "Тепловий контур будинку",
      "Вікна REHAU SYNEGO",
      "Вхідні двері",
    ],
    img: "window", alt: "Розріз віконного профілю REHAU SYNEGO", cap: "профіль вікна REHAU SYNEGO",
  },
  {
    name: "Повний", title: "+ фасад", rate: 600,
    short: "+ оздоблення фасаду, будинок під внутрішнє оздоблення",
    adds: "Коробка, тепловий контур і зовнішнє оздоблення фасаду — будинок готовий до внутрішнього оздоблення.",
    items: [
      "Усе, що входить у «Контурний»",
      "Зовнішнє оздоблення фасаду",
      "Будинок готовий до внутрішнього оздоблення",
    ],
    img: "facade", alt: "Двоповерховий будинок з білим фасадом і цегляними вставками", cap: "зведено",
  },
];

type Price = { k: 1 | 2 | 3; label: string; v: number };
export type Project = { id: string; name: string; area: number; base?: number; prices: Price[]; max: number; img?: ImgName; alt?: string; note?: string };
const three = (a: number, b: number, c: number): Price[] => [
  { k: 1, label: "Базовий", v: a }, { k: 2, label: "Контурний", v: b }, { k: 3, label: "Повний", v: c },
];
// B-008, B-015, company.products_services (catalog). KONCEPT 110 — no price (B-009).
const raw: Omit<Project, "max">[] = [
  { id: "house-lux", name: "HOUSE LUX", area: 137, base: 59000, prices: three(59000, 68000, 79500), img: "p-lux", alt: "одноповерховий будинок із терасою і вогнищем увечері" },
  { id: "house-strichka", name: "HOUSE STRICHKA", area: 190, base: 68000, prices: three(68000, 78000, 119000), img: "p-strichka", alt: "довгий одноповерховий будинок із гаражем увечері" },
  { id: "koncept-110", name: "KONCEPT 110", area: 216, prices: [], img: "p-k110", alt: "одноповерховий будинок із басейном і підсвіченою терасою" },
  { id: "royal-villa", name: "ROYAL VILLA", area: 167, base: 96000, prices: [{ k: 1, label: "Базовий", v: 96000 }], note: "Ціни комплектацій «Контурний» і «Повний» — за телефоном." },
  { id: "koncept-122", name: "KONCEPT 122", area: 131, base: 57000, prices: [{ k: 1, label: "Базовий, за каталогом", v: 57000 }], img: "p-k122", alt: "одноповерховий будинок з навісом над терасою на заході сонця" },
  { id: "koncept-112", name: "KONCEPT 112", area: 149, base: 98000, prices: [{ k: 1, label: "Базовий, за каталогом", v: 98000 }], img: "p-k112", alt: "одноповерховий будинок із водоймою серед сосен увечері" },
  { id: "house-cube", name: "HOUSE CUBE", area: 98, base: 46000, prices: three(46000, 49000, 62000) },
];
export const projects: Project[] = raw.map((p) => ({ ...p, max: Math.max(1, ...p.prices.map((x) => x.v)) }));

// B-013 (objects); photos: images-notes 41, 51, 55, 58, 59 — not tied to object names.
export const built = {
  photos: [
    { img: "b-51" as ImgName, alt: "Двоповерховий будинок з білим фасадом, цеглою і балконом" },
    { img: "b-41" as ImgName, alt: "Двоповерховий будинок із цегли і бетону взимку" },
    { img: "b-55" as ImgName, alt: "Фасад будинку: біла штукатурка і цегла" },
    { img: "b-58" as ImgName, alt: "Цегляний фасад будинку з балконом у вечірньому світлі" },
    { img: "b-59" as ImgName, alt: "Фрагмент цегляного фасаду з балконом" },
  ],
  objects: [
    { name: "ZYMNA VODA", where: "" },
    { name: "DMUTROVYCHY", where: "с. Дмитровичі, 122 м²" },
    { name: "ROYAL VILLA", where: "Зимна Вода" },
    { name: "ZUBRA XZ12", where: "с. Зубра" },
    { name: "LUX WASH", where: "автомийка, с. Рудно" },
    { name: "Levandyvka", where: "Львів" },
    { name: "Zubra RIVER", where: "" },
  ],
};
