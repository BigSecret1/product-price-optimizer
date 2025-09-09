"use client";

import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

export default function ForecastVisual({ data }) {
  return (
    <div style={{ width: "100%", overflowX: "auto" }}>
      <div style={{ width: Math.max(600, data.length * 120), height: 300 }}>
        <ResponsiveContainer>
          <LineChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#333" />
            
            {/* Dynamic tick formatter so labels don’t overlap */}
            <XAxis
              dataKey="product"
              stroke="#aaa"
              interval={0}
              tick={{ fontSize: 12 }}
            />
            <YAxis stroke="#aaa" />
            <Tooltip />
            <Legend />
            
            <Line
              type="monotone"
              dataKey="demand"
              stroke="#9c27b0"
              name="Product Demand"
            />
            <Line
              type="monotone"
              dataKey="price"
              stroke="#00e5ff"
              name="Selling Price"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
