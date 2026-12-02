import type { DesignTemplate } from "../types";

export const designTemplates: DesignTemplate[] = [
  {
    id: "obsidian",
    name: "Obsidian",
    description: "Deep black with a metallic silver frame.",
    background: "#0a0a0c",
    foreground: "#f5f5f5",
    accent: "#c0c0c0",
    layout: "centered",
  },
  {
    id: "platinum",
    name: "Platinum",
    description: "Brushed silver with bold black typography.",
    background: "linear-gradient(135deg, #d9d9d9 0%, #f4f4f4 45%, #b8b8b8 100%)",
    foreground: "#111111",
    accent: "#3a3a3a",
    layout: "centered",
  },
  {
    id: "midnight",
    name: "Midnight",
    description: "Charcoal split layout with a silver accent line.",
    background: "#141417",
    foreground: "#ffffff",
    accent: "#9a9a9a",
    layout: "split",
  },
  {
    id: "mono",
    name: "Mono Minimal",
    description: "Clean white canvas with minimal black detail.",
    background: "#fafafa",
    foreground: "#0a0a0a",
    accent: "#6b6b6b",
    layout: "minimal",
  },
];

export const getTemplateById = (id?: string) =>
  designTemplates.find((t) => t.id === id) ?? designTemplates[0];