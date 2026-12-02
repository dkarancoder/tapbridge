import { useRef } from "react";
import { QRCodeCanvas, QRCodeSVG } from "qrcode.react";
import { Download, Nfc, Star } from "lucide-react";
import type { DesignTemplate, Product } from "../../types";
import { getTemplateById } from "../../data/templates";
import { Button } from "../common";
import { cn } from "../../utils/cn";

export const isValidHttpUrl = (value: string) => {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
};

export const QrCodeBlock = ({
  value,
  size = 160,
  downloadable = false,
  fileName = "tapbridge-qr.png",
  className,
}: {
  value: string;
  size?: number;
  downloadable?: boolean;
  fileName?: string;
  className?: string;
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const valid = isValidHttpUrl(value);

  const download = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement("a");
    link.href = canvas.toDataURL("image/png");
    link.download = fileName;
    link.click();
  };

  if (!valid) return null;

  return (
    <div className={cn("inline-flex flex-col items-center gap-3", className)}>
      <div className="rounded-xl bg-white p-2.5 shadow-lg">
        <QRCodeSVG value={value} size={size} level="M" marginSize={0} />
      </div>
      <div className="hidden">
        <QRCodeCanvas
          ref={canvasRef}
          value={value}
          size={1024}
          level="M"
          marginSize={2}
        />
      </div>
      {downloadable && (
        <Button type="button" variant="secondary" size="sm" onClick={download}>
          <Download className="h-3.5 w-3.5" />
          Download QR Code
        </Button>
      )}
    </div>
  );
};

interface DesignPreviewProps {
  product?: Product;
  businessName: string;
  logoDataUrl?: string;
  templateId?: string;
  reviewUrl?: string;
  customDesignDataUrl?: string;
  className?: string;
}

export const DesignPreview = ({
  product,
  businessName,
  logoDataUrl,
  templateId,
  reviewUrl,
  customDesignDataUrl,
  className,
}: DesignPreviewProps) => {
  const template: DesignTemplate = getTemplateById(templateId);
  const category = product?.category ?? "sticker";
  const validUrl = reviewUrl && isValidHttpUrl(reviewUrl) ? reviewUrl : undefined;
  const displayName = businessName.trim() || "Your Business Name";

  const surfaceStyle = {
    background: customDesignDataUrl
      ? `center/cover no-repeat url(${customDesignDataUrl})`
      : template.background,
    color: template.foreground,
  } as React.CSSProperties;

  const content = (
    <div className="flex h-full flex-col items-center justify-between text-center">
      <div className="flex flex-col items-center gap-2">
        {logoDataUrl ? (
          <img
            src={logoDataUrl}
            alt="Business logo preview"
            className="h-10 w-10 rounded-lg object-contain"
          />
        ) : (
          <span
            className="flex h-10 w-10 items-center justify-center rounded-lg border"
            style={{ borderColor: `${template.accent}55` }}
          >
            <Nfc className="h-5 w-5" style={{ color: template.accent }} />
          </span>
        )}
        <p
          className="max-w-[180px] truncate text-sm font-semibold tracking-wide"
          style={{ color: template.foreground }}
        >
          {displayName}
        </p>
      </div>

      <div className="my-3">
        {validUrl ? (
          <div className="rounded-lg bg-white p-1.5">
            <QRCodeSVG value={validUrl} size={88} level="M" marginSize={0} />
          </div>
        ) : (
          <div
            className="flex h-[104px] w-[104px] items-center justify-center rounded-lg border border-dashed p-2 text-[9px] leading-tight"
            style={{ borderColor: `${template.accent}66`, color: template.accent }}
          >
            Enter a valid review URL to generate QR
          </div>
        )}
      </div>

      <div>
        <div className="flex items-center justify-center gap-1">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className="h-2.5 w-2.5"
              style={{ color: template.accent, fill: template.accent }}
            />
          ))}
        </div>
        <p
          className="mt-1.5 text-[8px] font-semibold uppercase tracking-[0.24em]"
          style={{ color: template.accent }}
        >
          Tap or Scan to Review
        </p>
      </div>
    </div>
  );

  if (category === "card") {
    return (
      <div className={cn("mx-auto w-full max-w-sm", className)}>
        <div
          className="relative aspect-[1.6/1] overflow-hidden rounded-2xl border border-white/15 p-6 shadow-2xl"
          style={surfaceStyle}
        >
          {!customDesignDataUrl && (
            <div
              className="absolute inset-y-0 left-0 w-1.5"
              style={{ background: template.accent }}
            />
          )}
          <div className="flex h-full items-center justify-between gap-4">
            <div className="flex min-w-0 flex-col items-start gap-2 text-left">
              {logoDataUrl && (
                <img src={logoDataUrl} alt="" className="h-9 w-9 rounded object-contain" />
              )}
              <p className="truncate text-base font-semibold" style={{ color: template.foreground }}>
                {displayName}
              </p>
              <p className="text-[9px] uppercase tracking-[0.28em]" style={{ color: template.accent }}>
                NFC Business Card
              </p>
              <Nfc className="mt-1 h-5 w-5" style={{ color: template.accent }} />
            </div>
            <div className="shrink-0">
              {validUrl ? (
                <div className="rounded-lg bg-white p-1.5">
                  <QRCodeSVG value={validUrl} size={72} level="M" marginSize={0} />
                </div>
              ) : (
                <div
                  className="flex h-[84px] w-[84px] items-center justify-center rounded-lg border border-dashed p-2 text-[8px]"
                  style={{ borderColor: `${template.accent}66`, color: template.accent }}
                >
                  QR appears here
                </div>
              )}
            </div>
          </div>
        </div>
        <p className="mt-3 text-center text-[11px] text-zinc-500">
          Front preview · QR printed on reverse in production
        </p>
      </div>
    );
  }

  if (category === "stand") {
    return (
      <div className={cn("mx-auto w-full max-w-[260px]", className)}>
        <div
          className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-white/20 p-6 shadow-2xl"
          style={surfaceStyle}
        >
          {content}
        </div>
        <div className="mx-auto h-3 w-[88%] rounded-b-xl bg-gradient-to-b from-zinc-300/70 to-zinc-600/70" />
        <div className="mx-auto h-1.5 w-[70%] rounded-b-lg bg-black/60" />
        <p className="mt-3 text-center text-[11px] text-zinc-500">
          Acrylic countertop stand preview
        </p>
      </div>
    );
  }

  return (
    <div className={cn("mx-auto w-full max-w-[240px]", className)}>
      <div
        className="relative aspect-square overflow-hidden rounded-[28px] border border-white/20 p-6 shadow-2xl"
        style={surfaceStyle}
      >
        {content}
      </div>
      <p className="mt-3 text-center text-[11px] text-zinc-500">
        NFC + QR sticker preview
      </p>
    </div>
  );
};