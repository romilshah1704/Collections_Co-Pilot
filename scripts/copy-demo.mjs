import { readFileSync, writeFileSync } from "fs";

const src = readFileSync("canvases/daily-portfolio-insight-demo.canvas.tsx", "utf8");
const out = src.replace('from "cursor/canvas"', 'from "./ui"');
writeFileSync("web/src/DailyPortfolioInsightDemo.tsx", out);
