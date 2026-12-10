
export type IntroAsset = {
  id: string;
  label: string;
  x: number;
  y: number;
  width: number;
  rotation: number;
  delay: number;
};

export const DESKTOP_ASSETS: IntroAsset[] = [
  { id: "01", label: "/intro-assets/portrait.webp", x: 8, y: 12, width: 150, rotation: -7, delay: 0.15 },
  { id: "02", label: "/intro-assets/landscape.webp", x: 76, y: 9, width: 190, rotation: 5, delay: 0.55 },

  { id: "03", label: "/intro-assets/code.webp", x: 27, y: 8, width: 125, rotation: 4, delay: 0.95 },
  { id: "04", label: "/intro-assets/project-01.webp", x: 87, y: 35, width: 145, rotation: -5, delay: 1.12 },
  { id: "05", label: "/intro-assets/project-02.webp", x: 5, y: 47, width: 180, rotation: 6, delay: 1.27 },

  { id: "06", label: "/intro-assets/portrait-02.webp", x: 35, y: 5, width: 110, rotation: -4, delay: 1.38 },
  { id: "07", label: "/intro-assets/artwork.webp", x: 67, y: 13, width: 135, rotation: 8, delay: 1.49 },
  { id: "08", label: "/intro-assets/snippet.webp", x: 17, y: 72, width: 125, rotation: -6, delay: 1.58 },

  { id: "09", label: "/intro-assets/project-03.webp", x: 83, y: 75, width: 170, rotation: 4, delay: 1.68 },
  { id: "10", label: "/intro-assets/photo-03.webp", x: 44, y: 8, width: 105, rotation: -3, delay: 1.77 },
  { id: "11", label: "/intro-assets/terminal.webp", x: 3, y: 25, width: 140, rotation: 5, delay: 1.86 },
  { id: "12", label: "/intro-assets/texture.webp", x: 73, y: 48, width: 115, rotation: -8, delay: 1.95 },

  { id: "13", label: "/intro-assets/project-04.webp", x: 26, y: 84, width: 150, rotation: 5, delay: 2.03 },
  { id: "14", label: "/intro-assets/photo-04.webp", x: 92, y: 57, width: 105, rotation: -4, delay: 2.11 },
  { id: "15", label: "/intro-assets/sketch.webp", x: 53, y: 86, width: 125, rotation: 7, delay: 2.19 },
  { id: "16", label: "/intro-assets/project-05.webp", x: 42, y: 79, width: 145, rotation: -5, delay: 2.27 },
  { id: "17", label: "/intro-assets/detail.webp", x: 61, y: 37, width: 90, rotation: 3, delay: 2.35 },
];

export const MOBILE_ASSETS = DESKTOP_ASSETS.filter(
  (_, index) => [0, 1, 2, 4, 6, 8, 10, 12, 15].includes(index)
);
