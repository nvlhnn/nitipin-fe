/* ──────────────────────────────────────────────────────────
 * Centralized destination data.
 *
 * Used across:
 *   - Marketplace explore page (popular destinations)
 *   - Trip creation form (destination dropdowns)
 *   - Anywhere else that references countries / cities
 *
 * TODO: When the API is ready, create a `useDestinations()`
 *       hook that fetches from GET /destinations and falls
 *       back to these constants while loading.
 * ────────────────────────────────────────────────────────── */

export type Country = {
    code: string;
    name: string;
    flag: string;
    /** Popular cities within this country */
    cities: string[];
};

export type DomesticCity = {
    code: string;
    name: string;
    icon: string;
    /** Province name */
    province: string;
};

/* ── International ── */

export const INTERNATIONAL_COUNTRIES: Country[] = [
    {
        code: "jp",
        name: "Japan",
        flag: "🇯🇵",
        cities: ["Tokyo", "Osaka", "Kyoto", "Fukuoka", "Sapporo", "Nagoya"],
    },
    {
        code: "kr",
        name: "South Korea",
        flag: "🇰🇷",
        cities: ["Seoul", "Busan", "Incheon", "Daegu", "Jeju"],
    },
    {
        code: "sg",
        name: "Singapore",
        flag: "🇸🇬",
        cities: ["Singapore"],
    },
    {
        code: "th",
        name: "Thailand",
        flag: "🇹🇭",
        cities: ["Bangkok", "Chiang Mai", "Phuket", "Pattaya"],
    },
    {
        code: "my",
        name: "Malaysia",
        flag: "🇲🇾",
        cities: ["Kuala Lumpur", "Penang", "Johor Bahru", "Malacca"],
    },
    {
        code: "us",
        name: "United States",
        flag: "🇺🇸",
        cities: ["New York", "Los Angeles", "San Francisco", "Chicago", "Miami"],
    },
    {
        code: "au",
        name: "Australia",
        flag: "🇦🇺",
        cities: ["Sydney", "Melbourne", "Brisbane", "Perth"],
    },
    {
        code: "uk",
        name: "United Kingdom",
        flag: "🇬🇧",
        cities: ["London", "Manchester", "Birmingham", "Edinburgh"],
    },
    {
        code: "cn",
        name: "China",
        flag: "🇨🇳",
        cities: ["Shanghai", "Beijing", "Guangzhou", "Shenzhen", "Chengdu"],
    },
    {
        code: "hk",
        name: "Hong Kong",
        flag: "🇭🇰",
        cities: ["Hong Kong"],
    },
    {
        code: "tw",
        name: "Taiwan",
        flag: "🇹🇼",
        cities: ["Taipei", "Taichung", "Kaohsiung", "Tainan"],
    },
    {
        code: "vn",
        name: "Vietnam",
        flag: "🇻🇳",
        cities: ["Ho Chi Minh City", "Hanoi", "Da Nang"],
    },
    {
        code: "ph",
        name: "Philippines",
        flag: "🇵🇭",
        cities: ["Manila", "Cebu", "Davao"],
    },
    {
        code: "de",
        name: "Germany",
        flag: "🇩🇪",
        cities: ["Berlin", "Munich", "Frankfurt", "Hamburg"],
    },
    {
        code: "fr",
        name: "France",
        flag: "🇫🇷",
        cities: ["Paris", "Lyon", "Marseille", "Nice"],
    },
    {
        code: "it",
        name: "Italy",
        flag: "🇮🇹",
        cities: ["Rome", "Milan", "Florence", "Venice"],
    },
    {
        code: "ae",
        name: "UAE",
        flag: "🇦🇪",
        cities: ["Dubai", "Abu Dhabi"],
    },
    {
        code: "sa",
        name: "Saudi Arabia",
        flag: "🇸🇦",
        cities: ["Riyadh", "Jeddah", "Mecca", "Medina"],
    },
    {
        code: "in",
        name: "India",
        flag: "🇮🇳",
        cities: ["Mumbai", "Delhi", "Bangalore", "Chennai"],
    },
    {
        code: "nz",
        name: "New Zealand",
        flag: "🇳🇿",
        cities: ["Auckland", "Wellington", "Christchurch"],
    },
];

/** Top destinations shown in the explore page hero section */
export const POPULAR_INTERNATIONAL: string[] = [
    "jp",
    "kr",
    "sg",
    "th",
    "my",
    "us",
];

/* ── Domestic (Indonesia) ── */

export const DOMESTIC_CITIES: DomesticCity[] = [
    { code: "jkt", name: "Jakarta", icon: "🏙️", province: "DKI Jakarta" },
    { code: "bdg", name: "Bandung", icon: "🌋", province: "Jawa Barat" },
    { code: "sby", name: "Surabaya", icon: "🦈", province: "Jawa Timur" },
    { code: "jog", name: "Yogyakarta", icon: "🏛️", province: "DI Yogyakarta" },
    { code: "dps", name: "Bali", icon: "🏝️", province: "Bali" },
    { code: "mks", name: "Makassar", icon: "🌊", province: "Sulawesi Selatan" },
    { code: "mdn", name: "Medan", icon: "🕌", province: "Sumatera Utara" },
    { code: "smg", name: "Semarang", icon: "🏯", province: "Jawa Tengah" },
    { code: "plb", name: "Palembang", icon: "🌉", province: "Sumatera Selatan" },
    { code: "mlg", name: "Malang", icon: "🍎", province: "Jawa Timur" },
    { code: "bpn", name: "Balikpapan", icon: "🛢️", province: "Kalimantan Timur" },
    { code: "pku", name: "Pekanbaru", icon: "🌴", province: "Riau" },
    { code: "mnk", name: "Manado", icon: "🐠", province: "Sulawesi Utara" },
    { code: "sol", name: "Solo", icon: "🎭", province: "Jawa Tengah" },
    { code: "lmp", name: "Bandar Lampung", icon: "🐘", province: "Lampung" },
    { code: "btm", name: "Batam", icon: "⚓", province: "Kepulauan Riau" },
];

/** Top destinations shown in the explore page for domestic */
export const POPULAR_DOMESTIC: string[] = [
    "jkt",
    "bdg",
    "jog",
    "sby",
    "dps",
    "mks",
];

/* ── Helpers ── */

export function getCountryByCode(code: string): Country | undefined {
    return INTERNATIONAL_COUNTRIES.find((c) => c.code === code);
}

export function getCityByCode(code: string): DomesticCity | undefined {
    return DOMESTIC_CITIES.find((c) => c.code === code);
}

export function getPopularInternational(): Country[] {
    return POPULAR_INTERNATIONAL.map(
        (code) => INTERNATIONAL_COUNTRIES.find((c) => c.code === code)!
    ).filter(Boolean);
}

export function getPopularDomestic(): DomesticCity[] {
    return POPULAR_DOMESTIC.map(
        (code) => DOMESTIC_CITIES.find((c) => c.code === code)!
    ).filter(Boolean);
}
