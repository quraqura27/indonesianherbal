export type Lang = "en" | "ru" | "ar";

export const business = {
  name: "Indonesian-Chinese Herbal Supplier",
  city: "Jakarta",
  country: "Indonesia",
  whatsapp: "6285776771577",
  moq: "30 cartons",
  payment: "Cash / payment before shipment",
  cloudflareUrl: "https://indonesianherbal.pages.dev",
};

export const languages: Record<Lang, { label: string; path: string; region: string; dir: "ltr" | "rtl" }> = {
  en: { label: "English", path: "/en/", region: "Global, South Asia, Philippines", dir: "ltr" },
  ru: { label: "Русский", path: "/ru/", region: "CIS and Russian-speaking markets", dir: "ltr" },
  ar: { label: "العربية", path: "/ar/", region: "Middle East and GCC", dir: "rtl" },
};

export const products = [
  {
    slug: "montalin",
    name: "Montalin",
    category: "Joint and traditional herbal demand",
    accent: "#78a83b",
    image: "https://www.turkattar.com.tr/image/cache/catalog/2025/Montalin/Montalin%20capsules,%20MontaliN%20herbal%20capsules,%20MontaliN%20for%20gout,%20MontaliN%20natural%20remedy,%20MontaliN%20pain%20relief,%20herbal%20remedy%20for%20gout,%20natural%20gout%20treatment,%20gout%20pain%20relief%20capsules-600x315w.png",
    imageSource: "Turk Attar online listing placeholder",
    buyerFit: "Herbal shops, marketplace sellers, pain-relief supplement resellers",
  },
  {
    slug: "samyun-wan",
    name: "Samyun Wan",
    category: "Weight-gain and appetite niche",
    accent: "#c43d2d",
    image: "https://re-body.ru/image/cache/catalog/temp/1/ge-catalog-easyphoto-3711-19-jpg-1-1200x630.jpg",
    imageSource: "Re-body online listing placeholder",
    buyerFit: "Fitness, mass-gain, Telegram, Instagram, and reseller channels",
  },
  {
    slug: "tawon-liar",
    name: "Tawon Liar",
    category: "Traditional vitality and joint-care demand",
    accent: "#b56d17",
    image: "",
    imageSource: "Needs owned product photo",
    buyerFit: "Existing Indonesian herbal resellers and specialty jamu shops",
  },
  {
    slug: "ginseng-kianpi-pil",
    name: "Ginseng Kianpi Pil",
    category: "Weight-gain and supplement marketplace demand",
    accent: "#405a49",
    image: "https://proteinshop.az/files/products/-published-publicdata-htmlstore-attachments-sc-products_pictures-img_9427-copy_enl-1000x1000.330x300.jpg",
    imageSource: "Proteinshop.az online listing placeholder",
    buyerFit: "Supplement stores, marketplace resellers, and repeat carton buyers",
  },
];

export const marketPages = [
  { lang: "ru", slug: "kazakhstan", country: "Kazakhstan", channel: "large proven demand, Telegram and marketplace replenishment", priority: "Proven" },
  { lang: "ru", slug: "russia", country: "Russia", channel: "online supplement shops, Russian-language herbal stores, wholesale pages", priority: "High" },
  { lang: "ru", slug: "kyrgyzstan", country: "Kyrgyzstan", channel: "CIS reseller route, WhatsApp and Telegram sellers", priority: "High" },
  { lang: "ru", slug: "uzbekistan", country: "Uzbekistan", channel: "Tashkent pharmacy-style listings and supplement retailers", priority: "High" },
  { lang: "ru", slug: "ukraine", country: "Ukraine", channel: "Prom-style marketplaces and direct online shops", priority: "High" },
  { lang: "ar", slug: "uae", country: "UAE", channel: "Noon, small importers, Dubai and Sharjah reseller networks", priority: "High" },
  { lang: "ar", slug: "saudi-arabia", country: "Saudi Arabia", channel: "Noon sellers, Jeddah and Riyadh supplement resellers", priority: "High" },
  { lang: "ar", slug: "kuwait", country: "Kuwait", channel: "Noon Kuwait, WhatsApp sellers, small supplement shops", priority: "High" },
  { lang: "ar", slug: "qatar", country: "Qatar", channel: "small online reseller market and regional importers", priority: "Secondary" },
  { lang: "ar", slug: "oman", country: "Oman", channel: "GCC reseller extension after UAE/Kuwait proof", priority: "Secondary" },
  { lang: "ar", slug: "bahrain", country: "Bahrain", channel: "small GCC reseller extension", priority: "Secondary" },
  { lang: "en", slug: "pakistan", country: "Pakistan", channel: "Daraz sellers, herbal stores, COD-style retail networks", priority: "High" },
  { lang: "en", slug: "bangladesh", country: "Bangladesh", channel: "Daraz-style sellers, herbal and supplement resellers", priority: "Secondary" },
  { lang: "en", slug: "philippines", country: "Philippines", channel: "Shopee, Lazada, social sellers, wholesale bundles", priority: "High" },
  { lang: "en", slug: "india", country: "India", channel: "fragmented marketplaces, TradeIndia-style B2B leads", priority: "Secondary" },
] as const;

export const copy = {
  en: {
    eyebrow: "Indonesia-based wholesale supply",
    headline: "Indonesian herbal products for active distributors.",
    lead: "Carton supply for Montalin, Samyun Wan, Tawon Liar, and Ginseng Kianpi Pil from Jakarta to proven reseller markets.",
    inquiry: "Ask for wholesale price",
    markets: "Target markets",
    products: "Product lines",
    terms: "Wholesale terms",
    formNote: "Tally distributor form is ready to connect after the final form URL is created.",
  },
  ru: {
    eyebrow: "Оптовые поставки из Индонезии",
    headline: "Индонезийские herbal-продукты для дистрибьюторов.",
    lead: "Поставка коробками для продавцов Montalin, Samyun Wan, Tawon Liar и Ginseng Kianpi Pil на рынки СНГ.",
    inquiry: "Запросить оптовую цену",
    markets: "Целевые рынки",
    products: "Линейка продуктов",
    terms: "Условия опта",
    formNote: "Форма Tally будет подключена после создания финальной ссылки.",
  },
  ar: {
    eyebrow: "توريد بالجملة من إندونيسيا",
    headline: "منتجات عشبية إندونيسية للموزعين النشطين.",
    lead: "توريد بالكرتون من جاكرتا لمنتجات Montalin و Samyun Wan و Tawon Liar و Ginseng Kianpi Pil.",
    inquiry: "اطلب سعر الجملة",
    markets: "الأسواق المستهدفة",
    products: "خطوط المنتجات",
    terms: "شروط الجملة",
    formNote: "سيتم ربط نموذج Tally بعد إنشاء رابط النموذج النهائي.",
  },
} satisfies Record<Lang, Record<string, string>>;

export function whatsappLink(message: string) {
  return `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function productBySlug(slug: string) {
  return products.find((product) => product.slug === slug);
}
