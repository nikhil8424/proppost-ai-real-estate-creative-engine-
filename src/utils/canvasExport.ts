import { PropertyData, CreativeSettings, AccentColor } from "../types";

const ACCENT_COLORS: Record<AccentColor, { primary: string; secondary: string; text: string; border: string }> = {
  gold: { primary: "#D4AF37", secondary: "#996515", text: "#FFF8DC", border: "rgba(212, 175, 55, 0.6)" },
  sapphire: { primary: "#2563EB", secondary: "#1E40AF", text: "#EFF6FF", border: "rgba(37, 99, 235, 0.6)" },
  emerald: { primary: "#059669", secondary: "#065F46", text: "#ECFDF5", border: "rgba(5, 150, 105, 0.6)" },
  amber: { primary: "#EA580C", secondary: "#9A3412", text: "#FFF7ED", border: "rgba(234, 88, 12, 0.6)" },
  platinum: { primary: "#E2E8F0", secondary: "#94A3B8", text: "#FFFFFF", border: "rgba(226, 232, 240, 0.6)" },
  rose: { primary: "#E11D48", secondary: "#9F1239", text: "#FFF1F2", border: "rgba(225, 29, 72, 0.6)" },
};

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number
): number {
  const words = text.split(" ");
  let line = "";
  let currentY = y;

  for (let n = 0; n < words.length; n++) {
    const testLine = line + words[n] + " ";
    const metrics = ctx.measureText(testLine);
    const testWidth = metrics.width;
    if (testWidth > maxWidth && n > 0) {
      ctx.fillText(line, x, currentY);
      line = words[n] + " ";
      currentY += lineHeight;
    } else {
      line = testLine;
    }
  }
  ctx.fillText(line, x, currentY);
  return currentY;
}

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  if (w < 2 * r) r = w / 2;
  if (h < 2 * r) r = h / 2;
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export async function renderAdToCanvas(
  property: PropertyData,
  settings: CreativeSettings,
  imageUrl: string
): Promise<HTMLCanvasElement> {
  const canvas = document.createElement("canvas");
  const width = 1080;
  const height = 1350;
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Could not get canvas 2d context");

  // Load image
  const img = new Image();
  img.crossOrigin = "anonymous";
  await new Promise<void>((resolve) => {
    img.onload = () => resolve();
    img.onerror = () => {
      // Draw luxury fallback background if image load fails
      ctx.fillStyle = "#1c1917";
      ctx.fillRect(0, 0, width, height);
      resolve();
    };
    img.src = imageUrl;
  });

  if (img.width) {
    // Draw background image scaled to cover 1080x1350
    const imgRatio = img.width / img.height;
    const canvasRatio = width / height;
    let renderW = width;
    let renderH = height;
    let offsetX = 0;
    let offsetY = 0;

    if (imgRatio > canvasRatio) {
      renderH = height;
      renderW = height * imgRatio;
      offsetX = -(renderW - width) / 2;
    } else {
      renderW = width;
      renderH = width / imgRatio;
      offsetY = -(renderH - height) / 2;
    }
    ctx.drawImage(img, offsetX, offsetY, renderW, renderH);
  }

  const accent = ACCENT_COLORS[settings.accentColor] || ACCENT_COLORS.gold;

  // Render template-specific scrims and typography overlays
  if (settings.templateId === "empire_luxury") {
    // Top subtle gradient
    const topGrad = ctx.createLinearGradient(0, 0, 0, 320);
    topGrad.addColorStop(0, `rgba(12, 10, 9, ${settings.scrimOpacity * 0.95})`);
    topGrad.addColorStop(1, "rgba(12, 10, 9, 0)");
    ctx.fillStyle = topGrad;
    ctx.fillRect(0, 0, width, 320);

    // Bottom deep cinematic gradient
    const botGrad = ctx.createLinearGradient(0, 520, 0, height);
    botGrad.addColorStop(0, "rgba(12, 10, 9, 0)");
    botGrad.addColorStop(0.4, `rgba(12, 10, 9, ${settings.scrimOpacity * 0.85})`);
    botGrad.addColorStop(1, `rgba(12, 10, 9, ${Math.min(1, settings.scrimOpacity * 1.2)})`);
    ctx.fillStyle = botGrad;
    ctx.fillRect(0, 520, width, height - 520);

    // Top Header: Brand & Verified Tag
    ctx.fillStyle = accent.primary;
    roundRect(ctx, 60, 60, 160, 42, 8);
    ctx.fill();
    ctx.fillStyle = "#0c0a09";
    ctx.font = "bold 16px 'Plus Jakarta Sans', sans-serif";
    ctx.fillText("EXCLUSIVE", 90, 86);

    // Top Right Price Badge
    ctx.save();
    ctx.shadowColor = "rgba(0,0,0,0.5)";
    ctx.shadowBlur = 15;
    ctx.fillStyle = "rgba(28, 25, 23, 0.85)";
    roundRect(ctx, width - 360, 60, 300, 54, 12);
    ctx.fill();
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = accent.primary;
    ctx.stroke();

    ctx.fillStyle = accent.primary;
    ctx.font = "bold 26px 'Cinzel', serif";
    ctx.textAlign = "center";
    ctx.fillText(settings.priceDisplay || property.price || "$4,850,000", width - 210, 96);
    ctx.restore();

    // Bottom Content Area
    const startY = 860;
    ctx.textAlign = "left";

    // Category / Tagline eyebrow
    ctx.fillStyle = accent.primary;
    ctx.font = "600 18px 'Plus Jakarta Sans', sans-serif";
    ctx.fillText((property.propertyType || "LUXURY PROPERTY").toUpperCase(), 60, startY);

    // Main Headline
    ctx.fillStyle = "#FFFFFF";
    ctx.font = "bold 44px 'Playfair Display', serif";
    const nextY = wrapText(ctx, settings.headline || "The Pinnacle of Modern Living", 60, startY + 54, 960, 54);

    // Location with pin
    ctx.fillStyle = "#E7E5E4";
    ctx.font = "500 22px 'Plus Jakarta Sans', sans-serif";
    ctx.fillText(`📍 ${property.location || "Beverly Hills, California"}`, 60, nextY + 34);

    // Highlight Pills
    const pills = (settings.selectedHighlights.length > 0 ? settings.selectedHighlights : property.highlights).slice(0, 4);
    let pillX = 60;
    const pillY = nextY + 70;
    pills.forEach((pillText) => {
      ctx.font = "600 16px 'Plus Jakarta Sans', sans-serif";
      const pillWidth = ctx.measureText(pillText).width + 36;
      if (pillX + pillWidth < width - 60) {
        ctx.fillStyle = "rgba(255, 255, 255, 0.12)";
        roundRect(ctx, pillX, pillY, pillWidth, 40, 20);
        ctx.fill();
        ctx.strokeStyle = "rgba(255, 255, 255, 0.25)";
        ctx.lineWidth = 1;
        ctx.stroke();

        ctx.fillStyle = "#FFFFFF";
        ctx.fillText(`✓ ${pillText}`, pillX + 16, pillY + 25);
        pillX += pillWidth + 14;
      }
    });

    // Agent / Agency Bottom Footer Strip
    const footerY = height - 90;
    ctx.fillStyle = "rgba(0, 0, 0, 0.5)";
    roundRect(ctx, 60, footerY - 20, width - 120, 70, 16);
    ctx.fill();
    ctx.strokeStyle = "rgba(255, 255, 255, 0.15)";
    ctx.stroke();

    ctx.fillStyle = "#FFFFFF";
    ctx.font = "bold 18px 'Plus Jakarta Sans', sans-serif";
    ctx.fillText(settings.agentInfo.name || "Alexander Vance", 85, footerY + 12);
    ctx.fillStyle = "#A8A29E";
    ctx.font = "14px 'Plus Jakarta Sans', sans-serif";
    ctx.fillText(`${settings.agentInfo.agency || "Luxe Properties"} • ${settings.agentInfo.phone || "+1 (555) 382-9011"}`, 85, footerY + 34);

    // PropPost AI watermark on right
    if (settings.showWatermark) {
      ctx.textAlign = "right";
      ctx.fillStyle = accent.primary;
      ctx.font = "bold 15px 'Plus Jakarta Sans', sans-serif";
      ctx.fillText(settings.watermarkText || "PropPost AI", width - 85, footerY + 22);
      ctx.fillStyle = "#78716C";
      ctx.font = "11px 'Plus Jakarta Sans', sans-serif";
      ctx.fillText("Verified Listing Creative", width - 85, footerY + 38);
    }
  } else if (settings.templateId === "modern_minimalist") {
    // Template: Modern Minimalist
    const botGrad = ctx.createLinearGradient(0, 600, 0, height);
    botGrad.addColorStop(0, "rgba(9, 9, 11, 0)");
    botGrad.addColorStop(0.5, `rgba(9, 9, 11, ${settings.scrimOpacity * 0.9})`);
    botGrad.addColorStop(1, `rgba(9, 9, 11, ${Math.min(1, settings.scrimOpacity * 1.3)})`);
    ctx.fillStyle = botGrad;
    ctx.fillRect(0, 600, width, height - 600);

    // Top Left Modern Tag
    ctx.fillStyle = "rgba(18, 18, 23, 0.85)";
    roundRect(ctx, 60, 60, 240, 50, 25);
    ctx.fill();
    ctx.strokeStyle = accent.primary;
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = accent.primary;
    ctx.font = "bold 16px 'Plus Jakarta Sans', sans-serif";
    ctx.textAlign = "left";
    ctx.fillText("● NEW EXCLUSIVE", 85, 91);

    // Top Right Price Card
    ctx.fillStyle = accent.primary;
    roundRect(ctx, width - 340, 60, 280, 58, 14);
    ctx.fill();
    ctx.fillStyle = "#09090b";
    ctx.font = "bold 28px 'Plus Jakarta Sans', sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(settings.priceDisplay || property.price || "$4,850,000", width - 200, 98);

    // Bottom Modern Card Box
    const cardY = height - 420;
    ctx.fillStyle = "rgba(24, 24, 27, 0.88)";
    roundRect(ctx, 60, cardY, width - 120, 360, 24);
    ctx.fill();
    ctx.strokeStyle = "rgba(255, 255, 255, 0.12)";
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Headline inside card
    ctx.textAlign = "left";
    ctx.fillStyle = "#FFFFFF";
    ctx.font = "bold 38px 'Plus Jakarta Sans', sans-serif";
    const line2Y = wrapText(ctx, settings.headline || "Urban Luxury Redefined", 95, cardY + 55, 890, 48);

    // Location subtitle
    ctx.fillStyle = "#A1A1AA";
    ctx.font = "600 20px 'Plus Jakarta Sans', sans-serif";
    ctx.fillText(`📍 ${property.location || "Prime Corridors"}`, 95, line2Y + 36);

    // Grid highlights
    const pills = (settings.selectedHighlights.length > 0 ? settings.selectedHighlights : property.highlights).slice(0, 4);
    pills.forEach((p, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const hx = 95 + col * 440;
      const hy = line2Y + 80 + row * 46;

      ctx.fillStyle = "rgba(255, 255, 255, 0.08)";
      roundRect(ctx, hx, hy, 420, 38, 10);
      ctx.fill();
      ctx.fillStyle = accent.primary;
      ctx.font = "bold 15px 'Plus Jakarta Sans', sans-serif";
      ctx.fillText("✦", hx + 14, hy + 24);
      ctx.fillStyle = "#FAFAFA";
      ctx.font = "500 15px 'Plus Jakarta Sans', sans-serif";
      ctx.fillText(p, hx + 36, hy + 24);
    });

    // Agent contact strip inside bottom of card
    const agentBarY = cardY + 295;
    ctx.fillStyle = "rgba(0, 0, 0, 0.4)";
    roundRect(ctx, 95, agentBarY, width - 190, 48, 12);
    ctx.fill();

    ctx.fillStyle = "#FFFFFF";
    ctx.font = "600 16px 'Plus Jakarta Sans', sans-serif";
    ctx.fillText(`${settings.agentInfo.name || "Agent"} (${settings.agentInfo.agency || "Realty"})`, 115, agentBarY + 30);

    ctx.textAlign = "right";
    ctx.fillStyle = accent.primary;
    ctx.fillText(`📞 ${settings.agentInfo.phone || "Contact Agent"}`, width - 115, agentBarY + 30);
  } else {
    // Standard High-Impact Universal Real Estate Layout
    const botGrad = ctx.createLinearGradient(0, 480, 0, height);
    botGrad.addColorStop(0, "rgba(0, 0, 0, 0)");
    botGrad.addColorStop(0.5, `rgba(0, 0, 0, ${settings.scrimOpacity * 0.85})`);
    botGrad.addColorStop(1, `rgba(0, 0, 0, ${Math.min(1, settings.scrimOpacity * 1.2)})`);
    ctx.fillStyle = botGrad;
    ctx.fillRect(0, 480, width, height - 480);

    // Top Header Pill
    ctx.fillStyle = "rgba(0, 0, 0, 0.75)";
    roundRect(ctx, 60, 60, width - 120, 60, 16);
    ctx.fill();
    ctx.strokeStyle = accent.border;
    ctx.stroke();

    ctx.fillStyle = accent.primary;
    ctx.font = "bold 16px 'Plus Jakarta Sans', sans-serif";
    ctx.textAlign = "left";
    ctx.fillText("PROPPOST AI EXCLUSIVE", 85, 96);

    ctx.textAlign = "right";
    ctx.fillStyle = "#FFFFFF";
    ctx.font = "bold 24px 'Plus Jakarta Sans', sans-serif";
    ctx.fillText(settings.priceDisplay || property.price || "Price on Request", width - 85, 98);

    // Bottom Typography
    const startY = 880;
    ctx.textAlign = "left";
    ctx.fillStyle = accent.primary;
    ctx.font = "bold 18px 'Plus Jakarta Sans', sans-serif";
    ctx.fillText((property.propertyType || "FEATURED PROPERTY").toUpperCase(), 60, startY);

    ctx.fillStyle = "#FFFFFF";
    ctx.font = "bold 44px 'Playfair Display', serif";
    const nextY = wrapText(ctx, settings.headline || "Architectural Grandeur", 60, startY + 52, 960, 52);

    ctx.fillStyle = "#D6D3D1";
    ctx.font = "500 22px 'Plus Jakarta Sans', sans-serif";
    ctx.fillText(`📍 ${property.location || "Prime Location"}`, 60, nextY + 36);

    // Highlights
    const pills = (settings.selectedHighlights.length > 0 ? settings.selectedHighlights : property.highlights).slice(0, 4);
    let pillX = 60;
    const pillY = nextY + 68;
    pills.forEach((pillText) => {
      ctx.font = "600 15px 'Plus Jakarta Sans', sans-serif";
      const pillWidth = ctx.measureText(pillText).width + 36;
      if (pillX + pillWidth < width - 60) {
        ctx.fillStyle = "rgba(255, 255, 255, 0.15)";
        roundRect(ctx, pillX, pillY, pillWidth, 38, 10);
        ctx.fill();
        ctx.fillStyle = "#FFFFFF";
        ctx.fillText(`✦ ${pillText}`, pillX + 14, pillY + 24);
        pillX += pillWidth + 12;
      }
    });

    // Footer
    const footerY = height - 90;
    ctx.fillStyle = "rgba(20, 20, 20, 0.8)";
    roundRect(ctx, 60, footerY - 15, width - 120, 65, 14);
    ctx.fill();

    ctx.fillStyle = "#FFFFFF";
    ctx.font = "bold 18px 'Plus Jakarta Sans', sans-serif";
    ctx.fillText(`${settings.agentInfo.name || "Agent"} • ${settings.agentInfo.agency || "Agency"}`, 85, footerY + 16);
    ctx.fillStyle = "#A8A29E";
    ctx.font = "14px 'Plus Jakarta Sans', sans-serif";
    ctx.fillText(`Contact: ${settings.agentInfo.phone || "+1 (555) 000-0000"}`, 85, footerY + 36);

    if (settings.showWatermark) {
      ctx.textAlign = "right";
      ctx.fillStyle = accent.primary;
      ctx.font = "bold 16px 'Plus Jakarta Sans', sans-serif";
      ctx.fillText(settings.watermarkText || "PropPost AI", width - 85, footerY + 26);
    }
  }

  return canvas;
}

export async function downloadAdImage(
  property: PropertyData,
  settings: CreativeSettings,
  imageUrl: string,
  filename = "PropPost_RealEstate_Ad.png"
): Promise<void> {
  const canvas = await renderAdToCanvas(property, settings, imageUrl);
  const dataUrl = canvas.toDataURL("image/png", 1.0);
  const link = document.createElement("a");
  link.download = filename;
  link.href = dataUrl;
  link.click();
}

export async function copyAdImageToClipboard(
  property: PropertyData,
  settings: CreativeSettings,
  imageUrl: string
): Promise<boolean> {
  try {
    const canvas = await renderAdToCanvas(property, settings, imageUrl);
    return new Promise((resolve) => {
      canvas.toBlob(async (blob) => {
        if (!blob) {
          resolve(false);
          return;
        }
        try {
          await navigator.clipboard.write([
            new ClipboardItem({
              "image/png": blob,
            }),
          ]);
          resolve(true);
        } catch (e) {
          console.error("Clipboard copy failed:", e);
          resolve(false);
        }
      }, "image/png");
    });
  } catch (err) {
    console.error("Failed to render canvas for clipboard:", err);
    return false;
  }
}
