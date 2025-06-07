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
  const countries = Object.entries(data.data)
    .filter(([_, value]) => value !== null)
    .map(([key]) => key);

  const [selectedCountry1, setSelectedCountry1] = useState(countries[0]);
  const [selectedCountry2, setSelectedCountry2] = useState(countries[1] || countries[0]);
  const [compareMode, setCompareMode] = useState(false);

  const getRadarData = () => {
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
    const countryData = data.data[country];
    if (!countryData) return [];
    return Object.entries(countryData).map(([key, value]) => ({
      category: key,
      value: value,
    }));
  };

  return (
    <div className="space-y-6">
      {/* Umschalt-Button */}
      <div className="text-center">
        <button
          onClick={() => setCompareMode((prev) => !prev)}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
        >
          {compareMode ? 'Einzeln anzeigen' : 'Vergleich anzeigen'}
        </button>
      </div>

      {/* Diagramm(e) */}
      {compareMode ? (
        <div className="space-y-4">
          {/* Vergleichsdiagramm */}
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

          {/* Dropdowns unter dem Vergleichsdiagramm */}
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <label className="block mb-2 font-semibold">Land 1 wählen:</label>
              <select
                value={selectedCountry1}
                onChange={(e) => setSelectedCountry1(e.target.value)}
                className="p-2 border rounded w-full"
              >
                {countries.map((country) => (
                  <option key={country} value={country}>
                    {country}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex-1">
              <label className="block mb-2 font-semibold">Land 2 wählen:</label>
              <select
                value={selectedCountry2}
                onChange={(e) => setSelectedCountry2(e.target.value)}
                className="p-2 border rounded w-full"
              >
                {countries.map((country) => (
                  <option key={country} value={country}>
                    {country}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      ) : (
        // Zwei einzelne Diagramme
        <div className="flex flex-col md:flex-row gap-8">
          {/* Diagramm 1 */}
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

            {/* Dropdown unter Diagramm 1 */}
            <div>
              <label className="block mb-2 font-semibold">Land 1 wählen:</label>
              <select
                value={selectedCountry1}
                onChange={(e) => setSelectedCountry1(e.target.value)}
                className="p-2 border rounded w-full"
              >
                {countries.map((country) => (
                  <option key={country} value={country}>
                    {country}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Diagramm 2 */}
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

            {/* Dropdown unter Diagramm 2 */}
            <div>
              <label className="block mb-2 font-semibold">Land 2 wählen:</label>
              <select
                value={selectedCountry2}
                onChange={(e) => setSelectedCountry2(e.target.value)}
                className="p-2 border rounded w-full"
              >
                {countries.map((country) => (
                  <option key={country} value={country}>
                    {country}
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
