/**
 * ==========================================================
 * StackedBarChart Component
 * ----------------------------------------------------------
 * Created on:   22.05.2025
 * Author:        Oliver Gottwald
 *
 * Description:
 *
 * ==========================================================
 */

import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

type CountryData = {
  [key: string]: number;
};

type DataType = {
  [country: string]: CountryData | null;
};

type Props = {
  data: {
    'status-code': number;
    data: DataType;
  };
  selectedOption: string;
};

// Helper to capitalize first letter
const capitalize = (str: string) => str.charAt(0).toUpperCase() + str.slice(1);

const StackedBarChart: React.FC<Props> = ({ data, selectedOption }) => {
  // Filter out null countries and prepare data with capitalized names
  const chartData = Object.entries(data.data)
    .filter(([_, value]) => value !== null)
    .map(([country, value]) => ({
      country: capitalize(country),
      ...(value as CountryData),
    }));

  // Collect all keys for bars (assumes all countries have the same keys)
  const keys = chartData.length > 0 ? Object.keys(chartData[0]).filter(k => k !== 'country') : [];

  // Pastel colors for bars
  const colors = [
    '#a3cef1',
    '#f7a072',
    '#8bcfb2',
    '#f2d388',
    '#cbb3bf',
  ];

  return (
    <>
      <ResponsiveContainer width="100%" height={1000}>
        <BarChart
          data={chartData}
          layout="vertical"
          margin={{ top: 20, right: 30, left: 120, bottom: 20 }}
          barCategoryGap="20%"
          barGap={4}
        >
          <CartesianGrid vertical={false} stroke="#e0e0e0" />
          <XAxis
            type="number"
            domain={[0, 1]}
            tick={{ fontSize: 12, fill: '#555' }}
            axisLine={{ stroke: '#ccc' }}
          />
          <YAxis
            type="category"
            dataKey="country"
            tick={{ fontSize: 14, fill: '#333', fontWeight: '600' }}
            axisLine={false}
            tickLine={false}
            width={120}
          />
          <Tooltip
            cursor={{ fill: 'rgba(0,0,0,0.1)' }}
            contentStyle={{ borderRadius: 8, boxShadow: '0 2px 8px rgba(0,0,0,0.15)' }}
          />

          {keys.map((key, index) => (
            <Bar
              key={key}
              dataKey={key}
              stackId="a"
              fill={colors[index % colors.length]}
              radius={[5, 5, 5, 5]}
              isAnimationActive={true}
              animationDuration={800}
            />
          ))}
        </BarChart>
      </ResponsiveContainer>

      {/* Legend below the chart */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '20px',
          marginTop: '10px',
          flexWrap: 'wrap',
          fontSize: '14px',
          fontWeight: '600',
          color: '#444',
        }}
      >
        {keys.map((key, index) => (
          <div
            key={key}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
            }}
          >
            <div
              style={{
                width: '20px',
                height: '20px',
                backgroundColor: colors[index % colors.length],
                borderRadius: '4px',
              }}
            />
            <span>{key.replace(/-/g, ' ')}</span>
          </div>
        ))}
      </div>
    </>
  );
};

export default StackedBarChart;
