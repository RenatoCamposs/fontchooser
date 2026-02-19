import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Font, FontCategory, FontSource } from "@/lib/fonts";
import type { Bracket } from "@/lib/tournament";

export interface FontFilters {
    search: string;
    categories: FontCategory[];
    sources: FontSource[];
    showSelectedOnly: boolean;
}

export interface AppState {
    // Font data
    fonts: Font[];
    setFonts: (fonts: Font[]) => void;

    // Selection for tournament
    selectedFonts: Font[];
    toggleFontSelection: (font: Font) => void;
    clearSelection: () => void;

    // Filters
    filters: FontFilters;
    setFilters: (filters: Partial<FontFilters>) => void;

    // Preview
    previewText: string;
    setPreviewText: (text: string) => void;
    previewSize: number;
    setPreviewSize: (size: number) => void;

    // Tournament
    bracket: Bracket | null;
    setBracket: (bracket: Bracket | null) => void;

    // UI
    view: "grid" | "tournament";
    setView: (view: "grid" | "tournament") => void;
}

export const useAppStore = create<AppState>()(
    persist(
        (set) => ({
            fonts: [],
            setFonts: (fonts) => set({ fonts }),

            selectedFonts: [],
            toggleFontSelection: (font) =>
                set((state) => {
                    const exists = state.selectedFonts.some(
                        (f) => f.family === font.family
                    );
                    return {
                        selectedFonts: exists
                            ? state.selectedFonts.filter((f) => f.family !== font.family)
                            : [...state.selectedFonts, font],
                    };
                }),
            clearSelection: () => set({ selectedFonts: [] }),

            filters: {
                search: "",
                categories: [],
                sources: [],
                showSelectedOnly: false,
            },
            setFilters: (filters) =>
                set((state) => ({ filters: { ...state.filters, ...filters } })),

            previewText: "The quick brown fox jumps over the lazy dog",
            setPreviewText: (previewText) => set({ previewText }),

            previewSize: 24,
            setPreviewSize: (previewSize) => set({ previewSize }),

            bracket: null,
            setBracket: (bracket) => set({ bracket }),

            view: "grid",
            setView: (view) => set({ view }),
        }),
        {
            name: "fontchooser-store",
            partialize: (state) => ({
                previewText: state.previewText,
                previewSize: state.previewSize,
            }),
        }
    )
);
