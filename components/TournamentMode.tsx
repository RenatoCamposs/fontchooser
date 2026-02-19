"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Swords, Grid3X3, Shuffle, Plus, Minus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useAppStore } from "@/lib/store";
import { buildBracket, nextPowerOfTwo } from "@/lib/tournament";
import { loadGoogleFont, type Font } from "@/lib/fonts";
import SwipeArena from "@/components/SwipeArena";
import { cn } from "@/lib/utils";

export default function TournamentMode() {
    const {
        selectedFonts,
        toggleFontSelection,
        clearSelection,
        fonts,
        bracket,
        setBracket,
        setView,
    } = useAppStore();

    const [autoCount, setAutoCount] = useState(8);

    // If a bracket is already running, show the arena
    if (bracket && !bracket.winner) {
        return <SwipeArena />;
    }

    // Winner screen is handled inside SwipeArena, but bracket.winner means it's done
    if (bracket && bracket.winner) {
        return <SwipeArena />;
    }

    const hasEnoughSelected = selectedFonts.length >= 4;
    const willUseAuto = !hasEnoughSelected;
    const targetCount = hasEnoughSelected
        ? nextPowerOfTwo(selectedFonts.length)
        : autoCount;

    const handleStartWithSelected = () => {
        setBracket(buildBracket(selectedFonts));
    };

    const handleStartWithRandom = () => {
        const shuffled = [...fonts].sort(() => Math.random() - 0.5);
        const chosen = shuffled.slice(0, autoCount);
        chosen.forEach((f) => {
            if (f.source === "google") loadGoogleFont(f.family, f.variants);
        });
        setBracket(buildBracket(chosen));
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl mx-auto flex flex-col gap-8"
        >
            {/* Header */}
            <div className="text-center">
                <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 mb-4 border border-purple-500/20">
                    <Swords className="w-4 h-4 text-purple-400" />
                    <span className="text-sm text-purple-300 font-medium">
                        Font Tournament
                    </span>
                </div>
                <h1 className="text-3xl sm:text-4xl font-bold gradient-text mb-2">
                    Battle of the Fonts
                </h1>
                <p className="text-white/40 text-sm">
                    Pick fonts to battle, or let us choose randomly.
                    The last font standing wins.
                </p>
            </div>

            {/* Setup options */}
            <div className="grid sm:grid-cols-2 gap-4">
                {/* Use selected */}
                <div
                    className={cn(
                        "glass rounded-2xl p-6 border flex flex-col gap-4 transition-all duration-300",
                        hasEnoughSelected
                            ? "border-purple-500/30 glow"
                            : "border-white/5 opacity-60"
                    )}
                >
                    <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center shrink-0">
                            <Grid3X3 className="w-5 h-5 text-purple-400" />
                        </div>
                        <div>
                            <h3 className="font-semibold text-white">Your Selection</h3>
                            <p className="text-xs text-white/40 mt-0.5">
                                Battle fonts you cherry-picked from the grid
                            </p>
                        </div>
                    </div>

                    {selectedFonts.length > 0 ? (
                        <div>
                            <div className="flex flex-wrap gap-1.5 max-h-28 overflow-y-auto mb-3">
                                {selectedFonts.map((f) => (
                                    <Badge
                                        key={f.family}
                                        variant="secondary"
                                        className="bg-purple-500/10 text-purple-300 border border-purple-500/20 cursor-pointer hover:bg-red-500/10 hover:text-red-300 hover:border-red-500/20 transition-colors text-[10px]"
                                        onClick={() => toggleFontSelection(f)}
                                    >
                                        {f.family} ×
                                    </Badge>
                                ))}
                            </div>
                            {selectedFonts.length < 4 && (
                                <p className="text-xs text-amber-400">
                                    Select at least 4 fonts to play
                                </p>
                            )}
                        </div>
                    ) : (
                        <p className="text-xs text-white/30">
                            No fonts selected yet.{" "}
                            <button
                                onClick={() => setView("grid")}
                                className="text-purple-400 hover:underline"
                            >
                                Go to Grid
                            </button>{" "}
                            and click fonts to add them.
                        </p>
                    )}

                    <div className="flex gap-2 mt-auto">
                        {selectedFonts.length > 0 && (
                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={clearSelection}
                                className="text-white/30 hover:text-white/60 h-8 text-xs"
                            >
                                Clear
                            </Button>
                        )}
                        <Button
                            disabled={!hasEnoughSelected}
                            onClick={handleStartWithSelected}
                            className="flex-1 bg-purple-600 hover:bg-purple-500 gap-2 h-9"
                        >
                            <Swords className="w-4 h-4" />
                            Battle ({selectedFonts.length})
                        </Button>
                    </div>
                </div>

                {/* Random */}
                <div className="glass rounded-2xl p-6 border border-white/5 flex flex-col gap-4 hover:border-purple-500/20 transition-all duration-300">
                    <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center shrink-0">
                            <Shuffle className="w-5 h-5 text-blue-400" />
                        </div>
                        <div>
                            <h3 className="font-semibold text-white">Random Battle</h3>
                            <p className="text-xs text-white/40 mt-0.5">
                                Let us pick fonts at random — great for discovery
                            </p>
                        </div>
                    </div>

                    <div>
                        <p className="text-xs text-white/40 mb-2">Tournament size</p>
                        <div className="flex items-center gap-3">
                            <Button
                                variant="outline"
                                size="icon"
                                className="h-8 w-8 border-white/10"
                                onClick={() => setAutoCount((c) => Math.max(4, c / 2))}
                                disabled={autoCount <= 4}
                            >
                                <Minus className="w-3 h-3" />
                            </Button>
                            <span className="text-2xl font-bold gradient-text w-8 text-center">
                                {autoCount}
                            </span>
                            <Button
                                variant="outline"
                                size="icon"
                                className="h-8 w-8 border-white/10"
                                onClick={() => setAutoCount((c) => Math.min(32, c * 2))}
                                disabled={autoCount >= 32}
                            >
                                <Plus className="w-3 h-3" />
                            </Button>
                            <span className="text-sm text-white/30">fonts</span>
                        </div>
                    </div>

                    <Button
                        onClick={handleStartWithRandom}
                        disabled={fonts.length < autoCount}
                        className="bg-blue-600 hover:bg-blue-500 gap-2 h-9 mt-auto"
                    >
                        <Shuffle className="w-4 h-4" />
                        Random Battle
                    </Button>
                </div>
            </div>

            {/* How it works */}
            <div className="glass rounded-2xl p-6 border border-white/5">
                <h3 className="text-sm font-semibold text-white/60 mb-4 uppercase tracking-wide">
                    How it works
                </h3>
                <div className="grid sm:grid-cols-3 gap-4">
                    {[
                        { step: "1", title: "Two fonts show up", desc: "Side by side for comparison" },
                        { step: "2", title: "Pick your favourite", desc: "Swipe, drag, or click to choose" },
                        { step: "3", title: "Winner takes all", desc: "Last font standing wins the crown" },
                    ].map(({ step, title, desc }) => (
                        <div key={step} className="flex items-start gap-3">
                            <div className="w-7 h-7 rounded-full bg-purple-500/20 text-purple-300 text-sm font-bold flex items-center justify-center shrink-0">
                                {step}
                            </div>
                            <div>
                                <p className="text-sm font-medium text-white/70">{title}</p>
                                <p className="text-xs text-white/30 mt-0.5">{desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </motion.div>
    );
}
