export const OVERLAYS = [
  { label: "None", value: "none", style: "transparent", textHint: "dark" },
  { label: "Dark 30%", value: "dark-30", style: "rgba(0,0,0,0.30)", textHint: "light" },
  { label: "Dark 55%", value: "dark-55", style: "rgba(0,0,0,0.55)", textHint: "light" },
  { label: "Light 40%", value: "light-40", style: "rgba(255,255,255,0.40)", textHint: "dark" },
  { label: "Light 65%", value: "light-65", style: "rgba(255,255,255,0.65)", textHint: "dark" },
  { label: "Warm sepia", value: "sepia", style: "rgba(120,80,30,0.45)", textHint: "light" },
  { label: "Cool slate", value: "slate", style: "rgba(30,50,90,0.48)", textHint: "light" },
  { label: "Forest", value: "forest", style: "rgba(20,60,30,0.45)", textHint: "light" },
] as const;

export type OverlayKey = (typeof OVERLAYS)[number]["value"];

export interface BgSectionAttrs {
  backgroundImage: string;
  overlay: OverlayKey;
  minHeight: number;
}

export const overlayStyle = (key: OverlayKey): string =>
  OVERLAYS.find((o) => o.value === key)?.style ?? "transparent";

export const overlayTextHint = (key: OverlayKey): "light" | "dark" =>
  (OVERLAYS.find((o) => o.value === key)?.textHint ?? "dark") as "light" | "dark";
