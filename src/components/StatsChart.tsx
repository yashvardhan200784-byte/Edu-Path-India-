"use client";

import { useState } from 'react';

interface RoadmapStatItem {
  roadmapId: string;
  title: string;
  category: string;
  completionPercentage: number;
  solvedPYQs: number;
  totalPYQTarget: number;
  completedStages: number;
  totalStages: number;
}

interface StatsChartProps {
  data: RoadmapStatItem[];
}

export default function StatsChart({ data }: StatsChartProps) {
  const [hoveredBarIndex, setHoveredBarIndex] = useState<number | null>(null);

  if (!data || data.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-64 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-2xl bg-slate-50/50 dark:bg-slate-900/30 p-6 text-center">
        <p className="text-slate-500 dark:text-slate-400 text-sm">No saved roadmaps to generate statistics.</p>
        <p className="text-slate-400 dark:text-slate-500 text-xs mt-1">Start checking off topics inside a roadmap to see charts here!</p>
      </div>
    );
  }

  // Dimensions
  const chartHeight = 220;
  const barPadding = 20;
  const chartWidth = 500;
  const yAxisOffset = 40;
  const xAxisOffset = 40;
  const plotWidth = chartWidth - yAxisOffset - 20;
  const plotHeight = chartHeight - xAxisOffset - 10;
  
  const barWidth = data.length > 0 
    ? (plotWidth - barPadding * (data.length - 1)) / data.length
    : 0;

  return (
    <div className="bg-white dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800/80 rounded-2xl p-6 shadow-xl backdrop-blur-md">
      <div className="flex flex-col sm:flex-row justify-between sm:items-center mb-6">
        <div>
          <h3 className="font-semibold text-lg text-slate-900 dark:text-white">Roadmap Progress Analysis</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">Completion percentage across saved learning paths</p>
        </div>
        <div className="flex items-center space-x-4 mt-2 sm:mt-0 text-xs">
          <div className="flex items-center space-x-1.5">
            <span className="w-3 h-3 rounded bg-indigo-600 dark:bg-indigo-500 inline-block"></span>
            <span className="text-slate-600 dark:text-slate-400">Completion %</span>
          </div>
        </div>
      </div>

      <div className="relative w-full overflow-x-auto">
        <svg
          viewBox={`0 0 ${chartWidth} ${chartHeight}`}
          className="w-full min-w-[450px] overflow-visible"
        >
          {/* Gradients */}
          <defs>
            <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#4f46e5" />
              <stop offset="100%" stopColor="#818cf8" />
            </linearGradient>
            <linearGradient id="hoverBarGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#6366f1" />
              <stop offset="100%" stopColor="#a5b4fc" />
            </linearGradient>
          </defs>

          {/* Grid lines */}
          {[0, 25, 50, 75, 100].map((val) => {
            const yPos = chartHeight - xAxisOffset - (val / 100) * plotHeight;
            return (
              <g key={val} className="opacity-20 dark:opacity-10">
                <line
                  x1={yAxisOffset}
                  y1={yPos}
                  x2={chartWidth - 20}
                  y2={yPos}
                  stroke="currentColor"
                  strokeWidth="1"
                  strokeDasharray="4 4"
                  className="text-slate-600 dark:text-slate-300"
                />
                <text
                  x={yAxisOffset - 10}
                  y={yPos + 4}
                  textAnchor="end"
                  fontSize="10"
                  className="fill-slate-600 dark:fill-slate-400 font-medium"
                >
                  {val}%
                </text>
              </g>
            );
          })}

          {/* Y Axis line */}
          <line
            x1={yAxisOffset}
            y1={10}
            x2={yAxisOffset}
            y2={chartHeight - xAxisOffset}
            stroke="currentColor"
            strokeWidth="1"
            className="text-slate-200 dark:text-slate-800"
          />

          {/* X Axis line */}
          <line
            x1={yAxisOffset}
            y1={chartHeight - xAxisOffset}
            x2={chartWidth - 20}
            y2={chartHeight - xAxisOffset}
            stroke="currentColor"
            strokeWidth="1"
            className="text-slate-200 dark:text-slate-800"
          />

          {/* Render Bars */}
          {data.map((item, idx) => {
            const pct = Math.min(100, Math.max(0, item.completionPercentage));
            const barHeight = (pct / 100) * plotHeight;
            const xPos = yAxisOffset + idx * (barWidth + barPadding) + barPadding / 2;
            const yPos = chartHeight - xAxisOffset - barHeight;
            const isHovered = hoveredBarIndex === idx;

            return (
              <g
                key={item.roadmapId}
                onMouseEnter={() => setHoveredBarIndex(idx)}
                onMouseLeave={() => setHoveredBarIndex(null)}
                className="cursor-pointer transition-all duration-300"
              >
                {/* Background Shadow rect for better hover visibility */}
                <rect
                  x={xPos - 5}
                  y={10}
                  width={barWidth + 10}
                  height={plotHeight + 5}
                  fill="currentColor"
                  className="text-slate-100/0 hover:text-slate-100/50 dark:hover:text-slate-800/10 transition-colors duration-200"
                  rx="6"
                />
                
                {/* The main bar */}
                <rect
                  x={xPos}
                  y={yPos}
                  width={barWidth}
                  height={Math.max(4, barHeight)} // min 4px height so it's always visible
                  fill={isHovered ? 'url(#hoverBarGradient)' : 'url(#barGradient)'}
                  rx="4"
                  className="transition-all duration-300"
                />

                {/* Percentage value label on top of bar */}
                <text
                  x={xPos + barWidth / 2}
                  y={yPos - 6}
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="bold"
                  className="fill-indigo-600 dark:fill-indigo-400"
                >
                  {pct}%
                </text>

                {/* X Axis Label */}
                <text
                  x={xPos + barWidth / 2}
                  y={chartHeight - xAxisOffset + 18}
                  textAnchor="middle"
                  fontSize="9.5"
                  fontWeight="medium"
                  className="fill-slate-600 dark:fill-slate-400"
                >
                  {item.title.length > 12 ? `${item.title.substring(0, 10)}...` : item.title}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Detail info panel for hovered item */}
      <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800/60 min-h-[64px]">
        {hoveredBarIndex !== null && data[hoveredBarIndex] ? (
          <div className="flex justify-between items-center bg-slate-50 dark:bg-slate-900/50 p-2.5 rounded-xl border border-indigo-500/10 transition-all duration-300 animate-fadeIn">
            <div>
              <span className="text-xs text-indigo-600 dark:text-indigo-400 font-semibold uppercase tracking-wider">{data[hoveredBarIndex].category}</span>
              <h4 className="text-sm font-semibold text-slate-800 dark:text-white leading-tight">{data[hoveredBarIndex].title}</h4>
            </div>
            <div className="text-right">
              <div className="text-xs text-slate-500 dark:text-slate-400">Stages Completed</div>
              <div className="text-sm font-bold text-slate-800 dark:text-white">
                {data[hoveredBarIndex].completedStages} / {data[hoveredBarIndex].totalStages}
              </div>
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-center text-xs text-slate-400 dark:text-slate-500 h-10 italic">
            Hover over a bar to view detailed metrics.
          </div>
        )}
      </div>
    </div>
  );
}
