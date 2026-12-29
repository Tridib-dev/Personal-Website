
export type IntroAsset = {
  id: string;
  src: string;
  x: number;
  y: number;
  width: number;
  rotation: number;
  delay: number;
};

export const DESKTOP_ASSETS: IntroAsset[] = [
  { id: "01", src: "/assets/outro/me.webp", x: 10, y: 16, width: 150, rotation: -8, delay: 0.05 },
  { id: "02", src: "/assets/camera.webp", x: 25, y: 9, width: 190, rotation: 45, delay: 0.20 },

  { id: "04", src: "/assets/guitar.webp", x: 81, y: 43, width: 145, rotation: -5, delay: 0.35 },
  { id: "05", src: "/illustrations/cat-painting.webp", x: 7, y: 49, width: 180, rotation: 7, delay: 0.50 },

  { id: "07", src: "/assets/2026-12-28T23-50-43.png", x: 45, y: 75, width: 135, rotation: 9, delay: 0.65 },
  { id: "08", src: "/skills/stamp-3.jpg", x: 23, y: 75, width: 125, rotation: -7, delay: 0.80 },

  { id: "09", src: "/assets/ml-ai.jpg", x: 73, y: 25, width: 195, rotation: 5, delay: 0.95 },
  { id: "11", src: "/assets/outro/work-1.webp", x: 40, y: 10, width: 140, rotation: -4, delay: 1.10 },
];

export const MOBILE_ASSETS = DESKTOP_ASSETS.filter(
  (_, index) => [0, 1, 2, 4, 6, 8, 10, 12, 15].includes(index)
);
