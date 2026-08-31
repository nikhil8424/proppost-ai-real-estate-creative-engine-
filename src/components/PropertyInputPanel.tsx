import React, { useState } from "react";
import {
  Building2,
  MapPin,
  DollarSign,
  Sparkles,
  Tag,
  SunMedium,
  Palette,
  Plus,
  X,
  Wand2,
  RefreshCw,
  Sliders,
  Check
} from "lucide-react";
import { PropertyData, PropertyPreset } from "../types";
import { HIGHLIGHT_SUGGESTIONS, LIGHTING_OPTIONS, STYLE_OPTIONS, PROPERTY_PRESETS } from "../data/presets";

interface PropertyInputPanelProps {
  propertyData: PropertyData;
  onChange: (data: PropertyData) => void;
  onGenerate: () => void;
  isGenerating: boolean;
  onSelectPreset: (preset: PropertyPreset) => void;
  activePresetId?: string;
  onOpenPromptInspector: () => void;
}

export const PropertyInputPanel: React.FC<PropertyInputPanelProps> = ({
  propertyData,
  onChange,
  onGenerate,
  isGenerating,
  onSelectPreset,
  activePresetId,
  onOpenPromptInspector,
}) => {
  const [customHighlight, setCustomHighlight] = useState("");
  const [showAdvanced, setShowAdvanced] = useState(false);

  const handlePropertyTypeChange = (type: string) => {
    onChange({ ...propertyData, propertyType: type });
  };

  const handleLocationChange = (loc: string) => {
    onChange({ ...propertyData, location: loc });
  };

  const handlePriceChange = (price: string) => {
    onChange({ ...propertyData, price: price });
  };

  const toggleHighlight = (tag: string) => {
    const exists = propertyData.highlights.includes(tag);
    let updated: string[];
    if (exists) {
      updated = propertyData.highlights.filter((t) => t !== tag);
    } else {
      updated = [...propertyData.highlights, tag];
    }
    onChange({
      ...propertyData,
      highlights: updated,
      rawHighlights: updated.join(", "),
    });
  };

  const addCustomHighlight = () => {
    if (!customHighlight.trim()) return;
    const tag = customHighlight.trim();
    if (!propertyData.highlights.includes(tag)) {
      const updated = [...propertyData.highlights, tag];
      onChange({
        ...propertyData,
        highlights: updated,
        rawHighlights: updated.join(", "),
      });
    }
    setCustomHighlight("");
  };

  return (
    <div className="bg-stone-900/90 border border-stone-800 rounded-2xl p-5 sm:p-6 shadow-xl flex flex-col gap-6">
      {/* Header & Preset Switcher */}
      <div>
        <div className="flex items-center justify-between gap-2 mb-2">
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-400">
              <Building2 className="w-4 h-4" />
            </span>
            <h2 className="font-serif font-bold text-base text-stone-100">
              Property Specification
            </h2>
          </div>
          <span className="text-[11px] font-semibold uppercase tracking-wider text-amber-400/90 bg-amber-400/10 px-2 py-0.5 rounded-full border border-amber-400/20">
            Engine Inputs
          </span>
        </div>
        <p className="text-xs text-stone-400">
          Provide the 4 core property inputs to formulate a photorealistic 4:5 visual foundation with dedicated negative space for text.
        </p>
      </div>

      {/* Preset Quick Loader Grid */}
      <div className="space-y-2">
        <label className="text-xs font-semibold text-stone-300 flex items-center justify-between">
          <span>Quick Demo Presets:</span>
          <span className="text-[11px] text-stone-500 font-normal">Click to prefill</span>
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {PROPERTY_PRESETS.map((p) => {
            const isSelected = activePresetId === p.id;
            return (
              <button
                key={p.id}
                onClick={() => onSelectPreset(p)}
                className={`text-left p-2 rounded-xl border text-xs transition-all flex flex-col gap-0.5 ${
                  isSelected
                    ? "border-amber-500 bg-amber-500/10 text-amber-200 ring-1 ring-amber-500/40"
                    : "border-stone-800 bg-stone-950/60 text-stone-300 hover:border-stone-700 hover:bg-stone-800/50"
                }`}
              >
                <div className="font-semibold truncate text-[11px] flex items-center justify-between">
                  <span>{p.category}</span>
                  {isSelected && <Check className="w-3 h-3 text-amber-400" />}
                </div>
                <div className="text-[10px] text-stone-400 truncate">{p.location.split(",")[0]} • {p.price}</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Form Fields: 4 Main Inputs */}
      <div className="space-y-4">
        {/* 1. Property & Type */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-stone-300 flex items-center gap-1.5">
            <Building2 className="w-3.5 h-3.5 text-amber-400" />
            <span>1. Property & Type</span>
            <span className="text-red-400 text-xs">*</span>
          </label>
          <input
            type="text"
            value={propertyData.propertyType}
            onChange={(e) => handlePropertyTypeChange(e.target.value)}
            placeholder="e.g. 4 BHK Luxury Villa, Sky Penthouse, 3 BHK Apartment..."
            className="w-full bg-stone-950/90 border border-stone-800 focus:border-amber-500 focus:ring-1 focus:ring-amber-500 rounded-xl px-3.5 py-2.5 text-sm text-stone-100 placeholder-stone-600 outline-none transition-colors"
          />
          {/* Quick Property Type Chips */}
          <div className="flex flex-wrap gap-1.5 pt-1">
            {["4 BHK Luxury Villa", "Sky Penthouse", "3 BHK Apartment", "Modern Farmhouse", "Commercial Office", "Retail Storefront"].map(
              (item) => (
                <button
                  key={item}
                  onClick={() => handlePropertyTypeChange(item)}
                  className={`text-[11px] px-2 py-0.5 rounded-md border transition-colors ${
                    propertyData.propertyType === item
                      ? "bg-amber-400/20 border-amber-400 text-amber-300"
                      : "bg-stone-950 border-stone-800 text-stone-400 hover:text-stone-200 hover:border-stone-700"
                  }`}
                >
                  {item}
                </button>
              )
            )}
          </div>
        </div>

        {/* 2. Location */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-stone-300 flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-amber-400" />
            <span>2. Location</span>
            <span className="text-red-400 text-xs">*</span>
          </label>
          <input
            type="text"
            value={propertyData.location}
            onChange={(e) => handleLocationChange(e.target.value)}
            placeholder="e.g. Beverly Hills, CA / Bandra West, Mumbai / Dubai Marina..."
            className="w-full bg-stone-950/90 border border-stone-800 focus:border-amber-500 focus:ring-1 focus:ring-amber-500 rounded-xl px-3.5 py-2.5 text-sm text-stone-100 placeholder-stone-600 outline-none transition-colors"
          />
          {/* Quick Location Chips */}
          <div className="flex flex-wrap gap-1.5 pt-1">
            {["Beverly Hills, CA", "Dubai Marina", "Bandra West, Mumbai", "Miami Beach, FL", "Aspen, CO", "Manhattan, NY"].map(
              (loc) => (
                <button
                  key={loc}
                  onClick={() => handleLocationChange(loc)}
                  className={`text-[11px] px-2 py-0.5 rounded-md border transition-colors ${
                    propertyData.location === loc
                      ? "bg-amber-400/20 border-amber-400 text-amber-300"
                      : "bg-stone-950 border-stone-800 text-stone-400 hover:text-stone-200 hover:border-stone-700"
                  }`}
                >
                  {loc}
                </button>
              )
            )}
          </div>
        </div>

        {/* 3. Price */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-stone-300 flex items-center gap-1.5">
            <DollarSign className="w-3.5 h-3.5 text-amber-400" />
            <span>3. Price</span>
            <span className="text-stone-500 text-[11px] font-normal">(Informs marketing positioning & visual grandeur)</span>
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              value={propertyData.price}
              onChange={(e) => handlePriceChange(e.target.value)}
              placeholder="e.g. $4,850,000 / ₹6.25 Cr / AED 18,500,000"
              className="flex-1 bg-stone-950/90 border border-stone-800 focus:border-amber-500 focus:ring-1 focus:ring-amber-500 rounded-xl px-3.5 py-2.5 text-sm text-stone-100 placeholder-stone-600 outline-none transition-colors"
            />
            <div className="flex gap-1">
              {["$4.8M", "₹6.2 Cr", "AED 18M", "€3.5M"].map((pQuick) => (
                <button
                  key={pQuick}
                  type="button"
                  onClick={() => handlePriceChange(pQuick)}
                  className="px-2 py-1 text-[11px] rounded-lg bg-stone-950 border border-stone-800 text-stone-400 hover:text-stone-200 hover:border-stone-700"
                >
                  {pQuick}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 4. Highlights */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-xs font-semibold text-stone-300 flex items-center gap-1.5">
              <Tag className="w-3.5 h-3.5 text-amber-400" />
              <span>4. Key Highlights</span>
              <span className="text-amber-400/80 text-[11px]">({propertyData.highlights.length} selected)</span>
            </label>
            <button
              onClick={onOpenPromptInspector}
              className="text-[11px] text-amber-400 hover:underline flex items-center gap-1 font-medium"
            >
              <Wand2 className="w-3 h-3" />
              Prompt Rules
            </button>
          </div>

          {/* Tag Selection Bank */}
          <div className="flex flex-wrap gap-1.5 p-2 rounded-xl bg-stone-950/60 border border-stone-800/80 max-h-36 overflow-y-auto">
            {HIGHLIGHT_SUGGESTIONS.map((tag) => {
              const isSelected = propertyData.highlights.includes(tag);
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => toggleHighlight(tag)}
                  className={`text-xs px-2.5 py-1 rounded-lg border transition-all flex items-center gap-1 ${
                    isSelected
                      ? "bg-amber-500/20 border-amber-500/80 text-amber-200 font-medium"
                      : "bg-stone-900/80 border-stone-800 text-stone-400 hover:text-stone-200 hover:border-stone-700"
                  }`}
                >
                  {isSelected && <Check className="w-3 h-3 text-amber-400" />}
                  <span>{tag}</span>
                </button>
              );
            })}
          </div>

          {/* Add Custom Highlight Input */}
          <div className="flex gap-2">
            <input
              type="text"
              value={customHighlight}
              onChange={(e) => setCustomHighlight(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  addCustomHighlight();
                }
              }}
              placeholder="Add custom highlight (e.g. Italian Kitchen, Sea Facing...)"
              className="flex-1 bg-stone-950/90 border border-stone-800 focus:border-amber-500 focus:ring-1 focus:ring-amber-500 rounded-xl px-3 py-1.5 text-xs text-stone-100 placeholder-stone-600 outline-none"
            />
            <button
              type="button"
              onClick={addCustomHighlight}
              className="px-3 py-1.5 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs font-medium flex items-center gap-1"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add</span>
            </button>
          </div>
        </div>
      </div>

      {/* Advanced Engine Controls Accordion */}
      <div className="border-t border-stone-800/80 pt-3">
        <button
          type="button"
          onClick={() => setShowAdvanced(!showAdvanced)}
          className="w-full flex items-center justify-between text-xs font-semibold text-stone-400 hover:text-stone-200 py-1"
        >
          <span className="flex items-center gap-1.5">
            <Sliders className="w-3.5 h-3.5 text-amber-400" />
            <span>Lighting & Architectural Aesthetics</span>
          </span>
          <span className="text-[11px] text-amber-400 font-medium">
            {showAdvanced ? "Hide Controls ▲" : "Customize Lighting & Style ▼"}
          </span>
        </button>

        {showAdvanced && (
          <div className="mt-3 space-y-3 pt-2 border-t border-stone-800/50">
            {/* Lighting */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-semibold text-stone-300 flex items-center gap-1">
                <SunMedium className="w-3.5 h-3.5 text-amber-400" />
                <span>Lighting & Natural Atmosphere</span>
              </label>
              <div className="grid grid-cols-2 gap-1.5">
                {LIGHTING_OPTIONS.map((l) => (
                  <button
                    key={l.id}
                    type="button"
                    onClick={() => onChange({ ...propertyData, lighting: l.desc })}
                    className={`text-left p-2 rounded-lg border text-xs transition-colors ${
                      propertyData.lighting === l.desc
                        ? "bg-amber-500/15 border-amber-500 text-amber-200"
                        : "bg-stone-950 border-stone-800 text-stone-400 hover:border-stone-700"
                    }`}
                  >
                    <div className="font-medium text-[11px] text-stone-200">{l.label}</div>
                    <div className="text-[10px] text-stone-400 line-clamp-1">{l.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Architectural Style */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-semibold text-stone-300 flex items-center gap-1">
                <Palette className="w-3.5 h-3.5 text-amber-400" />
                <span>Architectural Style</span>
              </label>
              <div className="grid grid-cols-2 gap-1.5">
                {STYLE_OPTIONS.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => onChange({ ...propertyData, architecturalStyle: s.desc })}
                    className={`text-left p-2 rounded-lg border text-xs transition-colors ${
                      propertyData.architecturalStyle === s.desc
                        ? "bg-amber-500/15 border-amber-500 text-amber-200"
                        : "bg-stone-950 border-stone-800 text-stone-400 hover:border-stone-700"
                    }`}
                  >
                    <div className="font-medium text-[11px] text-stone-200">{s.label}</div>
                    <div className="text-[10px] text-stone-400 line-clamp-1">{s.desc}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Primary Action Button: Generate Visual */}
      <div className="space-y-2">
        <button
          onClick={onGenerate}
          disabled={isGenerating || !propertyData.propertyType || !propertyData.location}
          className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 hover:from-amber-300 hover:via-amber-400 hover:to-amber-500 text-stone-950 font-bold text-sm shadow-xl shadow-amber-500/25 active:scale-[0.99] transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed group"
        >
          {isGenerating ? (
            <>
              <RefreshCw className="w-4 h-4 animate-spin text-stone-950" />
              <span>Generating 4:5 Architectural Visual...</span>
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4 text-stone-950 group-hover:rotate-12 transition-transform" />
              <span>Generate 4:5 Marketing Visual</span>
            </>
          )}
        </button>

        <div className="flex items-center justify-between text-[11px] text-stone-400 px-1">
          <span>Target Ratio: <strong>4:5 (1080×1350)</strong></span>
          <span className="text-emerald-400 flex items-center gap-1 font-medium">
            <Check className="w-3 h-3" /> Zero Generated Text Rule Enforced
          </span>
        </div>
      </div>
    </div>
  );
};
