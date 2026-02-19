"use client";

import { useMemo, useState, useCallback } from "react";
import { motion } from "framer-motion";
import { Search, Swords, Shuffle, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { useAppStore } from "@/lib/store";
import FontCard from "@/components/FontCard";
import type { Font } from "@/lib/fonts";

const FONTS_PER_PAGE = 60;

export default function FontGrid() {
    const {
        fonts,
        filters,
        setFilters,
        selectedFonts,
        clearSelection,
        previewText,
        setPreviewText,
        previewSize,
        setPreviewSize,
        setView,
    } = useAppStore();

    const [page, setPage] = useState(1);

    const filtered = useMemo<Font[]>(() => {
        return fonts.filter((font) => {
            if (
                filters.search &&
                !font.family.toLowerCase().includes(filters.search.toLowerCase())
            )
                return false;
            if (
                filters.categories.length > 0 &&
                !filters.categories.includes(font.category)
            )
                return false;
            if (
                filters.sources.length > 0 &&
                !filters.sources.includes(font.source)
            )
                return false;
            if (
                filters.showSelectedOnly &&
                !selectedFonts.some((f) => f.family === font.family)
            )
                return false;
            return true;
        });
    }, [fonts, filters, selectedFonts]);

    const paginated = useMemo(
        () => filtered.slice(0, page * FONTS_PER_PAGE),
        [filtered, page]
    );

    const hasMore = paginated.length < filtered.length;

    const handleSearch = useCallback(
        (e: React.ChangeEvent<HTMLInputElement>) => {
            setFilters({ search: e.target.value });
            setPage(1);
        },
        [setFilters]
    );

    return (
        <div className="flex flex-col gap-5">
            {/* Top bar */}
            <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
                {/* Search */}
                <div className="relative flex-1 w-full sm:max-w-xs">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                    <Input
                        placeholder="Search fonts..."
                        value={filters.search}
                        onChange={handleSearch}
                        className="pl-9 bg-white/5 border-white/10 focus:border-purple-500/50 h-9"
                    />
                    {filters.search && (
                        <button
                            onClick={() => setFilters({ search: "" })}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60"
                        >
                            <X className="w-3 h-3" />
                        </button>
                    )}
                </div>

                {/* Preview text */}
                <Input
                    value={previewText}
                    onChange={(e) => setPreviewText(e.target.value)}
                    placeholder="Preview text..."
                    className="flex-1 bg-white/5 border-white/10 focus:border-purple-500/50 h-9 text-sm"
                />

                {/* Size slider */}
                <div className="flex items-center gap-3 shrink-0">
                    <span className="text-xs text-white/40 w-6 text-right">{previewSize}</span>
                    <Slider
                        value={[previewSize]}
                        onValueChange={([v]) => setPreviewSize(v)}
                        min={12}
                        max={64}
                        step={2}
                        className="w-24"
                    />
                </div>

                {/* Font count */}
                <span className="text-sm text-white/30 shrink-0">
                    {filtered.length} fonts
                </span>
            </div>

            {/* Tournament launch bar */}
            {selectedFonts.length >= 2 && (
                <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="glass rounded-xl px-4 py-3 flex items-center gap-3 border border-purple-500/20 glow"
                >
                    <div className="flex-1">
                        <span className="font-semibold text-purple-300">
                            {selectedFonts.length} fonts selected
                        </span>
                        <span className="text-white/40 text-sm ml-2">
                            — ready for the tournament!
                        </span>
                    </div>
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={clearSelection}
                        className="text-white/40 hover:text-white h-8"
                    >
                        <X className="w-4 h-4" />
                    </Button>
                    <Button
                        size="sm"
                        onClick={() => setView("tournament")}
                        className="bg-purple-600 hover:bg-purple-500 gap-2 h-8"
                    >
                        <Swords className="w-4 h-4" />
                        Start Tournament
                    </Button>
                </motion.div>
            )}

            {/* Shuffle hint when 0 selected */}
            {selectedFonts.length === 0 && fonts.length > 0 && (
                <div className="flex items-center gap-2 text-sm text-white/30">
                    <Shuffle className="w-3.5 h-3.5" />
                    Click fonts to select them for a tournament battle
                </div>
            )}

            {/* Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
                {paginated.map((font, i) => (
                    <FontCard key={font.family} font={font} index={i} />
                ))}
            </div>

            {/* Load more */}
            {hasMore && (
                <div className="flex justify-center pt-4">
                    <Button
                        variant="outline"
                        onClick={() => setPage((p) => p + 1)}
                        className="border-white/10 hover:border-purple-500/30 text-white/60"
                    >
                        Load more ({filtered.length - paginated.length} remaining)
                    </Button>
                </div>
            )}

            {filtered.length === 0 && (
                <div className="text-center py-20 text-white/30">
                    <p className="text-lg">No fonts match your filters</p>
                    <Button
                        variant="link"
                        onClick={() =>
                            setFilters({ search: "", categories: [], sources: [] })
                        }
                        className="text-purple-400"
                    >
                        Clear filters
                    </Button>
                </div>
            )}
        </div>
    );
}
