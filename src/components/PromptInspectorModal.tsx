import React from "react";
import { X, ShieldAlert, CheckCircle2, Copy, Check, Eye, Wand2 } from "lucide-react";
import { PropertyData } from "../types";

interface PromptInspectorModalProps {
  isOpen: boolean;
  onClose: () => void;
  propertyData: PropertyData;
}

export const PromptInspectorModal: React.FC<PromptInspectorModalProps> = ({
  isOpen,
  onClose,
  propertyData,
}) => {
  const [copied, setCopied] = React.useState(false);

  if (!isOpen) return null;

  const constructedPrompt = `Photorealistic, premium real-estate marketing visual background for an advertisement.
Architectural Subject: ${propertyData.propertyType || "Luxury Property"} (${propertyData.architecturalStyle || "contemporary luxury architectural style"}).
Location & Environment context: ${propertyData.location || "Prime location"} (realistic regional context, roads, landscaping, clean sky).
Price positioning: ${propertyData.price || "High-value"} (sophisticated materials, refined architectural execution, high-end editorial photography style).
Key architectural highlights: ${propertyData.highlights.join(", ") || "Spacious frontage, landscaped grounds, large glass windows"}.
Lighting & Atmosphere: ${propertyData.lighting || "warm golden hour lighting with soft natural shadows"}, natural dynamic range, realistic reflections and shadows.

Composition requirements:
- Vertical 4:5 social media advertisement framing (1080x1350).
- Centered architectural subject within safe margins, no clipped roofs or cut-off facades.
- Generous clean negative space at the upper sky and lower foreground specifically reserved for graphic text overlays and branding.
- Clean composition with balanced visual hierarchy where the property is the clear hero.
- Physical architectural plausibility: realistic windows, straight clean walls, plausible structure, natural landscaping.
- ABSOLUTELY NO TEXT, NO LETTERS, NO NUMBERS, NO WATERMARKS, NO LOGOS, NO SIGNAGE, NO FAKE CAPTIONS, NO OVERLAY GRAPHICS.`;

  const negativePrompt = `text, words, letters, typography, logo, watermark, signage, phone numbers, price text, address text, captions, labels, banner, distorted architecture, malformed buildings, impossible perspective, duplicate windows, duplicate doors, floating objects, warped walls, unrealistic shadows, cartoon, illustration, anime, low resolution, blurry image, excessive HDR, oversaturation, fantasy architecture, futuristic sci-fi architecture, fake landmarks, random people, distorted people, distorted cars, cluttered composition, excessive objects, artificial-looking vegetation.`;

  const handleCopy = () => {
    navigator.clipboard.writeText(`${constructedPrompt}\n\nNegative Prompt:\n${negativePrompt}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in">
      <div className="bg-stone-900 border border-stone-800 rounded-2xl w-full max-w-2xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-stone-800 flex items-center justify-between bg-stone-950/60">
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-amber-500/15 border border-amber-500/30 text-amber-400">
              <Wand2 className="w-4 h-4" />
            </span>
            <div>
              <h3 className="font-serif font-bold text-base text-stone-100">
                PropPost AI Prompt Engine Rules
              </h3>
              <p className="text-xs text-stone-400">
                How user property data maps directly to the architectural visual generation
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-stone-400 hover:text-stone-100 hover:bg-stone-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-4 text-xs">
          {/* Rules Badges */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <div className="p-2.5 rounded-xl bg-stone-950 border border-stone-800 flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <strong className="text-stone-200 block text-xs">Zero Text Rule</strong>
                <p className="text-[11px] text-stone-400">
                  Strictly no rendered letters, phone numbers, prices, or signage inside visual.
                </p>
              </div>
            </div>

            <div className="p-2.5 rounded-xl bg-stone-950 border border-stone-800 flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <strong className="text-stone-200 block text-xs">4:5 Vertical Composition</strong>
                <p className="text-[11px] text-stone-400">
                  Optimized for Instagram, WhatsApp, Facebook, LinkedIn ad feeds (1080×1350).
                </p>
              </div>
            </div>

            <div className="p-2.5 rounded-xl bg-stone-950 border border-stone-800 flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <strong className="text-stone-200 block text-xs">Negative Space Reservation</strong>
                <p className="text-[11px] text-stone-400">
                  Leaves clean upper sky and foreground for overlay typography and branding.
                </p>
              </div>
            </div>

            <div className="p-2.5 rounded-xl bg-stone-950 border border-stone-800 flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <strong className="text-stone-200 block text-xs">Architectural Realism</strong>
                <p className="text-[11px] text-stone-400">
                  Physically plausible structure, realistic reflections, natural dynamic range.
                </p>
              </div>
            </div>
          </div>

          {/* Formulated Visual Prompt */}
          <div className="space-y-1.5">
            <label className="font-semibold text-stone-300 flex items-center justify-between">
              <span>Formulated Engine Prompt</span>
              <button
                onClick={handleCopy}
                className="text-[11px] text-amber-400 hover:underline flex items-center gap-1"
              >
                {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                <span>{copied ? "Copied!" : "Copy Full Prompt"}</span>
              </button>
            </label>
            <pre className="bg-stone-950 border border-stone-800 rounded-xl p-3 text-[11px] text-stone-300 font-mono whitespace-pre-wrap leading-relaxed">
              {constructedPrompt}
            </pre>
          </div>

          {/* Negative Prompt */}
          <div className="space-y-1.5">
            <label className="font-semibold text-stone-300 flex items-center gap-1 text-red-400">
              <ShieldAlert className="w-3.5 h-3.5" />
              <span>Negative Prompt Filter</span>
            </label>
            <div className="bg-stone-950 border border-red-950/40 rounded-xl p-3 text-[11px] text-stone-400 font-mono leading-relaxed">
              {negativePrompt}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-stone-800 bg-stone-950/60 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 text-xs font-bold transition-all"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
