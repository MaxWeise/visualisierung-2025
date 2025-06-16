/**
 * ==========================================================
 * EuropeMap Component
 * ----------------------------------------------------------
 * Created on:   22.05.2025
 * Author:       Oliver Gottwald
 *
 * Description:
 * 
 * ==========================================================
 */

import React, { useState } from 'react';
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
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
};

const RadarDiagram: React.FC<Props> = ({ data }) => {
  const countries = (() => {
    const filtered = Object.entries(data.data)
      .filter(([_, value]) => value !== null)
      .map(([key]) => key);

    return filtered.length > 0 ? filtered : ['noDataWithThisFilter'];
  })();

  const [selectedCountry1, setSelectedCountry1] = useState(countries[0]);
  const [selectedCountry2, setSelectedCountry2] = useState(countries[1] || countries[0]);
  const [compareMode, setCompareMode] = useState(false);

  const getRadarData = () => {
    if (selectedCountry1 === 'noDataWithThisFilter' || selectedCountry2 === 'noDataWithThisFilter') {
      return [];
    }

    const data1 = data.data[selectedCountry1];
    const data2 = data.data[selectedCountry2];
    if (!data1 || !data2) return [];

    return Object.keys(data1).map((key) => ({
      category: key,
      [selectedCountry1]: data1[key],
      [selectedCountry2]: data2[key],
    }));
  };

  const singleRadarData = (country: string) => {
    if (country === 'noDataWithThisFilter') return [];

    const countryData = data.data[country];
    if (!countryData) return [];
    return Object.entries(countryData).map(([key, value]) => ({
      category: key,
      value: value,
    }));
  };

  return (
    <div className="space-y-6">
      {/* Toggle Button */}
      <div className="text-center">
        <button
          onClick={() => setCompareMode((prev) => !prev)}
          className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-2xl shadow hover:bg-blue-700 transition duration-300"
        >
          {compareMode ? 'Show Single Charts' : 'Compare Countries'}
        </button>
      </div>

      {/* Chart(s) */}
      {compareMode ? (
        <div className="space-y-4">
          {/* Comparison Chart */}
          <ResponsiveContainer width="100%" height={450}>
            <RadarChart data={getRadarData()}>
              <PolarGrid />
              <PolarAngleAxis dataKey="category" />
              <PolarRadiusAxis angle={30} domain={[0, 1]} />
              <Radar
                name={selectedCountry1}
                dataKey={selectedCountry1}
                stroke="#8884d8"
                fill="#8884d8"
                fillOpacity={0.6}
              />
              <Radar
                name={selectedCountry2}
                dataKey={selectedCountry2}
                stroke="#82ca9d"
                fill="#82ca9d"
                fillOpacity={0.4}
              />
              <Tooltip />
            </RadarChart>
          </ResponsiveContainer>

          {/* Dropdowns */}
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <label className="block mb-2 text-sm font-medium text-gray-700">Select Country 1:</label>
              <select
                value={selectedCountry1}
                onChange={(e) => setSelectedCountry1(e.target.value)}
                className="w-full p-3 rounded-xl border border-gray-300 shadow-sm focus:ring-blue-500 focus:border-blue-500 transition"
                disabled={countries[0] === 'noDataWithThisFilter'}
              >
                {countries.map((country) => (
                  <option key={country} value={country}>
                    {country === 'noDataWithThisFilter' ? 'No Data With This Filter' : country}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex-1">
              <label className="block mb-2 text-sm font-medium text-gray-700">Select Country 2:</label>
              <select
                value={selectedCountry2}
                onChange={(e) => setSelectedCountry2(e.target.value)}
                className="w-full p-3 rounded-xl border border-gray-300 shadow-sm focus:ring-green-500 focus:border-green-500 transition"
                disabled={countries[0] === 'noDataWithThisFilter'}
              >
                {countries.map((country) => (
                  <option key={country} value={country}>
                    {country === 'noDataWithThisFilter' ? 'No Data With This Filter' : country}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      ) : (
        // Single Charts
        <div className="flex flex-col md:flex-row gap-8">
          {/* Chart 1 */}
          <div className="flex-1 flex flex-col gap-4">
            <ResponsiveContainer width="100%" height={400}>
              <RadarChart data={singleRadarData(selectedCountry1)}>
                <PolarGrid />
                <PolarAngleAxis dataKey="category" />
                <PolarRadiusAxis angle={30} domain={[0, 1]} />
                <Radar
                  name={selectedCountry1}
                  dataKey="value"
                  stroke="#8884d8"
                  fill="#8884d8"
                  fillOpacity={0.6}
                />
                <Tooltip />
              </RadarChart>
            </ResponsiveContainer>

            <div>
              <label className="block mb-2 text-sm font-medium text-gray-700">Select Country 1:</label>
              <select
                value={selectedCountry1}
                onChange={(e) => setSelectedCountry1(e.target.value)}
                className="w-full p-3 rounded-xl border border-gray-300 shadow-sm focus:ring-blue-500 focus:border-blue-500 transition"
                disabled={countries[0] === 'noDataWithThisFilter'}
              >
                {countries.map((country) => (
                  <option key={country} value={country}>
                    {country === 'noDataWithThisFilter' ? 'No Data With This Filter' : country}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Chart 2 */}
          <div className="flex-1 flex flex-col gap-4">
            <ResponsiveContainer width="100%" height={400}>
              <RadarChart data={singleRadarData(selectedCountry2)}>
                <PolarGrid />
                <PolarAngleAxis dataKey="category" />
                <PolarRadiusAxis angle={30} domain={[0, 1]} />
                <Radar
                  name={selectedCountry2}
                  dataKey="value"
                  stroke="#82ca9d"
                  fill="#82ca9d"
                  fillOpacity={0.6}
                />
                <Tooltip />
              </RadarChart>
            </ResponsiveContainer>

            <div>
              <label className="block mb-2 text-sm font-medium text-gray-700">Select Country 2:</label>
              <select
                value={selectedCountry2}
                onChange={(e) => setSelectedCountry2(e.target.value)}
                className="w-full p-3 rounded-xl border border-gray-300 shadow-sm focus:ring-green-500 focus:border-green-500 transition"
                disabled={countries[0] === 'noDataWithThisFilter'}
              >
                {countries.map((country) => (
                  <option key={country} value={country}>
                    {country === 'noDataWithThisFilter' ? 'No Data With This Filter' : country}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RadarDiagram;

