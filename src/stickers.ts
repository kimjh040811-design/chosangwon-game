export const stickers = [
  { id: "bunny", name: "토끼", colors: ["#fff1f7", "#f7b6d5"] },
  { id: "bear", name: "곰", colors: ["#fff2d8", "#ffcb8b"] },
  { id: "cat", name: "고양이", colors: ["#f1eaff", "#ceb9f6"] },
  { id: "peach", name: "복숭아", colors: ["#fff0e5", "#ffc4bc"] },
  { id: "star", name: "별", colors: ["#fff8cd", "#f9da7c"] },
  { id: "flower", name: "꽃", colors: ["#eaf9e9", "#a8dec3"] },
  { id: "duck", name: "오리", colors: ["#fff1b9", "#f9c8a3"] },
  { id: "cloud", name: "구름", colors: ["#effaff", "#a7d6f5"] },
  { id: "strawberry", name: "딸기", colors: ["#ffe9ef", "#f6a3b8"] },
  { id: "pudding", name: "푸딩", colors: ["#fff3da", "#efbf8e"] },
  { id: "ribbon", name: "리본", colors: ["#f7eeff", "#cfb3f0"] },
  { id: "onigiri", name: "주먹밥", colors: ["#edf9dc", "#b8dbc1"] },
] as const;

type Sticker = (typeof stickers)[number];

const artwork: Record<Sticker["id"], {
  outline: string;
  fill: string;
  details?: [color: string, path: string][];
  face?: [x: number, y: number];
}> = {
  bunny: {
    outline: "M33 49 C24 31 26 16 34 15 C42 14 47 30 47 44 C49 43 51 43 53 44 C55 28 61 13 68 16 C76 19 73 35 67 49 C75 53 80 61 80 69 C80 82 67 88 50 88 C33 88 20 82 20 69 C20 60 25 53 33 49 Z",
    fill: "#fff9f3",
    details: [["#f5a6b2", "M33 23 C30 28 35 41 39 44 C42 43 39 28 36 24 Z M65 23 C62 27 58 40 60 44 C64 43 70 27 67 23 Z"]],
  },
  bear: {
    outline: "M29 43 C17 44 14 29 23 23 C31 17 41 21 43 31 C48 30 52 30 57 31 C59 21 69 17 77 23 C86 29 83 44 71 43 C79 49 82 58 82 68 C82 80 69 87 50 87 C31 87 18 80 18 68 C18 58 21 49 29 43 Z",
    fill: "#e8aa76",
    details: [["#f5a6b2", "M25 35 C20 31 26 24 32 27 C35 29 34 32 30 35 Z M75 35 C80 31 74 24 68 27 C65 29 66 32 70 35 Z"]],
  },
  cat: {
    outline: "M22 49 L20 25 Q20 19 26 21 L43 35 Q50 33 57 35 L74 21 Q80 19 80 25 L78 49 Q84 57 84 68 C84 81 70 87 50 87 C30 87 16 81 16 68 Q16 57 22 49 Z",
    fill: "#fff4e9",
    details: [["#f5a6b2", "M26 29 L36 39 L27 45 Z M74 29 L64 39 L73 45 Z"]],
  },
  peach: {
    outline: "M50 39 C37 26 18 33 18 52 C18 70 33 86 50 88 C67 86 82 70 82 52 C82 33 63 26 50 39 Z",
    fill: "#ffadad",
    details: [["#77ba85", "M50 35 C53 20 65 15 76 17 C74 27 66 35 50 35 Z M49 35 C36 35 28 30 26 22 C37 20 46 25 49 35 Z"]],
    face: [50, 56],
  },
  star: {
    outline: "M45 23 Q50 14 55 23 L63 39 L81 42 Q90 44 83 51 L70 64 L72 80 Q74 89 66 85 L50 77 L34 85 Q26 89 28 80 L30 64 L17 51 Q10 44 19 42 L37 39 Z",
    fill: "#ffe88a",
    face: [50, 56],
  },
  flower: {
    outline: "M36 36 C34 14 65 14 64 36 C86 27 94 53 73 61 C90 77 66 94 51 77 C36 94 11 77 28 61 C7 54 15 27 36 36 Z",
    fill: "#fff6ed",
    details: [["#ffda7a", "M50 41 A18 18 0 1 1 50 77 A18 18 0 1 1 50 41 Z"]],
    face: [50, 55],
  },
  duck: {
    outline: "M31 49 C22 45 22 34 29 27 C35 21 43 19 51 24 Q56 16 64 18 Q64 23 60 28 C67 34 69 43 66 50 Q80 53 87 45 Q91 62 80 75 C67 89 34 87 22 74 C13 64 18 53 31 49 Z",
    fill: "#ffe37e",
    details: [
      ["#f3aa54", "M25 36 C11 35 11 44 20 46 Q25 47 31 44 Q35 39 25 36 Z"],
      ["#f5bb60", "M48 61 Q59 51 74 56 Q75 66 62 71 Q52 73 48 61 Z"],
    ],
  },
  cloud: {
    outline: "M28 76 C11 77 8 55 23 49 C23 36 36 29 46 34 C55 20 76 29 76 43 C93 45 95 69 78 75 Q55 81 28 76 Z",
    fill: "#fffdf9",
    face: [52, 55],
  },
  strawberry: {
    outline: "M50 33 C35 24 17 29 18 46 C19 63 38 84 50 87 C62 84 81 63 82 46 C83 29 65 24 50 33 Z",
    fill: "#f88098",
    details: [
      ["#72b988", "M48 31 Q40 29 34 20 Q46 18 51 25 Q51 17 61 15 L61 27 Q70 23 76 27 Q70 36 59 35 Q53 42 47 37 Q38 39 30 34 Q35 29 48 31 Z"],
      ["#ffe6a7", "M29 43 Q35 45 31 50 Q27 49 29 43 Z M70 42 Q75 44 70 49 Q66 48 70 42 Z M48 73 Q54 74 50 80 Q46 79 48 73 Z"],
    ],
    face: [50, 53],
  },
  pudding: {
    outline: "M24 66 L34 34 C38 22 62 22 66 34 L76 66 Q84 79 69 83 Q50 88 31 83 Q16 79 24 66 Z",
    fill: "#ffe097",
    details: [["#bb7858", "M32 40 L34 34 C38 22 62 22 66 34 L70 46 Q62 51 59 43 Q56 36 51 43 Q45 50 41 43 Q38 39 32 40 Z"]],
    face: [50, 59],
  },
  ribbon: {
    outline: "M42 43 Q21 22 14 32 Q7 45 16 58 Q24 65 39 56 L29 77 L42 74 L46 85 L50 61 L56 85 L61 74 L73 77 L62 56 Q78 65 86 58 Q95 45 86 32 Q79 22 59 43 Q50 35 42 43 Z",
    fill: "#e9a3d6",
    details: [["#f9c7e7", "M18 37 Q24 34 38 46 Q24 42 18 46 Z M82 37 Q76 34 62 46 Q76 42 82 46 Z M44 43 Q50 39 56 43 L57 54 Q50 59 43 54 Z"]],
  },
  onigiri: {
    outline: "M41 25 Q50 14 59 25 Q76 43 85 66 Q92 82 75 85 Q50 90 25 85 Q8 82 15 66 Q24 43 41 25 Z",
    fill: "#fff9e9",
    details: [["#567d70", "M40 86 L40 72 Q40 68 44 68 L56 68 Q60 68 60 72 L60 86 Z"]],
    face: [50, 51],
  },
};

export function paintSticker(
  ctx: CanvasRenderingContext2D,
  symbol: string,
  x: number,
  y: number,
  size: number,
) {
  const sticker = stickers.find(({ id }) => id === symbol);
  ctx.save();
  ctx.translate(x - size / 2, y - size / 2);
  ctx.scale(size / 100, size / 100);

  if (!sticker) {
    ctx.fillStyle = "#f8d37c";
    ctx.fillRect(0, 0, 100, 100);
    ctx.font = '66px "Segoe UI Emoji",sans-serif';
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#5f5340";
    ctx.fillText(symbol, 50, 54);
    ctx.restore();
    return;
  }

  const background = ctx.createLinearGradient(12, 0, 92, 100);
  background.addColorStop(0, sticker.colors[0]);
  background.addColorStop(1, sticker.colors[1]);
  // The protection check counts the full square, so paint it without transparent corners.
  ctx.fillStyle = background;
  ctx.fillRect(0, 0, 100, 100);

  function dots(color: string, radius: number, centers: [number, number][]) {
    ctx.fillStyle = color;
    for (const [cx, cy] of centers) {
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  ctx.fillStyle = "#fffaf2";
  ctx.fill(new Path2D("M16 11 Q17 17 23 18 Q17 19 16 25 Q15 19 9 18 Q15 17 16 11 Z M84 75 Q85 82 91 83 Q85 84 84 90 Q83 84 77 83 Q83 82 84 75 Z"));
  dots("#fffaf2", 2.5, [[85, 17], [13, 80]]);
  const design = artwork[sticker.id];
  const outline = new Path2D(design.outline);
  ctx.strokeStyle = "#fffaf5";
  ctx.lineWidth = 9;
  ctx.lineJoin = "round";
  ctx.stroke(outline);
  ctx.fillStyle = design.fill;
  ctx.fill(outline);
  ctx.strokeStyle = "#73515d";
  ctx.lineWidth = 2.3;
  ctx.stroke(outline);
  for (const [color, path] of design.details ?? []) {
    ctx.fillStyle = color;
    ctx.fill(new Path2D(path));
  }

  if (sticker.id === "duck") {
    dots("#694c59", 2.8, [[39, 36]]);
    dots("#f489a3", 3.6, [[46, 44]]);
  } else if (sticker.id !== "ribbon") {
    const [faceX, faceY] = design.face ?? [50, 63];
    dots("#f489a3", 3.7, [[faceX - 14, faceY + 7], [faceX + 14, faceY + 7]]);
    dots("#694c59", 2.8, [[faceX - 8, faceY], [faceX + 8, faceY]]);
    ctx.lineWidth = 2;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(faceX - 3, faceY + 4);
    ctx.quadraticCurveTo(faceX, faceY + 10, faceX + 3, faceY + 4);
    ctx.stroke();
  }
  ctx.restore();
}
