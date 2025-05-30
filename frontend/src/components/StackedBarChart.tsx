import React, { useState } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, Legend, LabelList, ResponsiveContainer
} from 'recharts';

const colorMap = {
  'Far-Left': '#a50000',
  'Left': '#e31a1c',
  'Center': '#ffeb3b',
  'Right': '#1f78b4',
  'Far-Right': '#081d58'
};

// Beispiel-Datenstruktur
const dataByYear = {
  2020: [
    { country: 'Austria', 'Far-Left': 5, 'Left': 15, 'Center': 40, 'Right': 25, 'Far-Right': 15 },
    { country: 'Belgium', 'Far-Left': 3, 'Left': 20, 'Center': 50, 'Right': 15, 'Far-Right': 12 },
    { country: 'Croatia', 'Far-Left': 4, 'Left': 16, 'Center': 30, 'Right': 30, 'Far-Right': 20 },
    // ...
  ],
  2024: [
    { country: 'Austria', 'Far-Left': 4, 'Left': 10, 'Center': 35, 'Right': 30, 'Far-Right': 21 },
    { country: 'Belgium', 'Far-Left': 5, 'Left': 17, 'Center': 40, 'Right': 20, 'Far-Right': 18 },
    { country: 'Croatia', 'Far-Left': 6, 'Left': 10, 'Center': 25, 'Right': 35, 'Far-Right': 24 },
    // ...
  ]
};

const categories = ['Far-Left', 'Left', 'Center', 'Right', 'Far-Right'];

const StackedBarPage = () => {
  const [year1, setYear1] = useState('2020');
  const [year2, setYear2] = useState('2024');

  const renderBarChart = (year) => (
    <div style={{ width: '80%', margin: '0 auto' }}>
      <h3 style={{ textAlign: 'center' }}>{year}</h3>
      <ResponsiveContainer width="100%" height={400}>
        <BarChart layout="vertical" data={dataByYear[year]}>
          <XAxis type="number" domain={[0, 100]} tickFormatter={(v) => `${v}%`} />
          <YAxis dataKey="country" type="category" />
          <Tooltip formatter={(v) => `${v}%`} />
          <Legend />
          {categories.map((cat) => (
            <Bar key={cat} dataKey={cat} stackId="a" fill={colorMap[cat]}>
              <LabelList dataKey={cat} position="inside" fill="#fff" fontSize={12} />
            </Bar>
          ))}
        </BarChart>
      </ResponsiveContainer>
    </div>
  );

  return (
    <div style={{ padding: 20 }}>
      <h2 style={{ textAlign: 'center' }}>Wählerverteilung nach politischer Richtung</h2>

      <div style={{ display: 'flex', justifyContent: 'center', gap: 20, marginBottom: 20 }}>
        <div>
          <label>Jahr 1: </label>
          <select value={year1} onChange={(e) => setYear1(e.target.value)}>
            {Object.keys(dataByYear).map((y) => (
              <option key={y} value={y}>{y}</option>
            ))}
          </select>
        </div>
        <div>
          <label>Jahr 2: </label>
          <select value={year2} onChange={(e) => setYear2(e.target.value)}>
            {Object.keys(dataByYear).map((y) => (
              <option key={y} value={y}>{y}</option>
            ))}
          </select>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 40 }}>
        {renderBarChart(year1)}
        {renderBarChart(year2)}
      </div>
    </div>
  );
};

export default StackedBarPage;
