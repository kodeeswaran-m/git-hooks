import { useEffect, useRef } from "react";
import * as d3 from "d3";

type LineDataItem = {
  date: string;
  value: number;
};

type Props = {
  data: LineDataItem[];
};

const LineChart = ({ data }: Props) => {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const wrapperRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!svgRef.current || !wrapperRef.current || data.length === 0) return;

    const svg = d3.select(svgRef.current);
    const { width } = wrapperRef.current.getBoundingClientRect();
    const height = 300;

    svg.selectAll("*").remove();

    const margin = { top: 20, right: 20, bottom: 60, left: 60 };
    const innerWidth = width - margin.left - margin.right;
    const innerHeight = height - margin.top - margin.bottom;

    const chart = svg
      .attr("width", width)
      .attr("height", height)
      .append("g")
      .attr("transform", `translate(${margin.left},${margin.top})`);

    // 🔢 Scales
    const xScale = d3
      .scalePoint()
      .domain(data.map((d) => d.date))
      .range([0, innerWidth]);

    const yScale = d3
      .scaleLinear()
      .domain([0, d3.max(data, (d) => d.value)!])
      .nice()
      .range([innerHeight, 0]);

    // 🧭 Axes
    chart
      .append("g")
      .attr("transform", `translate(0,${innerHeight})`)
      .call(d3.axisBottom(xScale));

    chart.append("g").call(d3.axisLeft(yScale));

    // 🧠 Tooltip
    const tooltip = d3
      .select(wrapperRef.current)
      .append("div")
      .style("position", "absolute")
      .style("background", "#000")
      .style("color", "#fff")
      .style("padding", "6px 10px")
      .style("border-radius", "4px")
      .style("font-size", "12px")
      .style("opacity", 0);

    // 📐 Line Generator
    const line = d3
      .line<LineDataItem>()
      .x((d) => xScale(d.date)!)
      .y((d) => yScale(d.value))
      .curve(d3.curveMonotoneX);

    // 📈 Path (Animated)
    const path = chart
      .append("path")
      .datum(data)
      .attr("fill", "none")
      .attr("stroke", "steelblue")
      .attr("stroke-width", 3)
      .attr("d", line);

    const pathLength = path.node()?.getTotalLength() || 0;

    path
      .attr("stroke-dasharray", `${pathLength} ${pathLength}`)
      .attr("stroke-dashoffset", pathLength)
      .transition()
      .duration(1000)
      .ease(d3.easeCubicOut)
      .attr("stroke-dashoffset", 0);

    // 🔵 Points
    chart
      .selectAll("circle")
      .data(data)
      .enter()
      .append("circle")
      .attr("cx", (d) => xScale(d.date)!)
      .attr("cy", (d) => yScale(d.value))
      .attr("r", 5)
      .attr("fill", "steelblue")
      .on("mouseover", (event, d) => {
        tooltip
          .style("opacity", 1)
          .html(`${d.date}<br/>Value: ${d.value}`)
          .style("left", event.offsetX + 10 + "px")
          .style("top", event.offsetY - 300 + "px");
      })
      .on("mouseout", () => tooltip.style("opacity", 0));

    return () => {
      tooltip.remove();
    };
  }, [data]);

  return (
    <div ref={wrapperRef} style={{ width: "100%" }}>
      <svg ref={svgRef} />
    </div>
  );
};

export default LineChart;
