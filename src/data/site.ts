export type Lang = "en" | "ru" | "ar";

export const business = {
  name: "Indonesian-Chinese Herbal Supplier",
  city: "Jakarta",
  country: "Indonesia",
  whatsapp: "6285776771577",
  moq: "30 cartons",
  payment: "Cash payment before shipment",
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
    category: "Montalin wholesale cartons",
    accent: "#78a83b",
    image: "https://www.turkattar.com.tr/image/cache/catalog/2025/Montalin/Montalin%20capsules,%20MontaliN%20herbal%20capsules,%20MontaliN%20for%20gout,%20MontaliN%20natural%20remedy,%20MontaliN%20pain%20relief,%20herbal%20remedy%20for%20gout,%20natural%20gout%20treatment,%20gout%20pain%20relief%20capsules-600x315w.png",
    imageSource: "Turk Attar online listing placeholder",
    buyerFit: "For herbal shops and online sellers that need steady Montalin stock.",
  },
  {
    slug: "samyun-wan",
    name: "Samyun Wan",
    category: "Samyun Wan wholesale cartons",
    accent: "#c43d2d",
    image: "https://re-body.ru/image/cache/catalog/temp/1/ge-catalog-easyphoto-3711-19-jpg-1-1200x630.jpg",
    imageSource: "Re-body online listing placeholder",
    buyerFit: "For supplement sellers and social-commerce resellers that need repeat supply.",
  },
  {
    slug: "tawon-liar",
    name: "Tawon Liar",
    category: "Tawon Liar wholesale cartons",
    accent: "#b56d17",
    image: "",
    imageSource: "Needs owned product photo",
    buyerFit: "For Indonesian herbal resellers and specialty shops that already sell jamu products.",
  },
  {
    slug: "ginseng-kianpi-pil",
    name: "Ginseng Kianpi Pil",
    category: "Ginseng Kianpi Pil wholesale cartons",
    accent: "#405a49",
    image: "https://proteinshop.az/files/products/-published-publicdata-htmlstore-attachments-sc-products_pictures-img_9427-copy_enl-1000x1000.330x300.jpg",
    imageSource: "Proteinshop.az online listing placeholder",
    buyerFit: "For supplement stores, marketplace sellers, and buyers ordering by carton.",
  },
];

export const marketPages = [
  { lang: "ru", slug: "kazakhstan", country: "Kazakhstan", label: "Казахстан", channel: "Повторные поставки коробками для местных продавцов и оптовых покупателей.", badge: "Уже отправляем" },
  { lang: "ru", slug: "russia", country: "Russia", label: "Россия", channel: "Оптовые запросы принимаются для онлайн-продавцов, магазинов травяных товаров и магазинов добавок.", badge: "Доставка доступна" },
  { lang: "ru", slug: "kyrgyzstan", country: "Kyrgyzstan", label: "Кыргызстан", channel: "Поставка коробками для WhatsApp, Telegram и магазинных продавцов.", badge: "Доставка доступна" },
  { lang: "ru", slug: "uzbekistan", country: "Uzbekistan", label: "Узбекистан", channel: "Отправьте город и месячный объем коробок для оптовой цены.", badge: "Прайс по запросу" },
  { lang: "ru", slug: "ukraine", country: "Ukraine", label: "Украина", channel: "Оптовая поставка для онлайн-магазинов и покупателей с повторными заказами.", badge: "Доставка доступна" },
  { lang: "ar", slug: "uae", country: "UAE", label: "الإمارات", channel: "توريد بالكرتون لدبي والشارقة وبائعي المتاجر الإلكترونية ومحلات المكملات.", badge: "شحن خليجي" },
  { lang: "ar", slug: "saudi-arabia", country: "Saudi Arabia", label: "السعودية", channel: "نقبل طلبات الجملة من جدة والرياض والدمام والبائعين عبر الإنترنت.", badge: "شحن خليجي" },
  { lang: "ar", slug: "kuwait", country: "Kuwait", label: "الكويت", channel: "أسعار الكرتون متاحة للمحلات المحلية وبائعي واتساب والبائعين عبر الإنترنت.", badge: "شحن خليجي" },
  { lang: "ar", slug: "qatar", country: "Qatar", label: "قطر", channel: "أرسل قائمة المنتجات والكمية للحصول على عرض سعر للجملة في قطر.", badge: "حسب الطلب" },
  { lang: "ar", slug: "oman", country: "Oman", label: "عمان", channel: "توريد الجملة متاح حسب الطلب للمشترين بالكرتون.", badge: "حسب الطلب" },
  { lang: "ar", slug: "bahrain", country: "Bahrain", label: "البحرين", channel: "توريد بالكرتون للبائعين المحليين والمستوردين الصغار.", badge: "حسب الطلب" },
  { lang: "en", slug: "pakistan", country: "Pakistan", label: "Pakistan", channel: "Wholesale cartons for online sellers, herbal shops, and repeat-stock buyers.", badge: "Shipping available" },
  { lang: "en", slug: "bangladesh", country: "Bangladesh", label: "Bangladesh", channel: "Send your product choice and carton quantity for a wholesale quotation.", badge: "On request" },
  { lang: "en", slug: "philippines", country: "Philippines", label: "Philippines", channel: "Carton supply for Shopee, Lazada, social sellers, and wholesale bundles.", badge: "Shipping available" },
  { lang: "en", slug: "india", country: "India", label: "India", channel: "Wholesale inquiries accepted for B2B buyers and online resellers.", badge: "On request" },
] as const;

export const productCopy: Record<Lang, Record<string, { category: string; buyerFit: string }>> = {
  en: {
    "montalin": { category: "Montalin wholesale cartons", buyerFit: "For herbal shops and online sellers that need steady Montalin stock." },
    "samyun-wan": { category: "Samyun Wan wholesale cartons", buyerFit: "For supplement sellers and social-commerce resellers that need repeat supply." },
    "tawon-liar": { category: "Tawon Liar wholesale cartons", buyerFit: "For Indonesian herbal resellers and specialty shops that already sell jamu products." },
    "ginseng-kianpi-pil": { category: "Ginseng Kianpi Pil wholesale cartons", buyerFit: "For supplement stores, marketplace sellers, and buyers ordering by carton." },
  },
  ru: {
    "montalin": { category: "Montalin оптом коробками", buyerFit: "Для магазинов травяных товаров и онлайн-продавцов, которым нужен стабильный запас Montalin." },
    "samyun-wan": { category: "Samyun Wan оптом коробками", buyerFit: "Для продавцов добавок и продавцов в соцсетях, которым нужна повторная поставка." },
    "tawon-liar": { category: "Tawon Liar оптом коробками", buyerFit: "Для продавцов индонезийских травяных товаров и специализированных jamu-магазинов." },
    "ginseng-kianpi-pil": { category: "Ginseng Kianpi Pil оптом коробками", buyerFit: "Для магазинов добавок, маркетплейс-продавцов и покупателей коробками." },
  },
  ar: {
    "montalin": { category: "Montalin بالجملة بالكرتون", buyerFit: "للمحلات العشبية والبائعين عبر الإنترنت الذين يحتاجون إلى مخزون ثابت من Montalin." },
    "samyun-wan": { category: "Samyun Wan بالجملة بالكرتون", buyerFit: "لبائعي المكملات وبائعي السوشيال كومرس الذين يحتاجون إلى توريد متكرر." },
    "tawon-liar": { category: "Tawon Liar بالجملة بالكرتون", buyerFit: "لبائعي المنتجات العشبية الإندونيسية والمتاجر المتخصصة في منتجات jamu." },
    "ginseng-kianpi-pil": { category: "Ginseng Kianpi Pil بالجملة بالكرتون", buyerFit: "لمتاجر المكملات وبائعي المتاجر الإلكترونية والمشترين بالكرتون." },
  },
};

export const copy = {
  en: {
    eyebrow: "Wholesale cartons from Jakarta",
    headline: "Stock Indonesian herbal products your customers already ask for.",
    lead: "Order Montalin, Samyun Wan, Tawon Liar, and Ginseng Kianpi Pil by carton. Minimum order is 30 cartons, shipped from Jakarta to your market.",
    inquiry: "Get price list on WhatsApp",
    markets: "Where we ship",
    products: "Available products",
    terms: "Order terms",
    formNote: "For a faster reply, send your country, product list, and estimated monthly carton volume.",
    navProducts: "Products",
    navShipping: "Shipping",
    navPrice: "Price List",
    headerCta: "Get Price",
    productHeading: "Products ready for carton orders.",
    productLink: "See carton details",
    marketHeading: "Choose your country and ask for a delivered quote.",
    termsHeading: "Send your country and quantity. We reply with carton pricing.",
    inquiryButton: "Message us on WhatsApp",
    selectorKicker: "Choose your region",
    selectorHeading: "Get the right product list and shipping discussion.",
    selectorContinue: "Continue",
    countryHero: "order Indonesian herbal products by carton.",
    countryProductHeading: "Products available for",
    countryProductLead: "Tell us which products you want, your city, and your monthly carton quantity. We will reply with available stock and price list.",
  },
  ru: {
    eyebrow: "Оптовые коробки из Джакарты",
    headline: "Поставляйте индонезийские травяные продукты, которые уже спрашивают клиенты.",
    lead: "Montalin, Samyun Wan, Tawon Liar и Ginseng Kianpi Pil коробками. Минимальный заказ 30 коробок, отгрузка из Джакарты.",
    inquiry: "Получить прайс в WhatsApp",
    markets: "Куда отправляем",
    products: "Товары в наличии",
    terms: "Условия заказа",
    formNote: "Для быстрого ответа отправьте страну, список товаров и примерный объем коробок в месяц.",
    navProducts: "Товары",
    navShipping: "Доставка",
    navPrice: "Прайс",
    headerCta: "Прайс",
    productHeading: "Товары доступны для заказа коробками.",
    productLink: "Детали опта",
    marketHeading: "Выберите страну и запросите цену с доставкой.",
    termsHeading: "Отправьте страну и объем. Мы ответим ценой за коробки.",
    inquiryButton: "Написать в WhatsApp",
    selectorKicker: "Выберите регион",
    selectorHeading: "Получите подходящий список товаров и условия доставки.",
    selectorContinue: "Продолжить",
    countryHero: "заказ индонезийских травяных продуктов коробками.",
    countryProductHeading: "Товары для",
    countryProductLead: "Сообщите нужные товары, город и примерный объем коробок в месяц. Мы ответим по наличию и прайсу.",
  },
  ar: {
    eyebrow: "كرتون جملة من جاكرتا",
    headline: "وفر منتجات عشبية إندونيسية يطلبها عملاؤك بالفعل.",
    lead: "توريد Montalin و Samyun Wan و Tawon Liar و Ginseng Kianpi Pil بالكرتون. الحد الأدنى 30 كرتون والشحن من جاكرتا.",
    inquiry: "احصل على قائمة الأسعار عبر واتساب",
    markets: "الدول التي نخدمها",
    products: "المنتجات المتاحة",
    terms: "شروط الطلب",
    formNote: "للحصول على رد أسرع، أرسل الدولة والمنتجات المطلوبة والكمية الشهرية المتوقعة بالكرتون.",
    navProducts: "المنتجات",
    navShipping: "الشحن",
    navPrice: "الأسعار",
    headerCta: "السعر",
    productHeading: "منتجات جاهزة للطلب بالكرتون.",
    productLink: "تفاصيل الجملة",
    marketHeading: "اختر بلدك واطلب عرض السعر.",
    termsHeading: "أرسل الدولة والكمية وسنرد بسعر الكرتون.",
    inquiryButton: "راسلنا على واتساب",
    selectorKicker: "اختر منطقتك",
    selectorHeading: "احصل على قائمة المنتجات ومناقشة الشحن المناسبة.",
    selectorContinue: "متابعة",
    countryHero: "اطلب المنتجات العشبية الإندونيسية بالكرتون.",
    countryProductHeading: "المنتجات المتاحة لـ",
    countryProductLead: "أرسل المنتجات المطلوبة والمدينة والكمية الشهرية المتوقعة بالكرتون. سنرد بالتوفر وقائمة الأسعار.",
  },
} satisfies Record<Lang, Record<string, string>>;

export function whatsappLink(message: string) {
  return `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function productBySlug(slug: string) {
  return products.find((product) => product.slug === slug);
}
