/**
 * ==========================================================
 * Radar Diagram Component
 * ----------------------------------------------------------
 * Created on:   01.06.2025
 * Author:       Oliver Gottwald
 *
 * Description:
 * Displays a radar chart comparing multiple dimensions of
 * the selected topic. Great for visualizing multi-dimensional
 * data at a glance.
 * ==========================================================
 */
import React, { useState } from 'react';
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Legend,
} from 'recharts';

const sampleData = {
  Germany: {
    preCovid: [
      { subject: 'parliament', A: 85, fullMark: 100 },
      { subject: 'legal system', A: 70, fullMark: 100 },
      { subject: 'law enforcement', A: 65, fullMark: 100 },
      { subject: 'political parties', A: 50, fullMark: 100 },
      { subject: 'europe union', A: 90, fullMark: 100 },
    ],
    postCovid: [
      { subject: 'parliament', A: 80, fullMark: 100 },
      { subject: 'legal system', A: 75, fullMark: 100 },
      { subject: 'law enforcement', A: 70, fullMark: 100 },
      { subject: 'political parties', A: 55, fullMark: 100 },
      { subject: 'europe union', A: 85, fullMark: 100 },
    ],
  },
  France: {
    preCovid: [
      { subject: 'parliament', A: 78, fullMark: 100 },
      { subject: 'legal system', A: 68, fullMark: 100 },
      { subject: 'law enforcement', A: 72, fullMark: 100 },
      { subject: 'political parties', A: 40, fullMark: 100 },
      { subject: 'europe union', A: 85, fullMark: 100 },
    ],
    postCovid: [
      { subject: 'parliament', A: 75, fullMark: 100 },
      { subject: 'legal system', A: 70, fullMark: 100 },
      { subject: 'law enforcement', A: 74, fullMark: 100 },
      { subject: 'political parties', A: 42, fullMark: 100 },
      { subject: 'europe union', A: 80, fullMark: 100 },
    ],
  },
  Spain: {
    preCovid: [
      { subject: 'center', A: 65, fullMark: 100 },
      { subject: 'right', A: 55, fullMark: 100 },
      { subject: 'far-right', A: 60, fullMark: 100 },
      { subject: 'far-left', A: 45, fullMark: 100 },
      { subject: 'left', A: 75, fullMark: 100 },
    ],
    postCovid: [
      { subject: 'center', A: 68, fullMark: 100 },
      { subject: 'right', A: 60, fullMark: 100 },
      { subject: 'far-right', A: 65, fullMark: 100 },
      { subject: 'far-left', A: 50, fullMark: 100 },
      { subject: 'left', A: 78, fullMark: 100 },
    ],
  },
};

const countries = Object.keys(sampleData);

const tickFormatter = (label) => {
  const shortLabels = {
    'parliament': 'Parliament',
    'legal system': 'Legal System',
    'law enforcement': 'Law',
    'political parties': 'Parties',
    'europe union': 'EU',
    'center': 'Center',
    'right': 'Right',
    'far-right': 'Far-Right',
    'far-left': 'Far-Left',
    'left': 'Left',
  };
  return shortLabels[label] || label;
};

const RadarDiagram = () => {
  const [country1, setCountry1] = useState('Germany');
  const [country2, setCountry2] = useState('France');
  const [compareMode, setCompareMode] = useState<'side-by-side' | 'overlay'>('side-by-side');

  const smallChartProps = {
    outerRadius: 150,
    width: 450,
    height: 450,
  };

  const largeChartProps = {
    outerRadius: 200,
    width: 500,
    height: 500,
  };

  const renderOverlayChart = (country, data1, data2, color1, color2) => {
    const mergedData = data1.map((item, index) => ({
      subject: item.subject,
      before: item.A,
      after: data2[index]?.A ?? 0,
      fullMark: item.fullMark,
    }));

    return (
      <div style={{ margin: '20px' }}>
        <h2 style={{ textAlign: 'center' }}>{country}</h2>
        <RadarChart {...largeChartProps} data={mergedData}>
          <PolarGrid />
          <PolarAngleAxis dataKey="subject" tickFormatter={tickFormatter} />
          <PolarRadiusAxis angle={30} domain={[0, 100]} />
          <Radar name="before COVID" dataKey="before" stroke={color1} fill={color1} fillOpacity={0.5} />
          <Radar name="after COVID" dataKey="after" stroke={color2} fill={color2} fillOpacity={0.5} />
          <Legend />
        </RadarChart>
      </div>
    );
  };

  const renderSideBySide = (country, data1, data2, color1, color2) => (
    <>
      <h2 style={{ textAlign: 'center', fontSize: '20px' }}>{country}</h2>
      <div style={{ display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap' }}>
        <div>
          <h3 style={{ textAlign: 'center', fontSize: '16px' }}>trust before COVID</h3>
          <RadarChart {...smallChartProps} data={data1}>
            <PolarGrid />
            <PolarAngleAxis dataKey="subject" tickFormatter={tickFormatter} />
            <PolarRadiusAxis angle={30} domain={[0, 100]} />
            <Radar name="before COVID" dataKey="A" stroke={color1} fill={color1} fillOpacity={0.6} />
            <Legend />
          </RadarChart>
        </div>
        <div>
          <h3 style={{ textAlign: 'center', fontSize: '16px' }}>trust after COVID</h3>
          <RadarChart {...smallChartProps} data={data2}>
            <PolarGrid />
            <PolarAngleAxis dataKey="subject" tickFormatter={tickFormatter} />
            <PolarRadiusAxis angle={30} domain={[0, 100]} />
            <Radar name="after COVID" dataKey="A" stroke={color2} fill={color2} fillOpacity={0.6} />
            <Legend />
          </RadarChart>
        </div>
      </div>
    </>
  );

  return (
    <div style={{ padding: '20px' }}>
      {/* Toggle Button */}
      <div style={{ textAlign: 'center', marginBottom: '20px' }}>
        <button onClick={() => setCompareMode(prev => prev === 'side-by-side' ? 'overlay' : 'side-by-side')}>
          Switch to {compareMode === 'side-by-side' ? 'Overlay' : 'Side-by-Side'}
        </button>
      </div>

      {/* Country Selectors */}
      <div style={{ textAlign: 'center', marginBottom: '30px' }}>
        <label style={{ marginRight: '10px' }}>Select country 1: </label>
        <select value={country1} onChange={(e) => setCountry1(e.target.value)} style={{ marginRight: '30px' }}>
          {countries.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        <label style={{ marginRight: '10px' }}>Select country 2: </label>
        <select value={country2} onChange={(e) => setCountry2(e.target.value)}>
          {countries.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      {/* Render Charts */}
      {compareMode === 'overlay' ? (
        <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap' }}>
          {renderOverlayChart(country1, sampleData[country1].preCovid, sampleData[country1].postCovid, '#8884d8', '#82ca9d')}
          {renderOverlayChart(country2, sampleData[country2].preCovid, sampleData[country2].postCovid, '#ffc658', '#ff7300')}
        </div>
      ) : (
        <>
          {renderSideBySide(country1, sampleData[country1].preCovid, sampleData[country1].postCovid, '#8884d8', '#82ca9d')}
          <hr style={{ margin: '30px 0' }} />
          {renderSideBySide(country2, sampleData[country2].preCovid, sampleData[country2].postCovid, '#ffc658', '#ff7300')}
        </>
      )}
    </div>
  );
};

export default RadarDiagram;
