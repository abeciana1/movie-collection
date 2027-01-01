const normalizeColorChannel = (channel: number): number => {
  const clamped = Math.max(0, Math.min(255, channel));
  return clamped / 255;
};

const linearizeColorChannel = (channel: number): number => {
  const normalizedChannel = normalizeColorChannel(channel);
  return normalizedChannel <= 0.04045
    ? normalizedChannel / 12.92
    : Math.pow((normalizedChannel + 0.055) / 1.055, 2.4);
};

export interface RGB {
  r: number;
  g: number;
  b: number;
}

const getRelativeLuminance = ({
  r,
  g,
  b
}: RGB): number => {
  const R = linearizeColorChannel(r);
  const G = linearizeColorChannel(g);
  const B = linearizeColorChannel(b);

  const luminance = 0.2126 * R + 0.7152 * G + 0.0722 * B;
  return luminance;
};

const getContrastRatio = (color1: RGB, color2: RGB): number => {
  const L1 = getRelativeLuminance(color1);
  const L2 = getRelativeLuminance(color2);
  const lighter = Math.max(L1, L2);
  const darker = Math.min(L1, L2);
  return (lighter + 0.05) / (darker + 0.05);
}

export const LIGHT: RGB = { r: 252, g: 250, b: 247 };
export const DARK: RGB = { r: 30, g: 41, b: 59 };

export const getBackdropTextColor = (
  backdropColor: RGB
): "light" | "dark" => {
  const lightContrast = getContrastRatio(backdropColor, LIGHT);
  const darkContrast = getContrastRatio(backdropColor, DARK);

  return lightContrast > darkContrast ? "light" : "dark";
};

const applyBlackOverlay = (background: RGB, opacity: number): RGB => {
  const clampedOpacity = Math.max(0, Math.min(1, opacity));
  const remainingOpacity = 1 - clampedOpacity;

  return {
    r: background.r * remainingOpacity,
    g: background.g * remainingOpacity,
    b: background.b * remainingOpacity,
  };
};

const getRequiredOverlayOpacity = (
  background: RGB,
  foreground: RGB,
  targetContrast = 4.5,
): number | null => {
  for (let percent = 0; percent <= 100; percent++) {
    const opacity = percent / 100;

    const adjustedBackground = applyBlackOverlay(
      background,
      opacity,
    );

    const contrast = getContrastRatio(
      adjustedBackground,
      foreground,
    );

    if (contrast >= targetContrast) {
      return opacity;
    }
  }

  return null;
};

export interface ContrastChoice {
  tone: "light" | "dark";
  opacity: number;
}

export const FALLBACK: ContrastChoice = {
  tone: "light",
  opacity: 0.6,
};

const linear = Array.from(
  { length: 256 },
  (_, channel) => linearizeColorChannel(channel)
);

const darkLuminance = getRelativeLuminance(DARK);
const lightLuminance = getRelativeLuminance(LIGHT);

export const chooseRegionContrast = (
  pixels: Uint8ClampedArray
): ContrastChoice => {
  if (pixels.length === 0 || pixels.length % 4 !== 0) {
    return FALLBACK;
  }

  const targetContrast = 4.6;

  const maxForLight =
    (lightLuminance + 0.05) / targetContrast - 0.05;

  const minForDark =
    (darkLuminance + 0.05) * targetContrast - 0.05;

  let canUseDark = true;
  let opacity = 0;
  let table = linear;

  for (let i = 0; i < pixels.length; i += 4) {
    const r = pixels[i];
    const g = pixels[i + 1];
    const b = pixels[i + 2];

    const luminance =
      0.2126 * linear[r] +
      0.7152 * linear[g] +
      0.0722 * linear[b];

    if (luminance < minForDark) {
      canUseDark = false;
    }

    if (luminance <= maxForLight) {
      continue;
    }

    const adjustedLuminance =
      0.2126 * table[r] +
      0.7152 * table[g] +
      0.0722 * table[b];

    if (adjustedLuminance > maxForLight) {
      const requiredOpacity = getRequiredOverlayOpacity(
        { r, g, b },
        LIGHT,
        targetContrast
      );

      if (requiredOpacity === null) {
        return FALLBACK;
      }

      opacity = requiredOpacity;

      table = Array.from(
        { length: 256 },
        (_, channel) =>
          linearizeColorChannel(channel * (1 - requiredOpacity))
      );
    }
  }

  return canUseDark
    ? { tone: "dark", opacity: 0 }
    : { tone: "light", opacity };
};