"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Plus, Eye } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useAppStore } from "@/lib/store";
import { loadGoogleFont, type Font } from "@/lib/fonts";
import { cn } from "@/lib/utils";

interface FontCardProps {
    font: Font;
    index: number;
}

const CATEGORY_COLORS: Record<string, string> = {
    serif: "bg-amber-500/10 text-amber-400 border-amber-500/20",
    "sans-serif": "bg-blue-500/10 text-blue-400 border-blue-500/20",
    monospace: "bg-green-500/10 text-green-400 border-green-500/20",
    display: "bg-pink-500/10 text-pink-400 border-pink-500/20",
    handwriting: "bg-purple-500/10 text-purple-400 border-purple-500/20",
};

const SOURCE_COLORS: Record<string, string> = {
    google: "bg-white/5 text-white/50 border-white/10",
    local: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
};

export default function FontCard({ font, index }: FontCardProps) {
    const { selectedFonts, toggleFontSelection, previewText, previewSize } =
        useAppStore();
    const [fontLoaded, setFontLoaded] = useState(false);
    const [hovered, setHovered] = useState(false);

    const isSelected = selectedFonts.some((f) => f.family === font.family);

    const handleMouseEnter = () => {
        setHovered(true);
        if (!fontLoaded && font.source === "google") {
            loadGoogleFont(font.family, font.variants);
            setFontLoaded(true);
        }
    };

    const handleLoad = () => {
        if (!fontLoaded && font.source === "google") {
            loadGoogleFont(font.family, font.variants);
            setFontLoaded(true);
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: Math.min(index * 0.02, 0.5), duration: 0.3 }}
            onMouseEnter={handleMouseEnter}
            onViewportEnter={handleLoad}
            className={cn(
                "group relative glass rounded-xl p-4 cursor-pointer transition-all duration-300",
                "hover:border-purple-500/30 hover:bg-white/[0.06]",
                isSelected && "border-purple-500/50 bg-purple-500/5 glow"
            )}
            onClick={() => toggleFontSelection(font)}
        >
            {/* Selection indicator */}
            <div
                className={cn(
                    "absolute top-3 right-3 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-200",
                    isSelected
                        ? "bg-purple-500 border-purple-500"
                        : "border-white/20 bg-transparent group-hover:border-purple-400/50"
                )}
            >
                {isSelected && <Check className="w-3 h-3 text-white" />}
                {!isSelected && hovered && (
                    <Plus className="w-3 h-3 text-white/30" />
                )}
            </div>

            {/* Font name */}
            <p className="text-xs text-white/40 font-mono mb-1 truncate pr-8">
                {font.family}
            </p>

            {/* Preview text */}
            <div
                className="my-3 overflow-hidden"
                style={{
                    fontFamily: fontLoaded ? `"${font.family}", ${font.category}` : font.category,
                    fontSize: `${Math.min(previewSize, 32)}px`,
                    lineHeight: 1.3,
                    minHeight: "2.6em",
                    display: "-webkit-box",
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: "vertical",
                }}
            >
                {previewText}
            </div>

            {/* Badges */}
            <div className="flex items-center gap-1.5 flex-wrap mt-2">
                <Badge
                    variant="outline"
                    className={cn("text-[10px] px-1.5 py-0 h-5 border", CATEGORY_COLORS[font.category])}
                >
                    {font.category}
                </Badge>
                {font.source === "local" && (
                    <Badge
                        variant="outline"
                        className={cn("text-[10px] px-1.5 py-0 h-5 border", SOURCE_COLORS[font.source])}
                    >
                        local
                    </Badge>
                )}
                {font.variants.length > 1 && (
                    <span className="text-[10px] text-white/30">
                        {font.variants.length} weights
                    </span>
                )}
            </div>

            {/* Hover overlay hint */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: hovered ? 1 : 0 }}
                className="absolute inset-0 rounded-xl pointer-events-none"
                style={{
                    background: isSelected
                        ? "radial-gradient(circle at center, rgba(168,85,247,0.05) 0%, transparent 70%)"
                        : "radial-gradient(circle at center, rgba(255,255,255,0.02) 0%, transparent 70%)",
                }}
            />

            <Button
                variant="ghost"
                size="icon"
                className="absolute bottom-3 right-3 w-6 h-6 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                onClick={(e) => {
                    e.stopPropagation();
                    loadGoogleFont(font.family, font.variants);
                    setFontLoaded(true);
                }}
            >
                <Eye className="w-3 h-3" />
            </Button>
        </motion.div>
    );
}
