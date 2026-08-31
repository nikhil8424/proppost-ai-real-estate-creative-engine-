import React from "react";
import { Sparkles, Eye, Download, Image as ImageIcon, CheckCircle2 } from "lucide-react";
import { PropertyPreset } from "../types";
import { PROPERTY_PRESETS } from "../data/presets";

interface HeaderProps {
  onSelectPreset: (preset: PropertyPreset) => void;
  activePresetId?: string;
  onOpenPromptInspector: () => void;
  onQuickExport: () => void;
  isGenerating: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  onSelectPreset,
  activePresetId,
  onOpenPromptInspector,
  onQuickExport,
  isGenerating,
}) => {
  return (
    <header className="border-b border-stone-800/80 bg-stone-950/90 backdrop-blur-md sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Logo & Brand */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 via-amber-500 to-amber-700 flex items-center justify-center shadow-lg shadow-amber-500/20 ring-1 ring-amber-400/40">
            <Sparkles className="w-5 h-5 text-stone-950" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-serif font-bold text-lg tracking-tight text-stone-100">
                PropPost <span className="text-amber-400 font-sans font-extrabold text-sm px-1.5 py-0.5 rounded bg-amber-400/10 border border-amber-400/30">AI</span>
              </span>
            </div>
            <p className="text-[11px] text-stone-400 tracking-wide hidden sm:block">
              Premium Real-Estate Visual & Creative Ad Engine
            </p>
          </div>
        </div>

        {/* Quick Presets Picker */}
        <div className="hidden md:flex items-center gap-1.5 bg-stone-900/90 p-1 rounded-xl border border-stone-800">
          <span className="text-[11px] font-semibold text-stone-400 px-2 flex items-center gap-1">
            <ImageIcon className="w-3.5 h-3.5 text-amber-400" /> Presets:
          </span>
          {PROPERTY_PRESETS.slice(0, 4).map((preset) => {
            const isActive = activePresetId === preset.id;
            return (
              <button
                key={preset.id}
                onClick={() => onSelectPreset(preset)}
                className={`text-xs px-2.5 py-1 rounded-lg font-medium transition-all ${
                  isActive
                    ? "bg-amber-500 text-stone-950 font-semibold shadow-sm"
                    : "text-stone-300 hover:bg-stone-800 hover:text-stone-100"
                }`}
              >
                {preset.category}
              </button>
            );
          })}
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            onClick={onOpenPromptInspector}
            className="flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-xl bg-stone-900 hover:bg-stone-800 text-stone-300 hover:text-stone-100 border border-stone-800 transition-colors"
            title="Inspect how the 4 inputs map to the strict prompt rules"
          >
            <Eye className="w-3.5 h-3.5 text-amber-400" />
            <span className="hidden sm:inline">Engine Prompt</span>
          </button>

          <button
            onClick={onQuickExport}
            disabled={isGenerating}
            className="flex items-center gap-1.5 text-xs font-bold px-3.5 py-2 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-stone-950 shadow-md shadow-amber-500/20 active:scale-95 transition-all disabled:opacity-50"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export 4:5 Ad</span>
          </button>
        </div>
      </div>
    </header>
  );
};
