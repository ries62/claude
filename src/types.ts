import * as d3 from "d3";

export interface DataPoint {
  x: number;
  y: number;
}

export interface Margin {
  top: number;
  right: number;
  bottom: number;
  left: number;
}

export interface ChartContext {
  svg: d3.Selection<SVGSVGElement, null, d3.BaseType, unknown>;
  g: d3.Selection<SVGGElement, null, SVGSVGElement, null>;
  width: number;
  height: number;
  margin: Margin;
  innerWidth: number;
  innerHeight: number;
  x: d3.ScaleLinear<number, number>;
  y: d3.ScaleLinear<number, number>;
  gPoints?: d3.Selection<SVGGElement, null, SVGSVGElement, null>;
  gXAxis?: d3.Selection<SVGGElement, null, SVGSVGElement, null>;
  gYAxis?: d3.Selection<SVGGElement, null, SVGSVGElement, null>;
}

export interface ChartModule {
  init?: (ctx: ChartContext) => void;
  update?: (ctx: ChartContext, data: DataPoint[]) => void;
}

export interface ChartOptions {
  width?: number;
  height?: number;
  margin?: Margin;
  modules?: ChartModule[];
}

export interface Chart {
  update: (data: DataPoint[]) => void;
  ctx: ChartContext;
}
