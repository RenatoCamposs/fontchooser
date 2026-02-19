"use client";

import { useState, useEffect } from "react";
import {
    motion,
    AnimatePresence,
    useMotionValue,
    useTransform,
} from "framer-motion";
import { ArrowLeft, ArrowRight, Trophy, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { useAppStore } from "@/lib/store";
import { loadGoogleFont, type Font } from "@/lib/fonts";
import { cn } from "@/lib/utils";
import {
    buildBracket,
    advanceWinner,
    getCurrentMatch,
    getTotalMatches,
    getCompletedMatches,
    getRoundName,
} from "@/lib/tournament";

const SAMPLE_TEXTS = [
    "The quick brown fox",
    "Sphinx of black quartz",
    "Pack my box with five",
    "How razorback-jumping",
    "Amazingly few discotheques",
];

function FontDuelCard({
    font,
    side,
    onChoose,
    previewText,
    previewSize,
}: {
    font: Font;
    side: "left" | "right";
    onChoose: () => void;
    previewText: string;
    previewSize: number;
}) {
    const [loaded, setLoaded] = useState(false);
    const x = useMotionValue(0);
    const rotate = useTransform(x, [-200, 200], [-15, 15]);
    const opacity = useTransform(x, [-300, 0, 300], [0, 1, 0]);
    const scale = useTransform(
        x,
        [-300, -100, 0, 100, 300],
        [0.85, 0.95, 1, 0.95, 0.85]
    );

    const chooseOverlayOpacity = useTransform(
        x,
        side === "left" ? [0, 150] : [-150, 0],
        [0, 0.8]
    );

    useEffect(() => {
        if (font.source === "google") {
            loadGoogleFont(font.family, font.variants);
        }
        setLoaded(true);
    }, [font]);

    const handleDragEnd = (
        _: unknown,
        info: { offset: { x: number }; velocity: { x: number } }
    ) => {
        const threshold = 100;
        const velocityThreshold = 500;
        const shouldChoose =
            side === "left"
                ? info.offset.x > threshold || info.velocity.x > velocityThreshold
                : info.offset.x < -threshold || info.velocity.x < -velocityThreshold;
        if (shouldChoose) onChoose();
    };

    return (
        <motion.div
            style={{ x, rotate, opacity, scale }}
            drag="x"
            dragConstraints={{ left: -50, right: 50 }}
            onDragEnd={handleDragEnd}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={cn(
                "relative glass rounded-2xl p-8 cursor-grab active:cursor-grabbing",
                "border hover:border-purple-500/30 transition-colors duration-300",
                "flex-1 flex flex-col items-center gap-6 select-none glow",
                side === "left" ? "border-blue-500/10" : "border-pink-500/10"
            )}
            onClick={onChoose}
        >
            {/* Choose overlay */}
            <motion.div
                style={{ opacity: chooseOverlayOpacity }}
                className={cn(
                    "absolute inset-0 rounded-2xl pointer-events-none",
                    side === "left"
                        ? "bg-gradient-to-br from-blue-500/20 to-transparent"
                        : "bg-gradient-to-bl from-pink-500/20 to-transparent"
                )}
            />

            {/* Font info */}
            <div className="text-center">
                <p className="text-xs text-white/30 font-mono mb-1">{font.source}</p>
                <h3 className="text-xl font-semibold text-white">{font.family}</h3>
                <Badge
                    variant="outline"
                    className="mt-2 text-[10px] border-white/10 text-white/40"
                >
                    {font.category}
                </Badge>
            </div>

            {/* Big preview */}
            <div
                className="text-center w-full"
                style={{
                    fontFamily: loaded ? `"${font.family}", ${font.category}` : font.category,
                    fontSize: `clamp(28px, ${previewSize}px, 72px)`,
                    lineHeight: 1.2,
                    color: "rgba(255,255,255,0.9)",
                }}
            >
                {previewText}
            </div>

            {/* Alphabet sample */}
            <div
                className="text-center text-sm text-white/30 w-full"
                style={{
                    fontFamily: loaded ? `"${font.family}", ${font.category}` : font.category,
                }}
            >
                Aa Bb Cc 0-9 !@#
            </div>

            {/* Choose button */}
            <Button
                className={cn(
                    "w-full max-w-xs mt-auto gap-2",
                    side === "left"
                        ? "bg-blue-600 hover:bg-blue-500"
                        : "bg-pink-600 hover:bg-pink-500"
                )}
                onClick={(e) => {
                    e.stopPropagation();
                    onChoose();
                }}
            >
                {side === "left" ? (
                    <>
                        <ArrowLeft className="w-4 h-4" /> Choose
                    </>
                ) : (
                    <>
                        Choose <ArrowRight className="w-4 h-4" />
                    </>
                )}
            </Button>
        </motion.div>
    );
}

export default function SwipeArena() {
    const {
        selectedFonts,
        fonts,
        bracket,
        setBracket,
        previewText,
        previewSize,
        clearSelection,
        setView,
    } = useAppStore();

    const [sampleIdx, setSampleIdx] = useState(0);
    const [animKey, setAnimKey] = useState(0);

    const fontsForTournament =
        selectedFonts.length >= 4 ? selectedFonts : fonts.slice(0, 8);

    useEffect(() => {
        if (!bracket) {
            setBracket(buildBracket(fontsForTournament));
        }
    }, [bracket, fontsForTournament, setBracket]);

    const handleChoose = (winner: Font) => {
        if (!bracket) return;
        const newBracket = advanceWinner(bracket, winner);
        setBracket(newBracket);
        setAnimKey((k) => k + 1);
        setSampleIdx((i) => (i + 1) % SAMPLE_TEXTS.length);
    };

    const handleReset = () => {
        setBracket(null);
        clearSelection();
        setView("grid");
    };

    const handleRestart = () => {
        setBracket(buildBracket(fontsForTournament));
        setAnimKey((k) => k + 1);
    };

    if (!bracket) return null;

    const match = getCurrentMatch(bracket);

    // Keyboard controls
    // eslint-disable-next-line react-hooks/rules-of-hooks
    useEffect(() => {
        if (!match) return;
        const handleKey = (e: KeyboardEvent) => {
            if (e.key === "ArrowLeft") handleChoose(match.fontA);
            if (e.key === "ArrowRight") handleChoose(match.fontB);
        };
        window.addEventListener("keydown", handleKey);
        return () => window.removeEventListener("keydown", handleKey);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [match?.id]);
    const totalMatches = getTotalMatches(bracket);
    const completedMatches = getCompletedMatches(bracket);
    const progress = totalMatches > 0 ? (completedMatches / totalMatches) * 100 : 0;
    const roundName = getRoundName(bracket, bracket.currentRoundIndex);
    const displayText = previewText || SAMPLE_TEXTS[sampleIdx];

    // Winner!
    if (bracket.winner) {
        return (
            <WinnerScreen
                winner={bracket.winner}
                onRestart={handleRestart}
                onBack={handleReset}
                previewText={displayText}
            />
        );
    }

    if (!match) return null;

    return (
        <div className="flex flex-col gap-6 max-w-4xl mx-auto">
            {/* Tournament header */}
            <div className="flex items-center gap-4">
                <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleReset}
                    className="gap-2 text-white/40 hover:text-white"
                >
                    <RotateCcw className="w-4 h-4" /> Exit
                </Button>
                <div className="flex-1">
                    <div className="flex items-center justify-between mb-1.5 text-sm">
                        <span className="font-semibold text-purple-300">{roundName}</span>
                        <span className="text-white/30">
                            Match {completedMatches + 1}/{totalMatches}
                        </span>
                    </div>
                    <Progress value={progress} className="h-1.5 bg-white/10" />
                </div>
            </div>

            {/* VS label */}
            <div className="text-center">
                <p className="text-xs text-white/30 uppercase tracking-widest mb-1">
                    Swipe or click to choose
                </p>
                <span className="text-2xl font-black gradient-text">VS</span>
            </div>

            {/* Duel cards */}
            <AnimatePresence mode="wait">
                <motion.div
                    key={animKey}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    className="flex flex-col sm:flex-row gap-4 items-stretch"
                >
                    <FontDuelCard
                        font={match.fontA}
                        side="left"
                        onChoose={() => handleChoose(match.fontA)}
                        previewText={displayText}
                        previewSize={previewSize}
                    />

                    <div className="flex items-center justify-center sm:flex-col gap-2 text-white/20 text-lg font-bold shrink-0">
                        <div className="w-8 h-px bg-white/10 sm:w-px sm:h-8" />
                        <span className="text-xs">OR</span>
                        <div className="w-8 h-px bg-white/10 sm:w-px sm:h-8" />
                    </div>

                    <FontDuelCard
                        font={match.fontB}
                        side="right"
                        onChoose={() => handleChoose(match.fontB)}
                        previewText={displayText}
                        previewSize={previewSize}
                    />
                </motion.div>
            </AnimatePresence>

            {/* Keyboard hint */}
            <p className="text-center text-xs text-white/20">
                Press ← → arrow keys to choose · Drag cards to swipe
            </p>
        </div>
    );
}

function WinnerScreen({
    winner,
    onRestart,
    onBack,
    previewText,
}: {
    winner: Font;
    onRestart: () => void;
    onBack: () => void;
    previewText: string;
}) {
    useEffect(() => {
        if (winner.source === "google") {
            loadGoogleFont(winner.family, winner.variants);
        }
        // Confetti
        import("canvas-confetti").then((mod) => {
            const confetti = mod.default;
            confetti({ particleCount: 120, spread: 80, origin: { y: 0.5 }, colors: ["#a855f7", "#6366f1", "#3b82f6"] });
        });
    }, [winner]);

    const cssSnippet = `font-family: '${winner.family}', ${winner.category};`;
    const linkSnippet = `<link href="https://fonts.googleapis.com/css2?family=${encodeURIComponent(winner.family).replace(/%20/g, "+")}:wght@400;700&display=swap" rel="stylesheet">`;

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="max-w-2xl mx-auto text-center flex flex-col items-center gap-8"
        >
            <div>
                <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                    className="text-6xl mb-4"
                >
                    🏆
                </motion.div>
                <p className="text-sm text-white/40 uppercase tracking-widest mb-2">
                    Tournament Winner
                </p>
                <h2 className="text-4xl font-bold gradient-text">{winner.family}</h2>
                <Badge
                    variant="outline"
                    className="mt-3 border-purple-500/30 text-purple-300"
                >
                    {winner.category}
                </Badge>
            </div>

            {/* Big preview */}
            <div
                className="w-full glass rounded-2xl p-8 glow-strong"
                style={{
                    fontFamily: `"${winner.family}", ${winner.category}`,
                    fontSize: "clamp(28px, 5vw, 56px)",
                    lineHeight: 1.3,
                }}
            >
                {previewText}
            </div>

            {/* Code snippets */}
            <div className="w-full flex flex-col gap-3 text-left">
                <CopyBlock label="CSS" code={cssSnippet} />
                {winner.source === "google" && (
                    <CopyBlock label="Google Fonts Link" code={linkSnippet} />
                )}
            </div>

            {/* Actions */}
            <div className="flex gap-3">
                <Button
                    variant="outline"
                    onClick={onBack}
                    className="border-white/10 hover:border-white/20"
                >
                    Back to Grid
                </Button>
                <Button
                    onClick={onRestart}
                    className="bg-purple-600 hover:bg-purple-500 gap-2"
                >
                    <Trophy className="w-4 h-4" /> Play Again
                </Button>
            </div>
        </motion.div>
    );
}

function CopyBlock({ label, code }: { label: string; code: string }) {
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText(code);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="glass rounded-xl overflow-hidden">
            <div className="flex items-center justify-between px-4 py-2 border-b border-white/5">
                <span className="text-xs text-white/40 font-mono">{label}</span>
                <button
                    onClick={handleCopy}
                    className="text-xs text-purple-400 hover:text-purple-300 transition-colors"
                >
                    {copied ? "Copied!" : "Copy"}
                </button>
            </div>
            <pre className="px-4 py-3 text-xs text-white/70 font-mono overflow-x-auto">
                {code}
            </pre>
        </div>
    );
}
