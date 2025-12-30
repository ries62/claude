import { createChart } from "./modules/createChart";
import { Points } from "./modules/Points";
import { Axes } from "./modules/Axes";
import type { DataPoint } from "./types";

const data: DataPoint[] = [
  { x: 30, y: 20 },
  { x: 50, y: 40 },
  { x: 70, y: 30 },
  { x: 90, y: 60 },
  { x: 110, y: 50 },
  { x: 130, y: 80 },
  { x: 150, y: 70 },
  { x: 170, y: 90 },
  { x: 190, y: 85 },
  { x: 210, y: 100 },
];

const chart = createChart("#chart", {
  modules: [Points({ radius: 6, fill: "steelblue" }), Axes()],
});

chart.update(data);
