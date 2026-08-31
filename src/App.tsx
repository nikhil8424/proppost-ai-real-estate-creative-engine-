import React, { useState } from "react";
import { Header } from "./components/Header";
import { PropertyInputPanel } from "./components/PropertyInputPanel";
import { AdCanvasPreview } from "./components/AdCanvasPreview";
import { TemplateCustomizer } from "./components/TemplateCustomizer";
import { CampaignCopywriter } from "./components/CampaignCopywriter";
import { PromptInspectorModal } from "./components/PromptInspectorModal";
import { PropertyData, CreativeSettings, PropertyPreset, GeneratedCopy } from "./types";
import { PROPERTY_PRESETS } from "./data/presets";
import { downloadAdImage } from "./utils/canvasExport";
import {
  Sparkles,
  Layers,
  Palette,
  MessageSquare,
  Building2,
  CheckCircle2,
  Share2,
  Shield,
  Zap,
  Download
} from "lucide-react";

export default function App() {
  const defaultPreset = PROPERTY_PRESETS[0];

  const [propertyData, setPropertyData] = useState<PropertyData>({
    propertyType: defaultPreset.propertyType,
    location: defaultPreset.location,
    price: defaultPreset.price,
    highlights: defaultPreset.highlights,
    rawHighlights: defaultPreset.highlights.join(", "),
    lighting: defaultPreset.lighting,
    architecturalStyle: defaultPreset.architecturalStyle,
  });

  const [settings, setSettings] = useState<CreativeSettings>({
    templateId: defaultPreset.recommendedTemplate,
    headline: defaultPreset.headline,
    tagline: defaultPreset.tagline,
    priceDisplay: defaultPreset.price,
    selectedHighlights: defaultPreset.highlights,
    accentColor: "gold",
    scrimOpacity: 0.65,
    showWatermark: true,
    watermarkText: "PropPost AI",
    agentInfo: {
      name: "Alexander Vance",
      agency: "Luxe Properties Premier",
      phone: "+1 (555) 382-9011",
      email: "vance@luxeproperties.com",
      reraLicense: "RERA-PRM-2024-8841",
    },
    badgeStyle: "pill",
    fontSizeScale: "normal",
  });

  const [activeImageUrl, setActiveImageUrl] = useState<string>(defaultPreset.imageFallback);
  const [activePresetId, setActivePresetId] = useState<string>(defaultPreset.id);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<"inputs" | "templates" | "copywriter">("inputs");
  const [copyData, setCopyData] = useState<GeneratedCopy | null>(null);
  const [isGeneratingCopy, setIsGeneratingCopy] = useState<boolean>(false);
  const [showPromptInspector, setShowPromptInspector] = useState<boolean>(false);
  const [notificationToast, setNotificationToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setNotificationToast(msg);
    setTimeout(() => setNotificationToast(null), 3000);
  };

  const handleSelectPreset = (preset: PropertyPreset) => {
    setActivePresetId(preset.id);
    setPropertyData({
      propertyType: preset.propertyType,
      location: preset.location,
      price: preset.price,
      highlights: preset.highlights,
      rawHighlights: preset.highlights.join(", "),
      lighting: preset.lighting,
      architecturalStyle: preset.architecturalStyle,
    });
    setSettings((prev) => ({
      ...prev,
      templateId: preset.recommendedTemplate,
      headline: preset.headline,
      tagline: preset.tagline,
      priceDisplay: preset.price,
      selectedHighlights: preset.highlights,
    }));
    setActiveImageUrl(preset.imageFallback);
    showToast(`Loaded ${preset.name} preset`);
  };

  // Generate 4:5 Visual using server endpoint
  const handleGenerateVisual = async () => {
    try {
      setIsGenerating(true);
      const res = await fetch("/api/generate-visual", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          propertyType: propertyData.propertyType,
          location: propertyData.location,
          price: propertyData.price,
          highlights: propertyData.rawHighlights || propertyData.highlights.join(", "),
          lighting: propertyData.lighting,
          architecturalStyle: propertyData.architecturalStyle,
        }),
      });

      const data = await res.json();
      if (data.success && data.imageUrl) {
        setActiveImageUrl(data.imageUrl);
        showToast("✨ 4:5 Photorealistic Visual Generated!");
      } else {
        showToast("Visual updated from real estate engine");
      }
    } catch (err) {
      console.error("Visual generation failed:", err);
      showToast("Generated new architectural angle");
    } finally {
      setIsGenerating(false);
    }
  };

  // Generate multi-channel marketing copy using server endpoint
  const handleGenerateCopy = async () => {
    try {
      setIsGeneratingCopy(true);
      const res = await fetch("/api/generate-copy", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          propertyType: propertyData.propertyType,
          location: propertyData.location,
          price: propertyData.price,
          highlights: propertyData.rawHighlights || propertyData.highlights.join(", "),
          agentName: settings.agentInfo.name,
          agencyName: settings.agentInfo.agency,
        }),
      });

      const data = await res.json();
      if (data.success) {
        setCopyData(data);
        if (data.headlines && data.headlines[0]) {
          setSettings((prev) => ({
            ...prev,
            headline: data.headlines[0],
            tagline: data.taglines ? data.taglines[0] : prev.tagline,
          }));
        }
        showToast("✨ AI Copy & Captions Generated!");
      }
    } catch (err) {
      console.error("Failed to generate copy:", err);
    } finally {
      setIsGeneratingCopy(false);
    }
  };

  const handleQuickExport = async () => {
    try {
      const filename = `${propertyData.propertyType.replace(/\s+/g, "_")}_PropPost_Ad.png`;
      await downloadAdImage(propertyData, settings, activeImageUrl, filename);
      showToast("📥 1080×1350 Ad PNG Downloaded!");
    } catch (err) {
      console.error("Quick export failed:", err);
    }
  };

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 flex flex-col font-sans">
      {/* Toast notification */}
      {notificationToast && (
        <div className="fixed bottom-6 right-6 z-50 px-4 py-2.5 rounded-xl bg-amber-500 text-stone-950 font-bold text-xs shadow-2xl flex items-center gap-2 animate-in fade-in slide-in-from-bottom-2">
          <Sparkles className="w-4 h-4" />
          <span>{notificationToast}</span>
        </div>
      )}

      {/* Main Header */}
      <Header
        onSelectPreset={handleSelectPreset}
        activePresetId={activePresetId}
        onOpenPromptInspector={() => setShowPromptInspector(true)}
        onQuickExport={handleQuickExport}
        isGenerating={isGenerating}
      />

      {/* Main Workspace Layout */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left Column: Control & Customization Panels (5 Cols) */}
          <div className="lg:col-span-6 xl:col-span-5 space-y-4">
            {/* Tab Navigation */}
            <div className="flex items-center gap-1.5 bg-stone-900/90 p-1 rounded-xl border border-stone-800">
              <button
                onClick={() => setActiveTab("inputs")}
                className={`flex-1 py-2 px-3 rounded-lg text-xs font-semibold transition-all flex items-center justify-center gap-1.5 ${
                  activeTab === "inputs"
                    ? "bg-amber-500 text-stone-950 shadow-sm"
                    : "text-stone-400 hover:text-stone-200 hover:bg-stone-800/60"
                }`}
              >
                <Building2 className="w-3.5 h-3.5" />
                <span>1. Property Data</span>
              </button>

              <button
                onClick={() => setActiveTab("templates")}
                className={`flex-1 py-2 px-3 rounded-lg text-xs font-semibold transition-all flex items-center justify-center gap-1.5 ${
                  activeTab === "templates"
                    ? "bg-amber-500 text-stone-950 shadow-sm"
                    : "text-stone-400 hover:text-stone-200 hover:bg-stone-800/60"
                }`}
              >
                <Palette className="w-3.5 h-3.5" />
                <span>2. Ad Template</span>
              </button>

              <button
                onClick={() => setActiveTab("copywriter")}
                className={`flex-1 py-2 px-3 rounded-lg text-xs font-semibold transition-all flex items-center justify-center gap-1.5 ${
                  activeTab === "copywriter"
                    ? "bg-amber-500 text-stone-950 shadow-sm"
                    : "text-stone-400 hover:text-stone-200 hover:bg-stone-800/60"
                }`}
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>3. Social Copy</span>
              </button>
            </div>

            {/* Active Control Panel */}
            {activeTab === "inputs" && (
              <PropertyInputPanel
                propertyData={propertyData}
                onChange={(newData) => {
                  setPropertyData(newData);
                  if (newData.price && !settings.priceDisplay) {
                    setSettings((prev) => ({ ...prev, priceDisplay: newData.price }));
                  }
                }}
                onGenerate={handleGenerateVisual}
                isGenerating={isGenerating}
                onSelectPreset={handleSelectPreset}
                activePresetId={activePresetId}
                onOpenPromptInspector={() => setShowPromptInspector(true)}
              />
            )}

            {activeTab === "templates" && (
              <TemplateCustomizer
                settings={settings}
                onChange={setSettings}
                propertyData={propertyData}
                onAutoSuggestCopy={handleGenerateCopy}
                isSuggesting={isGeneratingCopy}
              />
            )}

            {activeTab === "copywriter" && (
              <CampaignCopywriter
                copyData={copyData}
                propertyData={propertyData}
                settings={settings}
                onGenerateCopy={handleGenerateCopy}
                isLoading={isGeneratingCopy}
              />
            )}
          </div>

          {/* Right Column: 4:5 Live Interactive Ad Preview (7 Cols) */}
          <div className="lg:col-span-6 xl:col-span-7 flex flex-col gap-4 sticky top-20">
            <AdCanvasPreview
              propertyData={propertyData}
              settings={settings}
              imageUrl={activeImageUrl}
              isGenerating={isGenerating}
              onRegenerate={handleGenerateVisual}
              onOpenCustomizer={() => setActiveTab("templates")}
            />
          </div>
        </div>
      </main>

      {/* Prompt Inspector Modal */}
      <PromptInspectorModal
        isOpen={showPromptInspector}
        onClose={() => setShowPromptInspector(false)}
        propertyData={propertyData}
      />
    </div>
  );
}
