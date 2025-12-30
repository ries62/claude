import * as d3 from "d3";
import type { ChartModule, ChartContext, DataPoint } from "../types";

export function Axes(): ChartModule {
  return {
    init(ctx: ChartContext): void {
      ctx.gXAxis = ctx.g
        .append("g")
        .attr("class", "x-axis")
        .attr("transform", `translate(0,${ctx.innerHeight})`);

      ctx.gYAxis = ctx.g.append("g").attr("class", "y-axis");
    },

    update(ctx: ChartContext, _data: DataPoint[]): void {
      ctx.gXAxis!.call(d3.axisBottom(ctx.x));
      ctx.gYAxis!.call(d3.axisLeft(ctx.y));
    },
  };
}
