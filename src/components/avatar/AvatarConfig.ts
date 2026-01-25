// Avatar configuration types and options

export interface AvatarConfig {
  skinColor: string;
  hairStyle: string;
  hairColor: string;
  eyeStyle: string;
  mouthStyle: string;
  accessory: string;
  bgColor: string;
}

export const DEFAULT_AVATAR: AvatarConfig = {
  skinColor: "warm",
  hairStyle: "short",
  hairColor: "black",
  eyeStyle: "normal",
  mouthStyle: "smile",
  accessory: "none",
  bgColor: "blue",
};

export const SKIN_COLORS: Record<string, string> = {
  light: "#FFE4C4",
  warm: "#DEB887",
  medium: "#D2691E",
  tan: "#A0522D",
  dark: "#8B4513",
};

export const HAIR_COLORS: Record<string, string> = {
  black: "#1a1a1a",
  brown: "#4a3728",
  blonde: "#d4a574",
  red: "#8b3a3a",
  gray: "#808080",
  blue: "#4a90d9",
  pink: "#ff69b4",
  purple: "#9370db",
};

export const BG_COLORS: Record<string, string> = {
  blue: "#e3f2fd",
  green: "#e8f5e9",
  purple: "#f3e5f5",
  orange: "#fff3e0",
  pink: "#fce4ec",
  yellow: "#fffde7",
  gray: "#f5f5f5",
  teal: "#e0f2f1",
};

export const HAIR_STYLES = ["none", "short", "medium", "long", "curly", "spiky", "ponytail", "bun"];
export const EYE_STYLES = ["normal", "happy", "sleepy", "wink", "surprised"];
export const MOUTH_STYLES = ["smile", "grin", "neutral", "open", "cat"];
export const ACCESSORIES = ["none", "glasses", "sunglasses", "headband", "earrings", "hat"];
