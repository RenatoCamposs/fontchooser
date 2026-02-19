"use client";

import { useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Grid3X3, Swords, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAppStore } from "@/lib/store";
import { fetchGoogleFonts, fetchLocalFonts } from "@/lib/fonts";
import FontGrid from "@/components/FontGrid";
import FontFilters from "@/components/FontFilters";
import TournamentMode from "@/components/TournamentMode";

export default function Home() {
  const { fonts, setFonts, view, setView, selectedFonts, bracket } = useAppStore();

  const loadFonts = useCallback(async () => {
    if (fonts.length > 0) return;
    const googleFonts = await fetchGoogleFonts(
      process.env.NEXT_PUBLIC_GOOGLE_FONTS_API_KEY
    );
    setFonts(googleFonts);
  }, [fonts.length, setFonts]);

  useEffect(() => {
    loadFonts();
  }, [loadFonts]);

  const handleLoadLocalFonts = async () => {
    const localFonts = await fetchLocalFonts();
    if (localFonts.length > 0) {
      const existing = new Set(fonts.map((f) => f.family));
      const newFonts = localFonts.filter((f) => !existing.has(f.family));
      setFonts([...fonts, ...newFonts]);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <motion.header
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="sticky top-0 z-50 glass border-b border-white/5"
      >
        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          {/* Logo */}
          <div className="flex items-center gap-2.5 shrink-0">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-blue-600 flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-lg gradient-text hidden sm:block">
              FontChooser
            </span>
          </div>

          {/* View toggle */}
          <div className="flex items-center gap-1 glass rounded-lg p-1">
            <Button
              variant={view === "grid" ? "default" : "ghost"}
              size="sm"
              onClick={() => setView("grid")}
              className="gap-2 h-8"
            >
              <Grid3X3 className="w-4 h-4" />
              <span className="hidden sm:inline">Browse</span>
            </Button>
            <Button
              variant={view === "tournament" ? "default" : "ghost"}
              size="sm"
              onClick={() => setView("tournament")}
              className="gap-2 h-8 relative"
            >
              <Swords className="w-4 h-4" />
              <span className="hidden sm:inline">Tournament</span>
              {selectedFonts.length > 0 && !bracket && (
                <span className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-purple-500 text-white text-[10px] flex items-center justify-center font-bold">
                  {selectedFonts.length}
                </span>
              )}
            </Button>
          </div>

          {/* Local fonts button */}
          <Button
            variant="outline"
            size="sm"
            onClick={handleLoadLocalFonts}
            className="shrink-0 text-xs border-white/10 hover:border-purple-500/50 hidden md:flex"
          >
            + Local Fonts
          </Button>
        </div>
      </motion.header>

      {/* Main content */}
      <main className="flex-1 max-w-screen-2xl mx-auto w-full px-4 sm:px-6 py-6">
        <AnimatePresence mode="wait">
          {view === "grid" ? (
            <motion.div
              key="grid"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.3 }}
              className="flex gap-6"
            >
              <FontFilters />
              <div className="flex-1 min-w-0">
                <FontGrid />
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="tournament"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 30 }}
              transition={{ duration: 0.3 }}
            >
              <TournamentMode />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
