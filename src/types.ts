export interface PropertyData {
  propertyType: string;
  location: string;
  price: string;
  highlights: string[];
  rawHighlights: string;
  lighting: string;
  architecturalStyle: string;
}

export type TemplateId =
  | "empire_luxury"
  | "modern_minimalist"
  | "bold_editorial"
  | "golden_hour"
  | "nordic_glass"
  | "social_story";

export type AccentColor = "gold" | "sapphire" | "emerald" | "amber" | "platinum" | "rose";

export interface AgentInfo {
  name: string;
  agency: string;
  phone: string;
  email: string;
  reraLicense: string;
}

export interface CreativeSettings {
  templateId: TemplateId;
  headline: string;
  tagline: string;
  priceDisplay: string;
  selectedHighlights: string[];
  accentColor: AccentColor;
  scrimOpacity: number; // 0.1 to 0.9
  showWatermark: boolean;
  watermarkText: string;
  agentInfo: AgentInfo;
  badgeStyle: "pill" | "card" | "minimal";
  fontSizeScale: "compact" | "normal" | "large";
}

export interface GeneratedCopy {
  headlines: string[];
  taglines: string[];
  instagramPost: string;
  whatsappMessage: string;
  linkedInPost: string;
  hashtags: string[];
}

export interface PropertyPreset {
  id: string;
  name: string;
  category: string;
  propertyType: string;
  location: string;
  price: string;
  highlights: string[];
  lighting: string;
  architecturalStyle: string;
  imageFallback: string;
  headline: string;
  tagline: string;
  recommendedTemplate: TemplateId;
}
