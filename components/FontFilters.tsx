"use client";

import { useCallback } from "react";
import { motion } from "framer-motion";
import { SlidersHorizontal, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useAppStore } from "@/lib/store";
import type { FontCategory, FontSource } from "@/lib/fonts";
import { cn } from "@/lib/utils";

const CATEGORIES: { value: FontCategory; label: string; color: string }[] = [
    { value: "sans-serif", label: "Sans Serif", color: "border-blue-500/40 text-blue-300 bg-blue-500/10 hover:bg-blue-500/20" },
    { value: "serif", label: "Serif", color: "border-amber-500/40 text-amber-300 bg-amber-500/10 hover:bg-amber-500/20" },
    { value: "monospace", label: "Mono", color: "border-green-500/40 text-green-300 bg-green-500/10 hover:bg-green-500/20" },
    { value: "display", label: "Display", color: "border-pink-500/40 text-pink-300 bg-pink-500/10 hover:bg-pink-500/20" },
    { value: "handwriting", label: "Handwriting", color: "border-purple-500/40 text-purple-300 bg-purple-500/10 hover:bg-purple-500/20" },
];

const SOURCES: { value: FontSource; label: string }[] = [
    { value: "google", label: "Google Fonts" },
    { value: "local", label: "Local PC" },
];

export default function FontFilters() {
    const { filters, setFilters, selectedFonts } = useAppStore();

    const toggleCategory = useCallback(
        (cat: FontCategory) => {
            const newCats = filters.categories.includes(cat)
                ? filters.categories.filter((c) => c !== cat)
                : [...filters.categories, cat];
            setFilters({ categories: newCats });
        },
        [filters.categories, setFilters]
    );

    const toggleSource = useCallback(
        (src: FontSource) => {
            const newSrc = filters.sources.includes(src)
                ? filters.sources.filter((s) => s !== src)
                : [...filters.sources, src];
            setFilters({ sources: newSrc });
        },
        [filters.sources, setFilters]
    );

    const hasActiveFilters =
        filters.categories.length > 0 ||
        filters.sources.length > 0 ||
        filters.showSelectedOnly;

    return (
        <motion.aside
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="w-52 shrink-0 hidden lg:block"
        >
            <div className="glass rounded-xl p-4 sticky top-24 flex flex-col gap-5">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-sm font-medium text-white/70">
                        <SlidersHorizontal className="w-4 h-4" />
                        Filters
                    </div>
                    {hasActiveFilters && (
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={() =>
                                setFilters({ categories: [], sources: [], showSelectedOnly: false })
                            }
                            className="h-6 w-6 p-0 text-white/30 hover:text-white/60"
                        >
                            <X className="w-3 h-3" />
                        </Button>
                    )}
                </div>

                {/* Category */}
                <div>
                    <p className="text-[11px] uppercase tracking-wider text-white/30 mb-2">
                        Category
                    </p>
                    <div className="flex flex-col gap-1.5">
                        {CATEGORIES.map(({ value, label, color }) => (
                            <button
                                key={value}
                                onClick={() => toggleCategory(value)}
                                className={cn(
                                    "text-left text-xs px-3 py-2 rounded-lg border transition-all duration-200",
                                    filters.categories.includes(value)
                                        ? color
                                        : "border-white/5 text-white/40 bg-transparent hover:bg-white/5 hover:text-white/70"
                                )}
                            >
                                {label}
                            </button>
                        ))}
                    </div>
                </div>

                <Separator className="bg-white/5" />

                {/* Source */}
                <div>
                    <p className="text-[11px] uppercase tracking-wider text-white/30 mb-2">
                        Source
                    </p>
                    <div className="flex flex-col gap-1.5">
                        {SOURCES.map(({ value, label }) => (
                            <button
                                key={value}
                                onClick={() => toggleSource(value)}
                                className={cn(
                                    "text-left text-xs px-3 py-2 rounded-lg border transition-all duration-200",
                                    filters.sources.includes(value)
                                        ? "border-cyan-500/40 text-cyan-300 bg-cyan-500/10"
                                        : "border-white/5 text-white/40 bg-transparent hover:bg-white/5 hover:text-white/70"
                                )}
                            >
                                {label}
                            </button>
                        ))}
                    </div>
                </div>

                <Separator className="bg-white/5" />

                {/* Selected */}
                {selectedFonts.length > 0 && (
                    <div>
                        <button
                            onClick={() =>
                                setFilters({ showSelectedOnly: !filters.showSelectedOnly })
                            }
                            className={cn(
                                "w-full text-left text-xs px-3 py-2 rounded-lg border transition-all duration-200",
                                filters.showSelectedOnly
                                    ? "border-purple-500/40 text-purple-300 bg-purple-500/10"
                                    : "border-white/5 text-white/40 bg-transparent hover:bg-white/5 hover:text-white/70"
                            )}
                        >
                            Selected only
                            <Badge
                                variant="secondary"
                                className="ml-2 text-[10px] bg-purple-500/20 text-purple-300 border-0"
                            >
                                {selectedFonts.length}
                            </Badge>
                        </button>
                    </div>
                )}
            </div>
        </motion.aside>
    );
}
