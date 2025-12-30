import * as d3 from "d3";
import type { Chart, ChartContext, ChartOptions, DataPoint } from "../types";

export function createChart(
  container: string,
  {
    width = 600,
    height = 400,
    margin = { top: 20, right: 20, bottom: 40, left: 50 },
    modules = [],
  }: ChartOptions = {}
): Chart {
  const innerWidth = width - margin.left - margin.right;
  const innerHeight = height - margin.top - margin.bottom;

  const svg = d3
    .select(container)
    .selectAll<SVGSVGElement, null>("svg")
    .data([null])
    .join("svg")
    .attr("width", width)
    .attr("height", height)
    .style("background-color", "#f5f5f5");

  const g = svg
    .selectAll<SVGGElement, null>("g.inner")
    .data([null])
    .join("g")
    .attr("transform", `translate(${margin.left},${margin.top})`)
    .attr("class", "inner");

  const ctx: ChartContext = {
    svg,
    g,
    width,
    height,
    margin,
    innerWidth,
    innerHeight,
    x: d3.scaleLinear().range([0, innerWidth]),
    y: d3.scaleLinear().range([innerHeight, 0]),
  };

  modules.forEach((module) => {
    module.init?.(ctx);
  });

  function update(data: DataPoint[]): void {
    ctx.x.domain([0, d3.max(data, (d) => d.x) ?? 0]).nice();
    ctx.y.domain([0, d3.max(data, (d) => d.y) ?? 0]).nice();

    modules.forEach((module) => {
      module.update?.(ctx, data);
    });
  }

  return { update, ctx };
}
