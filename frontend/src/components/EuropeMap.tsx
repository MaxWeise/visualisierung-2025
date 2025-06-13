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

import React, { useEffect, useRef, useState } from 'react';
import * as d3 from 'd3';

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

type PopupData = {
  country: string;
  data: CountryData;
  x: number;
  y: number;
} | null;

const nameMapping: Record<string, string> = {
  'Germany': 'germany_1',
  'Belgium': 'belgium',
  'Netherlands': 'netherlands',
  'Ireland': 'ireland',
  'Poland': 'poland',
  'Czechia': 'czechia',
  'Austria': 'austria',
  'Hungary': 'hungary',
  'Slovakia': 'slovakia',
  'Ukraine': 'ukraina',
  'Belarus': 'belarus',
  'Lithuania': 'lithuania_1',
  'Latvia': 'latvia',
  'Estonia': 'estonia',
  'Finland': 'finland',
  'Sweden': 'sweden',
  'Norway': 'norway',
  'United Kingdom': 'uk',
  'Spain': 'spain',
  'Portugal': 'portugal',
  'Italy': 'italy',
  'Albania': 'albania',
  'North Macedonia': 'north_macedonia',
  'Slovenia': 'slovenia',
  'Switzerland': 'swiss',
  'Denmark': 'denmark',
  'Romania': 'romania',
  'Bulgaria': 'bulgaria',
  'Serbia': 'serbia',
  'Bosnia and Herz.': 'bosnia',
  'Croatia': 'croatia',
  'Moldova': 'moldova',
  'Greece': 'greece',
  'France': 'france',
  'Cyprus': 'cyprus',
  'Georgia': 'georgia',
  'Iceland': 'iceland',
  'Israel': 'israel',
  'Kosovo': 'kosovo',
  'Luxembourg': 'luxembourg',
  'Montenegro': 'montenegro',
  'Turkey': 'turkey',
};

const EuropeMap: React.FC<Props> = ({ data }) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedCountry, setSelectedCountry] = useState<string | null>(null);
  const [popup, setPopup] = useState<PopupData>(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const updateSize = () => {
      if (containerRef.current) {
        setDimensions({
          width: containerRef.current.clientWidth,
          height: containerRef.current.clientHeight,
        });
      }
    };
    updateSize();

    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, []);

  useEffect(() => {
    if (!dimensions.width || !dimensions.height) return;

    d3.json('/europe.json').then((geojson: any) => {
      if (!geojson) return;

      const { width, height } = dimensions;

      const svg = d3.select(svgRef.current);
      svg.selectAll('*').remove();

      svg
        .attr('width', width)
        .attr('height', height)
        .style('border', '1px solid black')
        .style('background', '#f0f0f0');

      const projection = d3.geoMercator()
        .center([20, 52])
        .scale(Math.min(width, height) * 0.9)
        .translate([width / 2, height / 2]);

      const path = d3.geoPath().projection(projection);

      const g = svg.append('g');

      const zoomBehavior = d3.zoom<SVGSVGElement, unknown>()
        .scaleExtent([1, 8])
        .on('zoom', (event) => {
          g.attr('transform', event.transform);
        });

      svg.call(zoomBehavior as any);

      g.selectAll('path')
        .data(geojson.features)
        .enter()
        .append('path')
        .attr('d', path as any)
        .attr('fill', (d: any) => {
          const geoName: string = d.properties.name;
          const dataKey = nameMapping[geoName];
          const hasData = dataKey && data.data[dataKey] !== null && data.data[dataKey] !== undefined;

          if (!hasData) return '#ccc';
          if (selectedCountry === dataKey) return '#ffeb3b'; // gelb bei Auswahl
          return '#4caf50'; // grün wenn Daten vorhanden
        })
        .attr('stroke', '#333')
        .attr('stroke-width', 0.5)
        .style('cursor', (d: any) => {
          const geoName = d.properties.name;
          const dataKey = nameMapping[geoName];
          const hasData = dataKey && data.data[dataKey] !== null && data.data[dataKey] !== undefined;
          return hasData ? 'pointer' : 'default';
        })
        .on('click', (event, d: any) => {
          event.stopPropagation();
          const geoName = d.properties.name;
          const dataKey = nameMapping[geoName];
          if (dataKey && data.data[dataKey]) {
            const countryData = data.data[dataKey];
            const [mouseX, mouseY] = d3.pointer(event, svg.node());
            setSelectedCountry(dataKey);
            setPopup({
              country: dataKey,
              data: countryData,
              x: mouseX,
              y: mouseY,
            });
          }
        });

      svg.on('click', () => {
        setSelectedCountry(null);
        setPopup(null);
      });
    });
  }, [data, selectedCountry, dimensions]);

  return (
    <div
      ref={containerRef}
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <svg ref={svgRef} style={{ width: '100%', height: '100%', display: 'block' }} />

      {popup && (
        <div
          style={{
            position: 'absolute',
            top: popup.y,
            left: popup.x,
            backgroundColor: '#fff',
            borderRadius: 12,
            border: '1px solid #ddd',
            padding: '15px 20px',
            maxWidth: 320,
            maxHeight: 400,
            overflowY: 'auto',
            pointerEvents: 'auto',
            boxShadow: '0 8px 20px rgba(0, 0, 0, 0.15)',
            transform: 'translate(15px, 15px)',
            zIndex: 10,
            fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
            fontSize: 14,
            color: '#333',
            userSelect: 'none',
            transition: 'box-shadow 0.3s ease',
          }}
          onClick={(e) => e.stopPropagation()}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLDivElement).style.boxShadow = '0 12px 30px rgba(0,0,0,0.25)';
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLDivElement).style.boxShadow = '0 8px 20px rgba(0,0,0,0.15)';
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <strong style={{ fontSize: 16, color: '#1976d2' }}>{popup.country}</strong>
            <button
              onClick={() => setPopup(null)}
              style={{
                background: 'transparent',
                border: 'none',
                fontSize: 18,
                cursor: 'pointer',
                color: '#888',
                lineHeight: 1,
                padding: 0,
              }}
              aria-label="Close popup"
            >
              &times;
            </button>
          </div>
          <div>
            {(() => {
              const total = Object.values(popup.data).reduce((acc, val) => acc + val, 0);
              return Object.entries(popup.data).map(([key, value]) => {
                const percent = total === 0 ? 0 : ((value / total) * 100).toFixed(2);
                return (
                  <div
                    key={key}
                    style={{
                      padding: '4px 0',
                      borderBottom: '1px solid #eee',
                      display: 'flex',
                      justifyContent: 'space-between',
                    }}
                  >
                    <span>{key}</span>
                    <span style={{ fontWeight: '600' }}>{percent}%</span>
                  </div>
                );
              });
            })()}
          </div>
        </div>
      )}
    </div>
  );
};

export default EuropeMap;
