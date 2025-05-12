import React, { useState } from 'react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Legend } from 'recharts';

const sampleData = {
  Germany: [
    { subject: 'Bildung', A: 85, fullMark: 100 },
    { subject: 'Einkommen', A: 70, fullMark: 100 },
    { subject: 'Zufriedenheit', A: 65, fullMark: 100 },
    { subject: 'Politikinteresse', A: 50, fullMark: 100 },
    { subject: 'Gesundheit', A: 90, fullMark: 100 },
  ],
  France: [
    { subject: 'Bildung', A: 78, fullMark: 100 },
    { subject: 'Einkommen', A: 68, fullMark: 100 },
    { subject: 'Zufriedenheit', A: 72, fullMark: 100 },
    { subject: 'Politikinteresse', A: 40, fullMark: 100 },
    { subject: 'Gesundheit', A: 85, fullMark: 100 },
  ],
  Spain: [
    { subject: 'Bildung', A: 65, fullMark: 100 },
    { subject: 'Einkommen', A: 55, fullMark: 100 },
    { subject: 'Zufriedenheit', A: 60, fullMark: 100 },
    { subject: 'Politikinteresse', A: 45, fullMark: 100 },
    { subject: 'Gesundheit', A: 75, fullMark: 100 },
  ],
};

const countries = Object.keys(sampleData);

const RadarDiagram = () => {
  const [country1, setCountry1] = useState('Germany');
  const [country2, setCountry2] = useState('France');
  const [country3, setCountry3] = useState('Spain');
  const [country4, setCountry4] = useState('Germany');

  const chartProps = {
    outerRadius: 180,
    width: 600,
    height: 500,
  };

  return (
    <div style={{ padding: '30px' }}>
      {/* Obere Reihe */}
      <div style={{ display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap' }}>
        <RadarChart {...chartProps} data={sampleData[country1]}>
          <PolarGrid />
          <PolarAngleAxis dataKey="subject" />
          <PolarRadiusAxis angle={30} domain={[0, 100]} />
          <Radar name={country1} dataKey="A" stroke="#8884d8" fill="#8884d8" fillOpacity={0.6} />
          <Legend />
        </RadarChart>

        <RadarChart {...chartProps} data={sampleData[country2]}>
          <PolarGrid />
          <PolarAngleAxis dataKey="subject" />
          <PolarRadiusAxis angle={30} domain={[0, 100]} />
          <Radar name={country2} dataKey="A" stroke="#82ca9d" fill="#82ca9d" fillOpacity={0.6} />
          <Legend />
        </RadarChart>
      </div>

      {/* Untere Reihe */}
      <div style={{ display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap', marginTop: '50px' }}>
        <RadarChart {...chartProps} data={sampleData[country3]}>
          <PolarGrid />
          <PolarAngleAxis dataKey="subject" />
          <PolarRadiusAxis angle={30} domain={[0, 100]} />
          <Radar name={country3} dataKey="A" stroke="#ffc658" fill="#ffc658" fillOpacity={0.6} />
          <Legend />
        </RadarChart>

        <RadarChart {...chartProps} data={sampleData[country4]}>
          <PolarGrid />
          <PolarAngleAxis dataKey="subject" />
          <PolarRadiusAxis angle={30} domain={[0, 100]} />
          <Radar name={country4} dataKey="A" stroke="#ff7300" fill="#ff7300" fillOpacity={0.6} />
          <Legend />
        </RadarChart>
      </div>

      {/* Auswahlfelder */}
      <div style={{ marginTop: '30px', display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap' }}>
        <div>
          <label>Land 1: </label>
          <select value={country1} onChange={(e) => setCountry1(e.target.value)}>
            {countries.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <div>
          <label>Land 2: </label>
          <select value={country2} onChange={(e) => setCountry2(e.target.value)}>
            {countries.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <div>
          <label>Land 3: </label>
          <select value={country3} onChange={(e) => setCountry3(e.target.value)}>
            {countries.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <div>
          <label>Land 4: </label>
          <select value={country4} onChange={(e) => setCountry4(e.target.value)}>
            {countries.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
      </div>
    </div>
  );
};

export default RadarDiagram;