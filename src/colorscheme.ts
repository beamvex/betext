// Convert RGB to hex color
const rgbToHex = (r: number, g: number, b: number): string => {
    const toHex = (n: number) => Math.round(n).toString(16).padStart(2, '0');
    return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
};

// Generate color scheme from light blue to fire red
const startColor = { r: 135, g: 206, b: 250 }; // #87CEFA (light blue)
const endColor = { r: 255, g: 99, b: 71 };    // #FF6347 (fire red)

export const colorscheme: string[] = Array.from({ length: 10000 }, (_, i) => {
    const ratio = i / 9999;
    const r = startColor.r + (endColor.r - startColor.r) * ratio;
    const g = startColor.g + (endColor.g - startColor.g) * ratio;
    const b = startColor.b + (endColor.b - startColor.b) * ratio;
    return rgbToHex(r, g, b);
});

// To get color for a specific value between 0.00 and 100.00:
// const index = Math.min(Math.floor((value / 100) * 9999), 9999);
