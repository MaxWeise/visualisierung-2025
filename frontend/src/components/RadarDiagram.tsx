import React, { useState, useRef, useEffect } from 'react';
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

type RadarDataEntry = {
  category: string;
  [key: string]: number | string;
};

type Props = {
  data: {
    'status-code': number;
    data: DataType;
  };
  selectedOption: string;
};

const RadarDiagram: React.FC<Props> = ({ data, selectedOption }) => {
  const countries = Object.entries(data.data)
    .filter(([_, value]) => value !== null)
    .map(([key]) => key);

  const [selectedCountries, setSelectedCountries] = useState<string[]>([
    countries[0],
    countries[1] || countries[0],
  ]);

  const [compareMode, setCompareMode] = useState(true);
  const [chartSize, setChartSize] = useState({ width: 1300, height: 1100 });
  const [isResizing, setIsResizing] = useState(false);
  const chartRef = useRef<HTMLDivElement>(null);

  const colors = [
    '#8884d8', '#82ca9d', '#ffc658', '#ff7300', '#a4de6c',
    '#d0ed57', '#ff8042', '#AA4499', '#66AA00', '#DDCCFF',
    '#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#001524',
    '#15616D', '#7D2AE8', '#DE5CFF', '#FF7F50', '#FF6B81',
    '#FF8E53', '#6A5ACD', '#7B68EE', '#9370DB', '#8470FF',
    '#89CFF0', '#4682B4', '#5F9EA0', '#6495ED', '#48D1CC',
    '#00BFFF', '#1E90FF', '#0000CD', '#00008B', '#8A2BE2',
    '#9400D3', '#9932CC', '#BA55D3', '#800080', '#4B0082',
    '#FF00FF', '#FF00CC', '#FF1493', '#DB7093', '#C71585',
    '#FF69B4', '#FFB6C1', '#FF6347', '#CD5C5C', '#F08080',
    '#FA8072', '#E9967A', '#FFA07A', '#B22222', '#DC143C',
    '#8B0000', '#808000', '#B8860B', '#CD853F', '#D2B48C',
    '#F4A460', '#DAA520', '#BDB76B', '#F5F5DC', '#EEE8AA'
  ];

  const valueDomain = selectedOption === 'politicalClimate' ? [0, 10] : [0, 1];

  const addCountry = () => {
    const nextCountry = countries.find(country => !selectedCountries.includes(country));
    if (nextCountry) {
      setSelectedCountries([...selectedCountries, nextCountry]);
    }
  };

  const removeCountry = (countryToRemove: string) => {
    if (selectedCountries.length > 2) {
      setSelectedCountries(selectedCountries.filter(country => country !== countryToRemove));
    }
  };

  const getRadarData = (): RadarDataEntry[] => {
    const dataKeys = selectedCountries.filter(country => data.data[country]);
    if (dataKeys.length === 0) return [];

    const firstCountryData = data.data[dataKeys[0]];
    if (!firstCountryData) return [];

    return Object.keys(firstCountryData)
      .filter(key => key !== 'N') // Filter out 'N' category
      .map((key) => {
        const entry: RadarDataEntry = { category: key };
        dataKeys.forEach(country => {
          const value = data.data[country]?.[key] ?? 0;
          entry[country] = key === 'political climate' ? value * 10 : value;
        });
        return entry;
      });
  };

  const singleRadarData = (country: string): RadarDataEntry[] => {
    const countryData = data.data[country];
    if (!countryData) return [];

    return Object.entries(countryData)
      .filter(([key]) => key !== 'N') // Filter out 'N' category
      .map(([key, value]) => ({
        category: key,
        value: key === 'political climate' ? value * 10 : value,
      }));
  };

  const getNValues = (country: string): number | null => {
    const countryData = data.data[country];
    return countryData ? countryData['N'] || null : null;
  };

  const startResizing = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsResizing(true);
  };

  const stopResizing = () => {
    setIsResizing(false);
  };

  const resize = (e: MouseEvent) => {
    if (isResizing && chartRef.current) {
      const width = e.clientX - chartRef.current.getBoundingClientRect().left;
      const height = e.clientY - chartRef.current.getBoundingClientRect().top;
      setChartSize({ width, height });
    }
  };

  useEffect(() => {
    window.addEventListener('mousemove', resize);
    window.addEventListener('mouseup', stopResizing);
    return () => {
      window.removeEventListener('mousemove', resize);
      window.removeEventListener('mouseup', stopResizing);
    };
  }, [isResizing]);

  return (
    <div className="space-y-6 p-6 bg-gray-50 rounded-xl shadow-lg">
      <div className="text-center">
        <button
          onClick={() => setCompareMode(prev => !prev)}
          className="px-6 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold rounded-xl shadow-md hover:from-blue-600 hover:to-indigo-700 transition duration-300 transform hover:scale-105"
        >
          {compareMode ? 'Show Single Charts' : 'Compare Countries'}
        </button>
      </div>

      {compareMode ? (
        <div className="space-y-4">
          <div className="bg-white p-4 rounded-xl shadow-md" ref={chartRef} style={{ width: `${chartSize.width}px`, height: `${chartSize.height}px`, position: 'relative' }}>
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={getRadarData()} outerRadius="80%">
                <PolarGrid gridType="polygon" stroke="#E5E7EB" />
                <PolarAngleAxis dataKey="category" stroke="#6B7280" />
                <PolarRadiusAxis angle={30} domain={valueDomain} stroke="#6B7280" type="number" allowDataOverflow={true} />
                {selectedCountries.map((country, index) => (
                  <Radar
                    key={country}
                    name={country}
                    dataKey={country}
                    stroke={colors[index % colors.length]}
                    fill={colors[index % colors.length]}
                    fillOpacity={0.1}
                    strokeWidth={2}
                  />
                ))}
                <Tooltip />
              </RadarChart>
            </ResponsiveContainer>
            <div
              style={{
                position: 'absolute',
                right: 0,
                bottom: 0,
                cursor: 'se-resize',
                width: '16px',
                height: '16px',
                backgroundColor: 'rgba(0, 0, 0, 0.3)',
              }}
              onMouseDown={startResizing}
            />
          </div>

          <div className="space-y-3">
            {selectedCountries.map((country, index) => (
              <div key={country} className="flex items-center space-x-2">
                <select
                  value={country}
                  onChange={(e) => {
                    const newCountries = [...selectedCountries];
                    newCountries[index] = e.target.value;
                    setSelectedCountries(newCountries);
                  }}
                  className="flex-1 p-3 rounded-lg shadow-sm border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                  style={{ backgroundColor: colors[index % colors.length], color: 'white' }}
                >
                  {countries.map((c) => (
                    <option key={c} value={c} className="bg-white text-gray-800">
                      {c}
                    </option>
                  ))}
                </select>
                {selectedCountries.length > 2 && (
                  <button
                    onClick={() => removeCountry(country)}
                    className="p-2 bg-red-500 text-white rounded-lg shadow hover:bg-red-600 transition"
                  >
                    -
                  </button>
                )}
              </div>
            ))}
            <button
              onClick={addCountry}
              className="flex items-center justify-center p-2 bg-green-500 text-white rounded-lg shadow hover:bg-green-600 transition"
            >
              + Add Country
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {selectedCountries.map((country, index) => (
            <div key={country} className="bg-white p-4 rounded-xl shadow-md">
              <ResponsiveContainer width="100%" height={350}>
                <RadarChart data={singleRadarData(country)} outerRadius="80%">
                  <PolarGrid gridType="polygon" stroke="#E5E7EB" />
                  <PolarAngleAxis dataKey="category" stroke="#6B7280" />
                  <PolarRadiusAxis angle={30} domain={valueDomain} stroke="#6B7280" type="number" allowDataOverflow={true} />
                  <Radar
                    name={country}
                    dataKey="value"
                    stroke={colors[index % colors.length]}
                    fill={colors[index % colors.length]}
                    fillOpacity={0.1}
                    strokeWidth={2}
                  />
                  <Tooltip />
                </RadarChart>
              </ResponsiveContainer>
              <div className="flex items-center space-x-2 mt-4">
                <select
                  value={country}
                  onChange={(e) => {
                    const newCountries = [...selectedCountries];
                    newCountries[index] = e.target.value;
                    setSelectedCountries(newCountries);
                  }}
                  className="flex-1 p-3 rounded-lg shadow-sm border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                  style={{ backgroundColor: colors[index % colors.length], color: 'white' }}
                >
                  {countries.map((c) => (
                    <option key={c} value={c} className="bg-white text-gray-800">
                      {c}
                    </option>
                  ))}
                </select>
                {selectedCountries.length > 2 && (
                  <button
                    onClick={() => removeCountry(country)}
                    className="p-2 bg-red-500 text-white rounded-lg shadow hover:bg-red-600 transition"
                  >
                    -
                  </button>
                )}
              </div>
              {selectedOption === 'parties' && (
                <div className="mt-4 p-4 bg-gray-100 rounded-lg">
                  <p>N: {getNValues(country)}</p>
                </div>
              )}
            </div>
          ))}
          <div className="flex items-center justify-center">
            <button
              onClick={addCountry}
              className="p-2 bg-green-500 text-white rounded-lg shadow hover:bg-green-600 transition"
            >
              + Add Country
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default RadarDiagram;
