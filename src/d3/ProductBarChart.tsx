import { useEffect, useRef } from "react";
import * as d3 from "d3";

type DataItem = {
  title: string;
  price: number;
};

type Props = {
  data: DataItem[];
};

const ProductBarChart = ({ data }: Props) => {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const wrapperRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!svgRef.current || !wrapperRef.current) return;

    const svg = d3.select(svgRef.current);
    const { width } = wrapperRef.current.getBoundingClientRect();
    const height = 300;

    svg.selectAll("*").remove();

    const margin = { top: 20, right: 20, bottom: 100, left: 80 };
    const innerWidth = width - margin.left - margin.right;
    const innerHeight = height - margin.top - margin.bottom;

    const chart = svg
      .attr("width", width)
      .attr("height", height)
      .append("g")
      .attr("transform", `translate(${margin.left},${margin.top})`);

    // 🔢 Scales
    const xScale = d3
      .scaleBand()
      .domain(data.map((d) => d.title))
      .range([0, innerWidth])
      .padding(0.3);

    const yScale = d3
      .scaleLinear()
      .domain([0, d3.max(data, (d) => d.price)!])
      .nice()
      .range([innerHeight, 0]);

    // 🧭 Axes
    chart
      .append("g")
      .attr("transform", `translate(0,${innerHeight})`)
      .call(d3.axisBottom(xScale))
      .selectAll("text")
      .attr("transform", "rotate(-30)")
      .style("text-anchor", "end");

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

    // 📊 Bars (Animated)
    chart
      .selectAll("rect")
      .data(data)
      .enter()
      .append("rect")
      .attr("x", (d) => xScale(d.title)!)
      .attr("y", innerHeight)
      .attr("width", xScale.bandwidth())
      .attr("height", 0)
      .attr("fill", "steelblue")
      .on("mouseover", (event, d) => {
        tooltip
          .style("opacity", 1)
          .html(`${d.title}<br/>₹ ${d.price}`)
          .style("left", event.offsetX + 10 + "px")
          .style("top", event.offsetY - 20 + "px");
      })
      .on("mouseout", () => {
        tooltip.style("opacity", 0);
      })
      .transition()
      .duration(800)
      .ease(d3.easeCubicOut)
      .attr("y", (d) => yScale(d.price))
      .attr("height", (d) => innerHeight - yScale(d.price));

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

export default ProductBarChart;
