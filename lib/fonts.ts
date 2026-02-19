export type FontCategory =
    | "serif"
    | "sans-serif"
    | "monospace"
    | "display"
    | "handwriting";

export type FontSource = "google" | "local";

export interface Font {
    family: string;
    category: FontCategory;
    variants: string[];
    subsets: string[];
    source: FontSource;
    files?: Record<string, string>;
}

// Popular Google Fonts for when no API key is provided
export const POPULAR_GOOGLE_FONTS: Font[] = [
    { family: "Inter", category: "sans-serif", variants: ["100", "200", "300", "regular", "500", "600", "700", "800", "900"], subsets: ["latin"], source: "google" },
    { family: "Roboto", category: "sans-serif", variants: ["100", "300", "regular", "500", "700", "900"], subsets: ["latin"], source: "google" },
    { family: "Open Sans", category: "sans-serif", variants: ["300", "regular", "500", "600", "700", "800"], subsets: ["latin"], source: "google" },
    { family: "Lato", category: "sans-serif", variants: ["100", "300", "regular", "700", "900"], subsets: ["latin"], source: "google" },
    { family: "Montserrat", category: "sans-serif", variants: ["100", "200", "300", "regular", "500", "600", "700", "800", "900"], subsets: ["latin"], source: "google" },
    { family: "Poppins", category: "sans-serif", variants: ["100", "200", "300", "regular", "500", "600", "700", "800", "900"], subsets: ["latin"], source: "google" },
    { family: "Source Sans 3", category: "sans-serif", variants: ["200", "300", "regular", "500", "600", "700", "800", "900"], subsets: ["latin"], source: "google" },
    { family: "Nunito", category: "sans-serif", variants: ["200", "300", "regular", "500", "600", "700", "800", "900"], subsets: ["latin"], source: "google" },
    { family: "Raleway", category: "sans-serif", variants: ["100", "200", "300", "regular", "500", "600", "700", "800", "900"], subsets: ["latin"], source: "google" },
    { family: "Ubuntu", category: "sans-serif", variants: ["300", "regular", "500", "700"], subsets: ["latin"], source: "google" },
    { family: "Playfair Display", category: "serif", variants: ["regular", "500", "600", "700", "800", "900"], subsets: ["latin"], source: "google" },
    { family: "Merriweather", category: "serif", variants: ["300", "regular", "700", "900"], subsets: ["latin"], source: "google" },
    { family: "Lora", category: "serif", variants: ["regular", "500", "600", "700"], subsets: ["latin"], source: "google" },
    { family: "PT Serif", category: "serif", variants: ["regular", "700"], subsets: ["latin"], source: "google" },
    { family: "Georgia", category: "serif", variants: ["regular", "700"], subsets: ["latin"], source: "google" },
    { family: "Crimson Text", category: "serif", variants: ["regular", "600", "700"], subsets: ["latin"], source: "google" },
    { family: "EB Garamond", category: "serif", variants: ["regular", "500", "600", "700", "800"], subsets: ["latin"], source: "google" },
    { family: "Cormorant Garamond", category: "serif", variants: ["300", "regular", "500", "600", "700"], subsets: ["latin"], source: "google" },
    { family: "Libre Baskerville", category: "serif", variants: ["regular", "700"], subsets: ["latin"], source: "google" },
    { family: "Source Serif 4", category: "serif", variants: ["200", "300", "regular", "500", "600", "700", "800", "900"], subsets: ["latin"], source: "google" },
    { family: "Fira Code", category: "monospace", variants: ["300", "regular", "500", "600", "700"], subsets: ["latin"], source: "google" },
    { family: "JetBrains Mono", category: "monospace", variants: ["100", "200", "300", "regular", "500", "600", "700", "800"], subsets: ["latin"], source: "google" },
    { family: "Source Code Pro", category: "monospace", variants: ["200", "300", "regular", "500", "600", "700", "800", "900"], subsets: ["latin"], source: "google" },
    { family: "Space Mono", category: "monospace", variants: ["regular", "700"], subsets: ["latin"], source: "google" },
    { family: "Inconsolata", category: "monospace", variants: ["200", "300", "regular", "500", "600", "700", "800", "900"], subsets: ["latin"], source: "google" },
    { family: "Courier Prime", category: "monospace", variants: ["regular", "700"], subsets: ["latin"], source: "google" },
    { family: "IBM Plex Mono", category: "monospace", variants: ["100", "200", "300", "regular", "500", "600", "700"], subsets: ["latin"], source: "google" },
    { family: "Oswald", category: "display", variants: ["200", "300", "regular", "500", "600", "700"], subsets: ["latin"], source: "google" },
    { family: "Bebas Neue", category: "display", variants: ["regular"], subsets: ["latin"], source: "google" },
    { family: "Anton", category: "display", variants: ["regular"], subsets: ["latin"], source: "google" },
    { family: "Righteous", category: "display", variants: ["regular"], subsets: ["latin"], source: "google" },
    { family: "Alfa Slab One", category: "display", variants: ["regular"], subsets: ["latin"], source: "google" },
    { family: "Exo 2", category: "display", variants: ["100", "200", "300", "regular", "500", "600", "700", "800", "900"], subsets: ["latin"], source: "google" },
    { family: "Orbitron", category: "display", variants: ["regular", "500", "600", "700", "800", "900"], subsets: ["latin"], source: "google" },
    { family: "Bungee", category: "display", variants: ["regular"], subsets: ["latin"], source: "google" },
    { family: "Dancing Script", category: "handwriting", variants: ["regular", "500", "600", "700"], subsets: ["latin"], source: "google" },
    { family: "Pacifico", category: "handwriting", variants: ["regular"], subsets: ["latin"], source: "google" },
    { family: "Satisfy", category: "handwriting", variants: ["regular"], subsets: ["latin"], source: "google" },
    { family: "Great Vibes", category: "handwriting", variants: ["regular"], subsets: ["latin"], source: "google" },
    { family: "Caveat", category: "handwriting", variants: ["regular", "500", "600", "700"], subsets: ["latin"], source: "google" },
    { family: "Gloria Hallelujah", category: "handwriting", variants: ["regular"], subsets: ["latin"], source: "google" },
    { family: "Kalam", category: "handwriting", variants: ["300", "regular", "700"], subsets: ["latin"], source: "google" },
    { family: "Patrick Hand", category: "handwriting", variants: ["regular"], subsets: ["latin"], source: "google" },
    { family: "Amatic SC", category: "handwriting", variants: ["regular", "700"], subsets: ["latin"], source: "google" },
    { family: "Architects Daughter", category: "handwriting", variants: ["regular"], subsets: ["latin"], source: "google" },
    { family: "Mulish", category: "sans-serif", variants: ["200", "300", "regular", "500", "600", "700", "800", "900"], subsets: ["latin"], source: "google" },
    { family: "Work Sans", category: "sans-serif", variants: ["100", "200", "300", "regular", "500", "600", "700", "800", "900"], subsets: ["latin"], source: "google" },
    { family: "DM Sans", category: "sans-serif", variants: ["100", "200", "300", "regular", "500", "600", "700", "800", "900"], subsets: ["latin"], source: "google" },
    { family: "Manrope", category: "sans-serif", variants: ["200", "300", "regular", "500", "600", "700", "800"], subsets: ["latin"], source: "google" },
    { family: "Plus Jakarta Sans", category: "sans-serif", variants: ["200", "300", "regular", "500", "600", "700", "800"], subsets: ["latin"], source: "google" },
    { family: "Figtree", category: "sans-serif", variants: ["300", "regular", "500", "600", "700", "800", "900"], subsets: ["latin"], source: "google" },
    { family: "Albert Sans", category: "sans-serif", variants: ["100", "200", "300", "regular", "500", "600", "700", "800", "900"], subsets: ["latin"], source: "google" },
    { family: "Space Grotesk", category: "sans-serif", variants: ["300", "regular", "500", "600", "700"], subsets: ["latin"], source: "google" },
    { family: "Syne", category: "sans-serif", variants: ["regular", "500", "600", "700", "800"], subsets: ["latin"], source: "google" },
    { family: "Cabinet Grotesk", category: "sans-serif", variants: ["100", "300", "regular", "500", "700", "800", "900"], subsets: ["latin"], source: "google" },
];

let loadedFontFamilies = new Set<string>();

export function getGoogleFontUrl(family: string, variants: string[] = ["regular", "700"]): string {
    const weights = variants
        .map((v) => (v === "regular" ? "400" : v))
        .filter((v) => /^\d+$/.test(v))
        .join(";");
    return `https://fonts.googleapis.com/css2?family=${encodeURIComponent(family)}:wght@${weights || "400;700"}&display=swap`;
}

export function loadGoogleFont(family: string, variants?: string[]): void {
    if (typeof document === "undefined") return;
    if (loadedFontFamilies.has(family)) return;
    loadedFontFamilies.add(family);

    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = getGoogleFontUrl(family, variants);
    document.head.appendChild(link);
}

export async function fetchGoogleFonts(apiKey?: string): Promise<Font[]> {
    if (!apiKey) return POPULAR_GOOGLE_FONTS;
    try {
        const res = await fetch(
            `https://www.googleapis.com/webfonts/v1/webfonts?key=${apiKey}&sort=popularity`
        );
        if (!res.ok) return POPULAR_GOOGLE_FONTS;
        const data = await res.json();
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        return data.items.map((item: any) => ({
            family: item.family,
            category: item.category as FontCategory,
            variants: item.variants,
            subsets: item.subsets,
            source: "google" as FontSource,
            files: item.files,
        }));
    } catch {
        return POPULAR_GOOGLE_FONTS;
    }
}

declare global {
    interface Window {
        queryLocalFonts?: () => Promise<Array<{ family: string; style: string; weight: string }>>;
    }
}

export async function fetchLocalFonts(): Promise<Font[]> {
    if (typeof window === "undefined" || !window.queryLocalFonts) return [];
    try {
        const fonts = await window.queryLocalFonts();
        const familyMap = new Map<string, Set<string>>();
        for (const font of fonts) {
            if (!familyMap.has(font.family)) familyMap.set(font.family, new Set());
            familyMap.get(font.family)!.add(font.weight || "400");
        }
        return Array.from(familyMap.entries()).map(([family, weights]) => ({
            family,
            category: "sans-serif" as FontCategory,
            variants: Array.from(weights),
            subsets: ["latin"],
            source: "local" as FontSource,
        }));
    } catch {
        return [];
    }
}
