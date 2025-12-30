import type { ChartModule, ChartContext, DataPoint } from "../types";

interface PointsOptions {
  radius?: number;
  fill?: string;
}

export function Points({ radius = 5, fill = "steelblue" }: PointsOptions = {}): ChartModule {
  return {
    init(ctx: ChartContext): void {
      ctx.gPoints = ctx.g.append("g").attr("class", "points");
    },

    update(ctx: ChartContext, data: DataPoint[]): void {
      ctx.gPoints!
        .selectAll("circle")
        .data(data)
        .join("circle")
        .attr("cx", (d) => ctx.x(d.x))
        .attr("cy", (d) => ctx.y(d.y))
        .attr("r", radius)
        .attr("fill", fill);
    },
  };
}
