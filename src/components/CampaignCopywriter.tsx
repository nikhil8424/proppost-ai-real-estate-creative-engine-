import React, { useState } from "react";
import {
  MessageSquare,
  Instagram,
  Share2,
  Copy,
  Check,
  Sparkles,
  Hash,
  Send,
  RefreshCw,
  FileText
} from "lucide-react";
import { GeneratedCopy, PropertyData, CreativeSettings } from "../types";

interface CampaignCopywriterProps {
  copyData: GeneratedCopy | null;
  propertyData: PropertyData;
  settings: CreativeSettings;
  onGenerateCopy: () => void;
  isLoading: boolean;
}

type CopyTab = "instagram" | "whatsapp" | "linkedin" | "hashtags";

export const CampaignCopywriter: React.FC<CampaignCopywriterProps> = ({
  copyData,
  propertyData,
  settings,
  onGenerateCopy,
  isLoading,
}) => {
  const [activeTab, setActiveTab] = useState<CopyTab>("instagram");
  const [copiedTab, setCopiedTab] = useState<string | null>(null);

  const handleCopy = async (text: string, tabName: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedTab(tabName);
      setTimeout(() => setCopiedTab(null), 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  const currentContent = {
    instagram: copyData?.instagramPost || `✨ EXCLUSIVE LISTING: ${propertyData.propertyType} in ${propertyData.location} ✨\n\nOffered at: ${settings.priceDisplay || propertyData.price}\n\n🌟 Key Highlights:\n${propertyData.highlights.map((h) => `• ${h}`).join("\n")}\n\n📩 DM or Call ${settings.agentInfo.phone} for private showings!\n\n#LuxuryRealEstate #PropPostAI`,
    whatsapp: copyData?.whatsappMessage || `*EXCLUSIVE PROPERTY LISTING*\n\n📍 *Location:* ${propertyData.location}\n🏠 *Type:* ${propertyData.propertyType}\n💵 *Price:* ${settings.priceDisplay || propertyData.price}\n\n✨ *Key Highlights:*\n${propertyData.highlights.map((h) => `✅ ${h}`).join("\n")}\n\n📞 *Contact:* ${settings.agentInfo.name} (${settings.agentInfo.phone})`,
    linkedin: copyData?.linkedInPost || `Excited to present this exceptional real estate asset in ${propertyData.location}: A premier ${propertyData.propertyType} listed at ${settings.priceDisplay || propertyData.price}.\n\nKey Highlights: ${propertyData.highlights.join(", ")}.\n\nInquiries & Private Walkthroughs: ${settings.agentInfo.name} (${settings.agentInfo.agency}).`,
    hashtags: (copyData?.hashtags || ["#LuxuryRealEstate", "#DreamHome", "#PropertyInvestment", "#ArchitectureDaily", "#RealtorLife", "#HouseHunting", "#PropPostAI"]).join(" "),
  }[activeTab];

  return (
    <div className="bg-stone-900/90 border border-stone-800 rounded-2xl p-5 sm:p-6 shadow-xl flex flex-col gap-4">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-stone-800 pb-3">
        <div className="flex items-center gap-2">
          <span className="p-1.5 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-400">
            <MessageSquare className="w-4 h-4" />
          </span>
          <div>
            <h2 className="font-serif font-bold text-base text-stone-100">
              Social Campaign Copywriter
            </h2>
            <p className="text-xs text-stone-400">
              AI-generated multi-channel captions optimized for conversions
            </p>
          </div>
        </div>

        <button
          onClick={onGenerateCopy}
          disabled={isLoading}
          className="text-xs font-semibold px-3 py-1.5 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 text-amber-300 border border-amber-500/40 transition-colors flex items-center gap-1.5"
        >
          {isLoading ? (
            <RefreshCw className="w-3.5 h-3.5 animate-spin text-amber-400" />
          ) : (
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          )}
          <span>{isLoading ? "Generating Copy..." : "Generate AI Copy"}</span>
        </button>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-1.5 bg-stone-950 p-1 rounded-xl border border-stone-800">
        <button
          onClick={() => setActiveTab("instagram")}
          className={`flex-1 py-1.5 px-2 rounded-lg text-xs font-medium transition-all flex items-center justify-center gap-1.5 ${
            activeTab === "instagram"
              ? "bg-amber-500 text-stone-950 font-bold shadow-sm"
              : "text-stone-400 hover:text-stone-200"
          }`}
        >
          <Instagram className="w-3.5 h-3.5" />
          <span>Instagram / FB</span>
        </button>

        <button
          onClick={() => setActiveTab("whatsapp")}
          className={`flex-1 py-1.5 px-2 rounded-lg text-xs font-medium transition-all flex items-center justify-center gap-1.5 ${
            activeTab === "whatsapp"
              ? "bg-amber-500 text-stone-950 font-bold shadow-sm"
              : "text-stone-400 hover:text-stone-200"
          }`}
        >
          <Send className="w-3.5 h-3.5" />
          <span>WhatsApp Broadcast</span>
        </button>

        <button
          onClick={() => setActiveTab("linkedin")}
          className={`flex-1 py-1.5 px-2 rounded-lg text-xs font-medium transition-all flex items-center justify-center gap-1.5 ${
            activeTab === "linkedin"
              ? "bg-amber-500 text-stone-950 font-bold shadow-sm"
              : "text-stone-400 hover:text-stone-200"
          }`}
        >
          <Share2 className="w-3.5 h-3.5" />
          <span>LinkedIn Post</span>
        </button>

        <button
          onClick={() => setActiveTab("hashtags")}
          className={`flex-1 py-1.5 px-2 rounded-lg text-xs font-medium transition-all flex items-center justify-center gap-1.5 ${
            activeTab === "hashtags"
              ? "bg-amber-500 text-stone-950 font-bold shadow-sm"
              : "text-stone-400 hover:text-stone-200"
          }`}
        >
          <Hash className="w-3.5 h-3.5" />
          <span>Hashtags</span>
        </button>
      </div>

      {/* Copy Output Area */}
      <div className="relative">
        <textarea
          readOnly
          value={currentContent}
          rows={7}
          className="w-full bg-stone-950 border border-stone-800 rounded-xl p-3 text-xs text-stone-200 font-sans leading-relaxed resize-none focus:outline-none"
        />

        <button
          onClick={() => handleCopy(currentContent, activeTab)}
          className="absolute bottom-3 right-3 px-3 py-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-200 border border-stone-700 text-xs font-semibold flex items-center gap-1.5 shadow-md transition-all active:scale-95"
        >
          {copiedTab === activeTab ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-400" />
              <span className="text-emerald-400">Copied!</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5 text-amber-400" />
              <span>Copy Text</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};
