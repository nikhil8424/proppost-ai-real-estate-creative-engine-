import React from "react";
import {
  Palette,
  Type,
  Sliders,
  User,
  Shield,
  Layers,
  Sparkles,
  Check,
  Building,
  Tag,
  DollarSign
} from "lucide-react";
import { CreativeSettings, TemplateId, AccentColor, PropertyData } from "../types";

interface TemplateCustomizerProps {
  settings: CreativeSettings;
  onChange: (settings: CreativeSettings) => void;
  propertyData: PropertyData;
  onAutoSuggestCopy: () => void;
  isSuggesting?: boolean;
}

const TEMPLATES: { id: TemplateId; name: string; desc: string; styleBadge: string }[] = [
  {
    id: "empire_luxury",
    name: "Empire Luxury",
    desc: "Cinematic dark gradient scrim, refined serif typography, gold price badge",
    styleBadge: "Editorial Grandeur",
  },
  {
    id: "modern_minimalist",
    name: "Modern Minimalist",
    desc: "Floating frosted glass card, crisp sans-serif, 2-column feature grid",
    styleBadge: "Contemporary Clean",
  },
  {
    id: "bold_editorial",
    name: "Bold Editorial",
    desc: "High-contrast top banner, magazine title, dark badge with verified mark",
    styleBadge: "High Impact",
  },
  {
    id: "golden_hour",
    name: "Golden Hour Glow",
    desc: "Warm ambient glow, centered luxury title, radial glow badge",
    styleBadge: "Aspirational",
  },
  {
    id: "nordic_glass",
    name: "Nordic Sleek",
    desc: "Frosted glass footer drawer, minimalist geometric badge",
    styleBadge: "Architectural",
  },
  {
    id: "social_story",
    name: "Social Carousel",
    desc: "Punchy hook banner, price callout bubble, key highlights strip",
    styleBadge: "Viral Social",
  },
];

const ACCENT_OPTIONS: { id: AccentColor; name: string; hex: string; bgClass: string }[] = [
  { id: "gold", name: "Imperial Gold", hex: "#D4AF37", bgClass: "bg-amber-400" },
  { id: "sapphire", name: "Sapphire Blue", hex: "#2563EB", bgClass: "bg-blue-600" },
  { id: "emerald", name: "Emerald Luxe", hex: "#059669", bgClass: "bg-emerald-600" },
  { id: "amber", name: "Sunset Amber", hex: "#EA580C", bgClass: "bg-orange-600" },
  { id: "platinum", name: "Platinum White", hex: "#E2E8F0", bgClass: "bg-stone-200" },
  { id: "rose", name: "Rose Gold", hex: "#E11D48", bgClass: "bg-rose-600" },
];

export const TemplateCustomizer: React.FC<TemplateCustomizerProps> = ({
  settings,
  onChange,
  propertyData,
  onAutoSuggestCopy,
  isSuggesting,
}) => {
  const handleTemplateSelect = (tId: TemplateId) => {
    onChange({ ...settings, templateId: tId });
  };

  const handleAccentSelect = (acc: AccentColor) => {
    onChange({ ...settings, accentColor: acc });
  };

  return (
    <div className="bg-stone-900/90 border border-stone-800 rounded-2xl p-5 sm:p-6 shadow-xl flex flex-col gap-6">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-stone-800 pb-3">
        <div className="flex items-center gap-2">
          <span className="p-1.5 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-400">
            <Palette className="w-4 h-4" />
          </span>
          <div>
            <h2 className="font-serif font-bold text-base text-stone-100">
              Creative Studio Customizer
            </h2>
            <p className="text-xs text-stone-400">
              Customize ad templates, typography overlays, price badges & agency branding
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onAutoSuggestCopy}
          disabled={isSuggesting}
          className="text-xs font-semibold px-3 py-1.5 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 border border-amber-500/30 transition-colors flex items-center gap-1.5"
        >
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          <span>{isSuggesting ? "Generating..." : "AI Headline Magic"}</span>
        </button>
      </div>

      {/* 1. Design Template Picker */}
      <div className="space-y-2">
        <label className="text-xs font-semibold text-stone-300 flex items-center gap-1.5">
          <Layers className="w-3.5 h-3.5 text-amber-400" />
          <span>Select Marketing Ad Layout</span>
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          {TEMPLATES.map((t) => {
            const isSelected = settings.templateId === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => handleTemplateSelect(t.id)}
                className={`text-left p-3 rounded-xl border transition-all relative flex flex-col justify-between ${
                  isSelected
                    ? "border-amber-500 bg-amber-500/10 text-amber-200 ring-1 ring-amber-500/40"
                    : "border-stone-800 bg-stone-950/60 text-stone-300 hover:border-stone-700 hover:bg-stone-800/40"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-bold text-xs text-stone-100">{t.name}</span>
                    {isSelected && <Check className="w-3.5 h-3.5 text-amber-400" />}
                  </div>
                  <p className="text-[10px] text-stone-400 line-clamp-2 leading-relaxed">
                    {t.desc}
                  </p>
                </div>
                <div className="mt-2 text-[9px] font-bold uppercase tracking-wider text-amber-400/90 bg-stone-900/80 px-1.5 py-0.5 rounded w-fit border border-stone-800">
                  {t.styleBadge}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Headline & Tagline Customizer */}
      <div className="space-y-3">
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-stone-300 flex items-center gap-1.5">
            <Type className="w-3.5 h-3.5 text-amber-400" />
            <span>Ad Headline</span>
          </label>
          <input
            type="text"
            value={settings.headline}
            onChange={(e) => onChange({ ...settings, headline: e.target.value })}
            placeholder="e.g. The Pinnacle of Modern Living"
            className="w-full bg-stone-950/90 border border-stone-800 focus:border-amber-500 focus:ring-1 focus:ring-amber-500 rounded-xl px-3.5 py-2 text-sm text-stone-100 placeholder-stone-600 outline-none"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-stone-300 flex items-center gap-1.5">
              <DollarSign className="w-3.5 h-3.5 text-amber-400" />
              <span>Price Display</span>
            </label>
            <input
              type="text"
              value={settings.priceDisplay}
              onChange={(e) => onChange({ ...settings, priceDisplay: e.target.value })}
              placeholder={propertyData.price || "$4,850,000"}
              className="w-full bg-stone-950/90 border border-stone-800 focus:border-amber-500 focus:ring-1 focus:ring-amber-500 rounded-xl px-3.5 py-2 text-sm text-stone-100 placeholder-stone-600 outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-stone-300 flex items-center gap-1.5">
              <Sliders className="w-3.5 h-3.5 text-amber-400" />
              <span>Background Scrim Darkness ({Math.round(settings.scrimOpacity * 100)}%)</span>
            </label>
            <input
              type="range"
              min="0.2"
              max="0.9"
              step="0.05"
              value={settings.scrimOpacity}
              onChange={(e) => onChange({ ...settings, scrimOpacity: parseFloat(e.target.value) })}
              className="w-full h-2 bg-stone-950 rounded-lg appearance-none cursor-pointer accent-amber-400 mt-2"
            />
          </div>
        </div>
      </div>

      {/* 3. Color Accent & Branding Theme */}
      <div className="space-y-2">
        <label className="text-xs font-semibold text-stone-300 flex items-center gap-1.5">
          <Palette className="w-3.5 h-3.5 text-amber-400" />
          <span>Brand Color Accent</span>
        </label>
        <div className="flex flex-wrap gap-2">
          {ACCENT_OPTIONS.map((acc) => {
            const isSelected = settings.accentColor === acc.id;
            return (
              <button
                key={acc.id}
                type="button"
                onClick={() => handleAccentSelect(acc.id)}
                className={`px-3 py-1.5 rounded-xl border text-xs font-medium transition-all flex items-center gap-2 ${
                  isSelected
                    ? "border-stone-100 bg-stone-800 text-stone-100 ring-1 ring-stone-100"
                    : "border-stone-800 bg-stone-950/60 text-stone-400 hover:border-stone-700 hover:text-stone-200"
                }`}
              >
                <span className={`w-3 h-3 rounded-full ${acc.bgClass}`} />
                <span>{acc.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 4. Agent & Agency Profile */}
      <div className="border-t border-stone-800/80 pt-4 space-y-3">
        <div className="flex items-center gap-2 text-xs font-semibold text-stone-200">
          <User className="w-4 h-4 text-amber-400" />
          <span>Agent & Agency Information Overlay</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <div>
            <label className="text-[11px] text-stone-400 block mb-1">Agent Name</label>
            <input
              type="text"
              value={settings.agentInfo.name}
              onChange={(e) =>
                onChange({
                  ...settings,
                  agentInfo: { ...settings.agentInfo, name: e.target.value },
                })
              }
              placeholder="e.g. Alexander Vance"
              className="w-full bg-stone-950/90 border border-stone-800 focus:border-amber-500 rounded-xl px-3 py-1.5 text-xs text-stone-100 outline-none"
            />
          </div>

          <div>
            <label className="text-[11px] text-stone-400 block mb-1">Agency / Brokerage</label>
            <input
              type="text"
              value={settings.agentInfo.agency}
              onChange={(e) =>
                onChange({
                  ...settings,
                  agentInfo: { ...settings.agentInfo, agency: e.target.value },
                })
              }
              placeholder="e.g. Luxe Properties / Sotheby's"
              className="w-full bg-stone-950/90 border border-stone-800 focus:border-amber-500 rounded-xl px-3 py-1.5 text-xs text-stone-100 outline-none"
            />
          </div>

          <div>
            <label className="text-[11px] text-stone-400 block mb-1">Phone / WhatsApp</label>
            <input
              type="text"
              value={settings.agentInfo.phone}
              onChange={(e) =>
                onChange({
                  ...settings,
                  agentInfo: { ...settings.agentInfo, phone: e.target.value },
                })
              }
              placeholder="e.g. +1 (555) 382-9011"
              className="w-full bg-stone-950/90 border border-stone-800 focus:border-amber-500 rounded-xl px-3 py-1.5 text-xs text-stone-100 outline-none"
            />
          </div>

          <div>
            <label className="text-[11px] text-stone-400 block mb-1">License / RERA ID</label>
            <input
              type="text"
              value={settings.agentInfo.reraLicense}
              onChange={(e) =>
                onChange({
                  ...settings,
                  agentInfo: { ...settings.agentInfo, reraLicense: e.target.value },
                })
              }
              placeholder="e.g. RERA-PRM-2024-8841"
              className="w-full bg-stone-950/90 border border-stone-800 focus:border-amber-500 rounded-xl px-3 py-1.5 text-xs text-stone-100 outline-none"
            />
          </div>
        </div>

        {/* Watermark Toggle */}
        <div className="flex items-center justify-between pt-2 border-t border-stone-800/60 text-xs">
          <label className="flex items-center gap-2 cursor-pointer text-stone-300">
            <input
              type="checkbox"
              checked={settings.showWatermark}
              onChange={(e) => onChange({ ...settings, showWatermark: e.target.checked })}
              className="rounded bg-stone-950 border-stone-700 text-amber-500 focus:ring-amber-500"
            />
            <span>Include discrete PropPost AI Verified Brand Badge</span>
          </label>
        </div>
      </div>
    </div>
  );
};
