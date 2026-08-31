import React, { useState, useRef } from "react";
import {
  Download,
  Copy,
  Check,
  Sparkles,
  Maximize2,
  Share2,
  Smartphone,
  Eye,
  Sliders,
  Layers,
  Building,
  Phone,
  ShieldCheck,
  Flame,
  Award
} from "lucide-react";
import { PropertyData, CreativeSettings } from "../types";
import { downloadAdImage, copyAdImageToClipboard } from "../utils/canvasExport";

interface AdCanvasPreviewProps {
  propertyData: PropertyData;
  settings: CreativeSettings;
  imageUrl: string;
  isGenerating: boolean;
  onRegenerate: () => void;
  onOpenCustomizer: () => void;
}

type ViewMode = "creative" | "raw_visual" | "split" | "instagram" | "whatsapp";

export const AdCanvasPreview: React.FC<AdCanvasPreviewProps> = ({
  propertyData,
  settings,
  imageUrl,
  isGenerating,
  onRegenerate,
  onOpenCustomizer,
}) => {
  const [viewMode, setViewMode] = useState<ViewMode>("creative");
  const [splitPos, setSplitPos] = useState(50);
  const [copied, setCopied] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleDownload = async () => {
    try {
      setIsExporting(true);
      const filename = `${propertyData.propertyType.replace(/\s+/g, "_")}_PropPost_Ad.png`;
      await downloadAdImage(propertyData, settings, imageUrl, filename);
    } catch (err) {
      console.error("Export error:", err);
    } finally {
      setIsExporting(false);
    }
  };

  const handleCopyClipboard = async () => {
    try {
      const ok = await copyAdImageToClipboard(propertyData, settings, imageUrl);
      if (ok) {
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
      }
    } catch (err) {
      console.error("Copy error:", err);
    }
  };

  // Highlights to display on the creative
  const activeHighlights = (
    settings.selectedHighlights.length > 0 ? settings.selectedHighlights : propertyData.highlights
  ).slice(0, 4);

  // Accent color styles
  const accentTheme = {
    gold: {
      text: "text-amber-300",
      bg: "bg-amber-400",
      border: "border-amber-400/50",
      glow: "shadow-amber-500/20",
      badge: "bg-amber-400 text-stone-950",
      pill: "bg-amber-400/15 border-amber-400/40 text-amber-200",
    },
    sapphire: {
      text: "text-blue-400",
      bg: "bg-blue-500",
      border: "border-blue-400/50",
      glow: "shadow-blue-500/20",
      badge: "bg-blue-500 text-white",
      pill: "bg-blue-500/15 border-blue-400/40 text-blue-200",
    },
    emerald: {
      text: "text-emerald-400",
      bg: "bg-emerald-500",
      border: "border-emerald-400/50",
      glow: "shadow-emerald-500/20",
      badge: "bg-emerald-500 text-white",
      pill: "bg-emerald-500/15 border-emerald-400/40 text-emerald-200",
    },
    amber: {
      text: "text-orange-400",
      bg: "bg-orange-500",
      border: "border-orange-400/50",
      glow: "shadow-orange-500/20",
      badge: "bg-orange-500 text-white",
      pill: "bg-orange-500/15 border-orange-400/40 text-orange-200",
    },
    platinum: {
      text: "text-stone-100",
      bg: "bg-stone-200",
      border: "border-stone-300/50",
      glow: "shadow-stone-300/20",
      badge: "bg-stone-100 text-stone-950",
      pill: "bg-stone-200/15 border-stone-300/40 text-stone-100",
    },
    rose: {
      text: "text-rose-400",
      bg: "bg-rose-500",
      border: "border-rose-400/50",
      glow: "shadow-rose-500/20",
      badge: "bg-rose-500 text-white",
      pill: "bg-rose-500/15 border-rose-400/40 text-rose-200",
    },
  }[settings.accentColor] || {
    text: "text-amber-300",
    bg: "bg-amber-400",
    border: "border-amber-400/50",
    glow: "shadow-amber-500/20",
    badge: "bg-amber-400 text-stone-950",
    pill: "bg-amber-400/15 border-amber-400/40 text-amber-200",
  };

  return (
    <div className="bg-stone-900/90 border border-stone-800 rounded-2xl p-4 sm:p-6 shadow-xl flex flex-col gap-4">
      {/* Top View Mode Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-800/80 pb-3">
        <div className="flex items-center gap-1 bg-stone-950 p-1 rounded-xl border border-stone-800">
          <button
            onClick={() => setViewMode("creative")}
            className={`text-xs px-3 py-1.5 rounded-lg font-medium transition-all flex items-center gap-1.5 ${
              viewMode === "creative"
                ? "bg-amber-500 text-stone-950 font-bold shadow-sm"
                : "text-stone-400 hover:text-stone-200 hover:bg-stone-900"
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Full Ad Creative</span>
          </button>

          <button
            onClick={() => setViewMode("raw_visual")}
            className={`text-xs px-3 py-1.5 rounded-lg font-medium transition-all flex items-center gap-1.5 ${
              viewMode === "raw_visual"
                ? "bg-amber-500 text-stone-950 font-bold shadow-sm"
                : "text-stone-400 hover:text-stone-200 hover:bg-stone-900"
            }`}
            title="Clean generated background image with zero typography"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Raw Visual (No Text)</span>
          </button>

          <button
            onClick={() => setViewMode("split")}
            className={`text-xs px-3 py-1.5 rounded-lg font-medium transition-all flex items-center gap-1.5 ${
              viewMode === "split"
                ? "bg-amber-500 text-stone-950 font-bold shadow-sm"
                : "text-stone-400 hover:text-stone-200 hover:bg-stone-900"
            }`}
          >
            <Sliders className="w-3.5 h-3.5" />
            <span>Split View</span>
          </button>

          <button
            onClick={() => setViewMode("instagram")}
            className={`text-xs px-3 py-1.5 rounded-lg font-medium transition-all hidden sm:flex items-center gap-1.5 ${
              viewMode === "instagram"
                ? "bg-amber-500 text-stone-950 font-bold shadow-sm"
                : "text-stone-400 hover:text-stone-200 hover:bg-stone-900"
            }`}
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span>Feed Mockup</span>
          </button>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={handleCopyClipboard}
            className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-200 border border-stone-700 transition-colors"
            title="Copy 1080x1350 image directly to clipboard"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? "Copied!" : "Copy Image"}</span>
          </button>

          <button
            onClick={handleDownload}
            disabled={isExporting}
            className="flex items-center gap-1.5 text-xs font-bold px-3.5 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 shadow-sm active:scale-95 transition-all"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{isExporting ? "Rendering..." : "Download 1080×1350"}</span>
          </button>
        </div>
      </div>

      {/* Main 4:5 Interactive Canvas Viewport */}
      <div className="flex justify-center items-center py-2">
        <div
          ref={containerRef}
          className={`relative w-full max-w-[440px] aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl border border-stone-800 bg-stone-950 transition-all ${
            viewMode === "instagram" ? "ring-8 ring-stone-900 shadow-amber-500/10" : ""
          }`}
        >
          {/* Background Image */}
          <img
            src={imageUrl}
            alt="PropPost AI Generated Real Estate Background"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover select-none pointer-events-none"
          />

          {/* Raw Visual Mode Overlay Note */}
          {viewMode === "raw_visual" && (
            <div className="absolute top-4 left-4 right-4 flex items-center justify-between p-2 rounded-xl bg-stone-950/80 backdrop-blur-md border border-stone-800 text-xs text-stone-200">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Zero Generated Text Rule</span>
              </span>
              <span className="text-[11px] text-amber-400 font-semibold">Clean Safe Margins</span>
            </div>
          )}

          {/* Split Mode Slider Layer */}
          {viewMode === "split" && (
            <div
              className="absolute inset-y-0 right-0 overflow-hidden border-l-2 border-amber-400 bg-stone-950/20 backdrop-blur-[1px]"
              style={{ width: `${100 - splitPos}%` }}
            >
              <div
                className="absolute inset-0 w-full h-full"
                style={{ width: "440px", right: 0, left: "auto" }}
              >
                {/* Content shown on split side */}
              </div>
            </div>
          )}

          {/* Split Slider Handle */}
          {viewMode === "split" && (
            <input
              type="range"
              min="0"
              max="100"
              value={splitPos}
              onChange={(e) => setSplitPos(Number(e.target.value))}
              className="absolute inset-x-0 bottom-6 w-3/4 mx-auto z-30 accent-amber-400 cursor-ew-resize opacity-90 hover:opacity-100"
            />
          )}

          {/* Creative Ad Overlay Layers (when in creative mode or right side of split) */}
          {(viewMode === "creative" || viewMode === "instagram" || (viewMode === "split" && splitPos < 95)) && (
            <div className="absolute inset-0 flex flex-col justify-between p-5 select-none pointer-events-none">
              {/* Dynamic Template Overlays */}
              {settings.templateId === "empire_luxury" && (
                <>
                  {/* Top Scrim */}
                  <div
                    className="absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-stone-950/90 via-stone-950/50 to-transparent pointer-events-none"
                    style={{ opacity: settings.scrimOpacity }}
                  />

                  {/* Bottom Scrim */}
                  <div
                    className="absolute inset-x-0 bottom-0 h-80 bg-gradient-to-t from-stone-950 via-stone-950/85 to-transparent pointer-events-none"
                    style={{ opacity: settings.scrimOpacity * 1.15 }}
                  />

                  {/* Top Bar: Exclusive Tag & Price */}
                  <div className="relative z-10 flex items-start justify-between">
                    <div className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-amber-400 text-stone-950 font-bold text-xs tracking-wider shadow-md">
                      <Award className="w-3.5 h-3.5" />
                      <span>EXCLUSIVE</span>
                    </div>

                    <div className="px-4 py-1.5 rounded-xl bg-stone-950/85 backdrop-blur-md border border-amber-400/60 shadow-lg text-right">
                      <div className="text-[10px] text-amber-300/80 uppercase font-semibold tracking-widest">
                        OFFERED AT
                      </div>
                      <div className="font-serif font-bold text-lg sm:text-xl text-amber-300 leading-tight">
                        {settings.priceDisplay || propertyData.price}
                      </div>
                    </div>
                  </div>

                  {/* Bottom Content Area */}
                  <div className="relative z-10 space-y-3 pt-4">
                    {/* Eyebrow Property Type */}
                    <div className="text-xs font-bold uppercase tracking-widest text-amber-400">
                      {propertyData.propertyType || "LUXURY PROPERTY"}
                    </div>

                    {/* Main Headline */}
                    <h1 className="font-serif font-bold text-2xl sm:text-3xl text-white leading-tight drop-shadow-md">
                      {settings.headline || "The Pinnacle of Modern Living"}
                    </h1>

                    {/* Location */}
                    <div className="text-xs sm:text-sm font-medium text-stone-300 flex items-center gap-1">
                      <span className="text-amber-400">📍</span>
                      <span>{propertyData.location || "Beverly Hills, California"}</span>
                    </div>

                    {/* Highlights Pills */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {activeHighlights.map((h, i) => (
                        <div
                          key={i}
                          className="px-2.5 py-1 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white text-[11px] font-semibold flex items-center gap-1"
                        >
                          <span className="text-amber-400">✓</span>
                          <span>{h}</span>
                        </div>
                      ))}
                    </div>

                    {/* Agent Footer Strip */}
                    <div className="pt-2 border-t border-white/15 flex items-center justify-between text-xs">
                      <div>
                        <div className="font-bold text-white text-xs">
                          {settings.agentInfo.name || "Alexander Vance"}
                        </div>
                        <div className="text-[11px] text-stone-400">
                          {settings.agentInfo.agency || "Luxe Properties"} • {settings.agentInfo.phone || "+1 (555) 382-9011"}
                        </div>
                      </div>

                      {settings.showWatermark && (
                        <div className="text-right">
                          <div className="font-bold text-amber-400 text-xs tracking-tight">
                            {settings.watermarkText || "PropPost AI"}
                          </div>
                          <div className="text-[9px] text-stone-500 uppercase tracking-wider">
                            Verified Creative
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </>
              )}

              {settings.templateId === "modern_minimalist" && (
                <>
                  {/* Bottom Gradient */}
                  <div
                    className="absolute inset-x-0 bottom-0 h-96 bg-gradient-to-t from-stone-950 via-stone-950/80 to-transparent pointer-events-none"
                    style={{ opacity: settings.scrimOpacity }}
                  />

                  {/* Top Floating Badges */}
                  <div className="relative z-10 flex items-center justify-between">
                    <div className="px-3 py-1.5 rounded-full bg-stone-950/80 backdrop-blur-md border border-stone-700 text-stone-200 text-xs font-semibold flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                      <span>NEW LISTING</span>
                    </div>

                    <div className={`px-3.5 py-1.5 rounded-xl ${accentTheme.badge} font-bold text-sm shadow-lg`}>
                      {settings.priceDisplay || propertyData.price}
                    </div>
                  </div>

                  {/* Bottom Floating Frosted Card */}
                  <div className="relative z-10 p-4 rounded-2xl bg-stone-900/90 backdrop-blur-md border border-stone-700/80 shadow-2xl space-y-2.5">
                    <div>
                      <h1 className="font-sans font-extrabold text-xl sm:text-2xl text-white leading-tight">
                        {settings.headline || "Urban Luxury Redefined"}
                      </h1>
                      <p className="text-xs text-stone-400 font-medium flex items-center gap-1 pt-0.5">
                        <span className="text-amber-400">📍</span>
                        <span>{propertyData.location}</span>
                      </p>
                    </div>

                    {/* Feature Grid */}
                    <div className="grid grid-cols-2 gap-1.5 pt-1">
                      {activeHighlights.map((h, i) => (
                        <div
                          key={i}
                          className="px-2 py-1 rounded-lg bg-stone-800/80 border border-stone-700/60 text-stone-200 text-[10px] font-medium flex items-center gap-1.5 truncate"
                        >
                          <span className={accentTheme.text}>✦</span>
                          <span className="truncate">{h}</span>
                        </div>
                      ))}
                    </div>

                    {/* Agent Strip */}
                    <div className="pt-2 border-t border-stone-800 flex items-center justify-between text-[11px]">
                      <span className="font-semibold text-stone-200 truncate">
                        {settings.agentInfo.name} • {settings.agentInfo.phone}
                      </span>
                      <span className="text-amber-400 font-bold text-[10px] uppercase">
                        PropPost AI
                      </span>
                    </div>
                  </div>
                </>
              )}

              {settings.templateId === "bold_editorial" && (
                <>
                  {/* Top Editorial Banner */}
                  <div
                    className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-stone-950 via-stone-950/70 to-transparent"
                    style={{ opacity: settings.scrimOpacity }}
                  />

                  {/* Bottom Scrim */}
                  <div
                    className="absolute inset-x-0 bottom-0 h-80 bg-gradient-to-t from-stone-950 via-stone-950/90 to-transparent"
                    style={{ opacity: settings.scrimOpacity }}
                  />

                  {/* Top Headline Card */}
                  <div className="relative z-10 p-3 rounded-xl bg-stone-950/85 backdrop-blur-md border border-stone-800 shadow-xl flex items-center justify-between">
                    <div>
                      <div className="text-[10px] font-extrabold uppercase tracking-widest text-amber-400">
                        {propertyData.propertyType}
                      </div>
                      <div className="text-xs font-semibold text-stone-300">
                        📍 {propertyData.location}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-base text-amber-300 font-serif">
                        {settings.priceDisplay || propertyData.price}
                      </div>
                    </div>
                  </div>

                  {/* Bottom Editorial Content */}
                  <div className="relative z-10 space-y-2.5">
                    <h1 className="font-serif font-black text-2xl sm:text-3xl text-white uppercase tracking-tight leading-none drop-shadow-lg">
                      {settings.headline || "Elevated Sky Living"}
                    </h1>
                    <p className="text-xs text-amber-200/90 font-medium">
                      {settings.tagline || "Unrivaled Panoramic Views & Modern Architecture"}
                    </p>

                    {/* Highlights Badges */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {activeHighlights.map((h, i) => (
                        <div
                          key={i}
                          className="px-2.5 py-1 rounded-md bg-stone-950/80 border border-amber-400/40 text-amber-200 text-[11px] font-semibold"
                        >
                          ✦ {h}
                        </div>
                      ))}
                    </div>

                    {/* Footer */}
                    <div className="pt-2 border-t border-white/10 flex items-center justify-between text-xs text-stone-300">
                      <span>{settings.agentInfo.name} ({settings.agentInfo.agency})</span>
                      <span className="font-bold text-amber-400">📞 {settings.agentInfo.phone}</span>
                    </div>
                  </div>
                </>
              )}

              {settings.templateId === "golden_hour" && (
                <>
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/40 to-transparent"
                    style={{ opacity: settings.scrimOpacity }}
                  />

                  {/* Top Bar */}
                  <div className="relative z-10 flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full bg-amber-500/20 border border-amber-500/60 text-amber-300 text-xs font-bold">
                      FEATURED SANCTUARY
                    </span>
                    <span className="font-serif font-bold text-lg text-amber-300 drop-shadow-md">
                      {settings.priceDisplay || propertyData.price}
                    </span>
                  </div>

                  {/* Center/Bottom Warm Layout */}
                  <div className="relative z-10 space-y-2 text-center">
                    <div className="text-[11px] font-bold tracking-widest text-amber-400 uppercase">
                      {propertyData.propertyType}
                    </div>
                    <h1 className="font-serif font-bold text-2xl sm:text-3xl text-white drop-shadow-md">
                      {settings.headline || "Serenity in the Valley"}
                    </h1>
                    <div className="text-xs text-stone-300 font-medium">
                      📍 {propertyData.location}
                    </div>

                    <div className="flex justify-center flex-wrap gap-1.5 pt-2">
                      {activeHighlights.map((h, i) => (
                        <div
                          key={i}
                          className="px-2.5 py-1 rounded-full bg-stone-950/70 border border-amber-400/30 text-stone-100 text-[11px]"
                        >
                          {h}
                        </div>
                      ))}
                    </div>

                    <div className="pt-2 text-[11px] text-stone-400 border-t border-stone-800/80">
                      Inquiries: {settings.agentInfo.name} • {settings.agentInfo.phone}
                    </div>
                  </div>
                </>
              )}

              {settings.templateId === "nordic_glass" && (
                <>
                  <div
                    className="absolute inset-x-0 bottom-0 h-72 bg-gradient-to-t from-stone-950 via-stone-950/90 to-transparent"
                    style={{ opacity: settings.scrimOpacity }}
                  />

                  {/* Top Price Card */}
                  <div className="relative z-10 flex justify-end">
                    <div className="px-4 py-2 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 text-white font-mono font-bold text-base shadow-xl">
                      {settings.priceDisplay || propertyData.price}
                    </div>
                  </div>

                  {/* Bottom Minimalist Block */}
                  <div className="relative z-10 space-y-2">
                    <div className="text-xs text-stone-400 uppercase tracking-widest">
                      {propertyData.propertyType} • {propertyData.location}
                    </div>
                    <h1 className="font-sans font-bold text-2xl text-white tracking-tight">
                      {settings.headline || "Prime Commercial Asset"}
                    </h1>
                    <div className="flex flex-wrap gap-1.5">
                      {activeHighlights.map((h, i) => (
                        <span
                          key={i}
                          className="px-2 py-0.5 rounded bg-white/10 text-white text-[10px] font-medium"
                        >
                          {h}
                        </span>
                      ))}
                    </div>
                    <div className="text-[11px] text-stone-400 pt-1">
                      {settings.agentInfo.agency} | {settings.agentInfo.phone}
                    </div>
                  </div>
                </>
              )}

              {settings.templateId === "social_story" && (
                <>
                  <div
                    className="absolute inset-0 bg-gradient-to-b from-stone-950/80 via-transparent to-stone-950/95"
                    style={{ opacity: settings.scrimOpacity }}
                  />

                  {/* Top Hook Bubble */}
                  <div className="relative z-10 space-y-1">
                    <div className="inline-block px-3 py-1 rounded-full bg-red-600 text-white text-[11px] font-extrabold uppercase tracking-wider animate-bounce">
                      JUST LISTED 🔥
                    </div>
                    <h1 className="font-sans font-black text-2xl text-white drop-shadow-md">
                      {settings.headline || "Oceanfront Masterpiece"}
                    </h1>
                  </div>

                  {/* Bottom Price & Highlights */}
                  <div className="relative z-10 space-y-2 bg-stone-950/80 backdrop-blur-md p-3.5 rounded-2xl border border-stone-800">
                    <div className="flex items-center justify-between">
                      <div className="text-xs text-stone-300 font-semibold">
                        📍 {propertyData.location}
                      </div>
                      <div className="text-amber-400 font-extrabold text-lg">
                        {settings.priceDisplay || propertyData.price}
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1">
                      {activeHighlights.map((h, i) => (
                        <span
                          key={i}
                          className="px-2 py-0.5 rounded-md bg-stone-800 text-stone-200 text-[10px]"
                        >
                          ✓ {h}
                        </span>
                      ))}
                    </div>

                    <div className="text-[10px] text-center text-stone-400 font-medium">
                      DM or Call {settings.agentInfo.phone} for Walkthrough Video
                    </div>
                  </div>
                </>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Quick Settings Bar below preview */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-stone-800/80 text-xs text-stone-400">
        <div className="flex items-center gap-2">
          <span>Template: <strong className="text-stone-200 capitalize">{settings.templateId.replace("_", " ")}</strong></span>
          <span>•</span>
          <span>Aspect Ratio: <strong className="text-amber-400">4:5 (1080×1350)</strong></span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onOpenCustomizer}
            className="text-amber-400 hover:text-amber-300 font-semibold flex items-center gap-1"
          >
            <Sliders className="w-3.5 h-3.5" />
            <span>Customize Ad Layout</span>
          </button>
        </div>
      </div>
    </div>
  );
};
