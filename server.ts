import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ extended: true, limit: "50mb" }));

// Helper to initialize GoogleGenAI lazily
function getGenAI() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

// Built-in high-res architectural presets fallback library
const CURATED_PRESETS: Record<string, { url: string; title: string }> = {
  villa: {
    url: "/src/assets/images/luxury_villa_exterior_1788179912188.jpg",
    title: "Luxury Contemporary Villa",
  },
  penthouse: {
    url: "/src/assets/images/penthouse_terrace_view_1788179927044.jpg",
    title: "Sky Penthouse Terrace",
  },
  apartment: {
    url: "/src/assets/images/modern_apartment_facade_1788179941338.jpg",
    title: "Modern Residential Apartment",
  },
  commercial: {
    url: "/src/assets/images/commercial_glass_tower_1788179955624.jpg",
    title: "Commercial Corporate Glass Tower",
  },
  farmhouse: {
    url: "/src/assets/images/farmhouse_country_estate_1788179989072.jpg",
    title: "Modern Country Farmhouse Estate",
  },
  coastal: {
    url: "/src/assets/images/coastal_beachfront_mansion_1788180004274.jpg",
    title: "Oceanfront Contemporary Mansion",
  },
};

// Formulates the exact prompt adhering to the PropPost AI engine rules
function buildArchitecturalPrompt(data: {
  propertyType: string;
  location: string;
  price: string;
  highlights: string;
  lighting?: string;
  architecturalStyle?: string;
}) {
  const { propertyType, location, price, highlights, lighting, architecturalStyle } = data;

  const lightingDesc = lighting || "warm golden hour lighting with soft natural shadows";
  const styleDesc = architecturalStyle || "contemporary luxury architectural style";

  const promptText = `
Photorealistic, premium real-estate marketing visual background for an advertisement.
Architectural Subject: ${propertyType || "Luxury Property"} (${styleDesc}).
Location & Environment context: ${location || "Prime upscale location"} (realistic regional context, roads, landscaping, clean sky).
Price positioning: ${price || "High-value"} (sophisticated materials, refined architectural execution, high-end editorial photography style).
Key architectural highlights: ${highlights || "Spacious frontage, landscaped grounds, large glass windows"}.
Lighting & Atmosphere: ${lightingDesc}, natural dynamic range, realistic reflections and shadows.
Composition requirements:
- Vertical 4:5 social media advertisement framing.
- Centered architectural subject within safe margins, no clipped roofs or cut-off facades.
- Generous clean negative space at the upper sky and lower foreground specifically reserved for graphic text overlays and branding.
- Clean composition with balanced visual hierarchy where the property is the clear hero.
- Physical architectural plausibility: realistic windows, straight clean walls, plausible structure, natural landscaping.
- ABSOLUTELY NO TEXT, NO LETTERS, NO NUMBERS, NO WATERMARKS, NO LOGOS, NO SIGNAGE, NO FAKE CAPTIONS, NO OVERLAY GRAPHICS.
`.trim();

  const negativePrompt = `text, words, letters, typography, logo, watermark, signage, phone numbers, price text, address text, captions, labels, banner, distorted architecture, malformed buildings, impossible perspective, duplicate windows, duplicate doors, floating objects, warped walls, unrealistic shadows, cartoon, illustration, anime, low resolution, blurry image, excessive HDR, oversaturation, fantasy architecture, futuristic sci-fi architecture, fake landmarks, random people, distorted people, distorted cars, cluttered composition, excessive objects, artificial-looking vegetation.`;

  return { promptText, negativePrompt };
}

// Endpoint 1: Generate Visual using Gemini Image Generation
app.post("/api/generate-visual", async (req, res) => {
  try {
    const { propertyType, location, price, highlights, lighting, architecturalStyle } = req.body;
    const { promptText, negativePrompt } = buildArchitecturalPrompt({
      propertyType,
      location,
      price,
      highlights,
      lighting,
      architecturalStyle,
    });

    const ai = getGenAI();
    let generatedImageUrl = "";
    let generationSource = "gemini";
    let generationNote = "";

    if (ai) {
      // Tier 1: Attempt gemini-3.1-flash-image
      try {
        const fullPrompt = `${promptText}\n\nNegative prompt: ${negativePrompt}`;
        const response = await ai.models.generateContent({
          model: "gemini-3.1-flash-image",
          contents: {
            parts: [{ text: fullPrompt }],
          },
          config: {
            imageConfig: {
              aspectRatio: "3:4",
              imageSize: "1K",
            },
          },
        });

        if (response.candidates && response.candidates[0]?.content?.parts) {
          for (const part of response.candidates[0].content.parts) {
            if (part.inlineData && part.inlineData.data) {
              const mime = part.inlineData.mimeType || "image/png";
              generatedImageUrl = `data:${mime};base64,${part.inlineData.data}`;
              generationSource = "gemini_flash_image";
              break;
            }
          }
        }
      } catch (err1: any) {
        console.warn("Gemini 3.1 Flash Image failed, trying Flash Lite Image:", err1?.message || err1);
        
        // Tier 2: Attempt gemini-3.1-flash-lite-image
        try {
          const fullPrompt = `${promptText}\n\nNegative prompt: ${negativePrompt}`;
          const responseLite = await ai.models.generateContent({
            model: "gemini-3.1-flash-lite-image",
            contents: {
              parts: [{ text: fullPrompt }],
            },
            config: {
              imageConfig: {
                aspectRatio: "3:4",
              },
            },
          });

          if (responseLite.candidates && responseLite.candidates[0]?.content?.parts) {
            for (const part of responseLite.candidates[0].content.parts) {
              if (part.inlineData && part.inlineData.data) {
                const mime = part.inlineData.mimeType || "image/png";
                generatedImageUrl = `data:${mime};base64,${part.inlineData.data}`;
                generationSource = "gemini_lite_image";
                break;
              }
            }
          }
        } catch (err2: any) {
          console.warn("Gemini Flash Lite Image fallback triggered:", err2?.message || err2);
          generationNote = "AI quota exceeded - served high-res architectural engine visual";
        }
      }
    }

    // Tier 3: Curated Architectural Engine Fallback
    if (!generatedImageUrl) {
      generationSource = "curated_architectural_library";
      const pLower = (propertyType || "").toLowerCase();
      const hLower = (highlights || "").toLowerCase();
      const lLower = (location || "").toLowerCase();

      if (pLower.includes("penthouse") || pLower.includes("sky") || hLower.includes("skyline") || hLower.includes("rooftop")) {
        generatedImageUrl = CURATED_PRESETS.penthouse.url;
      } else if (pLower.includes("apartment") || pLower.includes("flat") || pLower.includes("condo") || (pLower.includes("bhk") && !pLower.includes("villa"))) {
        generatedImageUrl = CURATED_PRESETS.apartment.url;
      } else if (pLower.includes("commercial") || pLower.includes("office") || pLower.includes("tower") || pLower.includes("retail") || pLower.includes("headquarters")) {
        generatedImageUrl = CURATED_PRESETS.commercial.url;
      } else if (pLower.includes("farm") || pLower.includes("estate") || pLower.includes("ranch") || pLower.includes("chalet") || pLower.includes("country")) {
        generatedImageUrl = CURATED_PRESETS.farmhouse.url;
      } else if (hLower.includes("sea") || hLower.includes("beach") || hLower.includes("ocean") || lLower.includes("beach") || lLower.includes("miami") || lLower.includes("coastal")) {
        generatedImageUrl = CURATED_PRESETS.coastal.url;
      } else {
        generatedImageUrl = CURATED_PRESETS.villa.url;
      }
    }

    return res.json({
      success: true,
      imageUrl: generatedImageUrl,
      source: generationSource,
      note: generationNote,
      promptUsed: promptText,
      negativePromptUsed: negativePrompt,
    });
  } catch (error: any) {
    console.error("Error in /api/generate-visual:", error);
    return res.status(500).json({
      success: false,
      error: error.message || "Failed to generate visual",
    });
  }
});

// Helper to generate dynamic marketing copy
function generateTemplateCopy(data: {
  propertyType: string;
  location: string;
  price: string;
  highlights: string;
  agentName?: string;
  agencyName?: string;
}) {
  const { propertyType, location, price, highlights, agentName, agencyName } = data;
  const pType = propertyType || "Luxury Residence";
  const loc = location || "Prime Location";
  const pr = price || "Price on Request";
  const agName = agentName || "Alexander Vance";
  const agcName = agencyName || "Luxe Properties";
  const parsedHighlights = (highlights || "Spacious Layout, Designer Finishes, Prime Neighborhood")
    .split(",")
    .map((h: string) => h.trim())
    .filter(Boolean);

  return {
    success: true,
    headlines: [
      `Exclusive ${pType} in ${loc}`,
      `The Pinnacle of Architectural Living`,
      `Modern Elegance Redefined in ${loc.split(",")[0]}`,
    ],
    taglines: [
      `Offered at ${pr} • Prime Listing`,
      `Architectural Mastery Meets Refined Comfort`,
      `A Rare Investment Opportunity in ${loc}`,
    ],
    instagramPost: `✨ EXCLUSIVE PROPERTY SHOWCASE ✨\n\n🏡 ${pType} | 📍 ${loc}\n💰 Offered at: ${pr}\n\n🌟 KEY HIGHLIGHTS:\n${parsedHighlights.map((h) => `• ${h}`).join("\n")}\n\n📩 DM or contact ${agName} at ${agcName} for private showings and floor plans.\n\n#LuxuryRealEstate #DreamHome #PropertyForSale #ArchitectureLovers #RealEstateMarketing #PropPostAI`,
    whatsappMessage: `*EXCLUSIVE PROPERTY LISTING*\n\n📍 *Location:* ${loc}\n🏠 *Type:* ${pType}\n💵 *Price:* ${pr}\n\n✨ *Key Highlights:*\n${parsedHighlights.map((h) => `✅ ${h}`).join("\n")}\n\n📞 *For Inquiries & Site Visits:*\nContact: ${agName} (${agcName})\n\n_Brochure & Walkthrough video available on request._`,
    linkedInPost: `Excited to present this premier real estate asset in ${loc}: A distinguished ${pType} listed at ${pr}.\n\nNotable highlights include: ${parsedHighlights.join(", ")}.\n\nFor investment details, private walkthroughs, or due diligence packages, connect directly with ${agName} at ${agcName}.\n\n#RealEstate #CommercialRealEstate #LuxuryProperty #RealEstateInvestment #Architecture #PropPostAI`,
    hashtags: [
      "#LuxuryRealEstate",
      "#DreamHome",
      "#PropertyInvestment",
      "#ArchitectureDaily",
      "#RealEstateMarketing",
      "#HouseHunting",
      "#ModernVilla",
      "#LuxuryLiving",
      "#RealtorLife",
      "#PropPostAI",
    ],
  };
}

// Endpoint 2: Generate Marketing Copy & Multi-channel Campaigns
app.post("/api/generate-copy", async (req, res) => {
  try {
    const { propertyType, location, price, highlights, agentName, agencyName } = req.body;
    const ai = getGenAI();

    if (!ai) {
      return res.json(
        generateTemplateCopy({
          propertyType,
          location,
          price,
          highlights,
          agentName,
          agencyName,
        })
      );
    }

    try {
      const prompt = `
You are an elite real estate marketing creative director for PropPost AI.
Generate high-converting marketing copy for this property listing:
- Property & Type: ${propertyType || "Luxury Residence"}
- Location: ${location || "Prime Location"}
- Price: ${price || "Price on Request"}
- Highlights: ${highlights || "Luxury amenities, spacious architecture"}
- Agent / Agency: ${agentName || "Luxury Property Advisor"} (${agencyName || "PropPost AI Premier"})

Return ONLY a valid JSON object matching this structure:
{
  "headlines": ["Headline 1", "Headline 2", "Headline 3"],
  "taglines": ["Tagline 1", "Tagline 2", "Tagline 3"],
  "instagramPost": "Engaging IG post with emojis and call to action",
  "whatsappMessage": "Clean formatted WhatsApp broadcast message",
  "linkedInPost": "Professional LinkedIn executive listing description",
  "hashtags": ["#tag1", "#tag2", "#tag3", "#tag4", "#tag5", "#tag6", "#tag7", "#tag8"]
}
`;

      const response = await ai.models.generateContent({
        model: "gemini-3.7-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          temperature: 0.7,
        },
      });

      const parsed = JSON.parse(response.text?.trim() || "{}");
      return res.json({ success: true, ...parsed });
    } catch (aiErr: any) {
      console.warn("Gemini Copy Generation fallback triggered:", aiErr?.message || aiErr);
      return res.json(
        generateTemplateCopy({
          propertyType,
          location,
          price,
          highlights,
          agentName,
          agencyName,
        })
      );
    }
  } catch (error: any) {
    console.error("Error in /api/generate-copy:", error);
    return res.json(
      generateTemplateCopy({
        propertyType: req.body?.propertyType,
        location: req.body?.location,
        price: req.body?.price,
        highlights: req.body?.highlights,
        agentName: req.body?.agentInfo?.name,
        agencyName: req.body?.agentInfo?.agency,
      })
    );
  }
});

// Endpoint 3: Prompt Inspector API
app.post("/api/build-prompt", (req, res) => {
  const { propertyType, location, price, highlights, lighting, architecturalStyle } = req.body;
  const result = buildArchitecturalPrompt({
    propertyType,
    location,
    price,
    highlights,
    lighting,
    architecturalStyle,
  });
  return res.json(result);
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`PropPost AI Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
