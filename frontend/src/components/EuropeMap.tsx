/**
 * ==========================================================
 * Europe Map Component
 * ----------------------------------------------------------
 * Created on:   01.06.2025
 * Author:       Oliver Gottwald
 *
 * Description:
 * Displays a geographical map of Europe with data overlays
 * based on selected filters. Used for visualizing country-
 * level metrics in a spatial format.
 * ==========================================================
 */

import React, { useEffect, useRef, useState } from 'react';
import * as d3 from 'd3';
import { geoMercator, geoPath } from 'd3-geo';

const EuropeMap: React.FC = () => {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [selectedCountry, setSelectedCountry] = useState<string | null>(null);
  const [countryData, setCountryData] = useState<any>(null);
  const [popupPosition, setPopupPosition] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  // Country data including population, alignment, and COVID shift
  const countryInfo: Record<string, { population: string; alignment: string; sinceCovid: string }> = {
    Germany: { population: '83M', alignment: 'Center-left', sinceCovid: 'Shifted further right' },
    France: { population: '67M', alignment: 'Center-left', sinceCovid: 'Slightly more polarized' },
    Italy: { population: '60M', alignment: 'Center-right', sinceCovid: 'Remained stable' },
    Spain: { population: '47M', alignment: 'Center-left', sinceCovid: 'Shifted slightly left' },
    Poland: { population: '38M', alignment: 'Right-wing', sinceCovid: 'Shifted further right' },
    // Add more countries as needed
  };

  useEffect(() => {
    d3.json('/europe.json').then((data: any) => {
      if (!data) return;

      const width = window.innerWidth * 0.8;
      const height = window.innerHeight * 0.8;

      const svg = d3.select(svgRef.current)
        .attr('width', width)
        .attr('height', height);

      svg.selectAll('*').remove(); // Clear previous elements

      const g = svg.append('g');

      const projection = geoMercator()
        .center([15, 52])  // Center on Europe (longitude, latitude)
        .scale(900)        // Zoom level (higher = more zoom)
        .translate([width / 2, height / 2]);

      const pathGenerator = geoPath().projection(projection);

      g.selectAll('path')
        .data(data.features)
        .join('path')
        .attr('d', pathGenerator)
        .attr('fill', '#69b3a2')
        .attr('stroke', '#333')
        .on('click', (event, d) => {
          const countryName = d.properties.name;
          setSelectedCountry(countryName);

          setCountryData(
            countryInfo[countryName] || {
              population: 'N/A',
              alignment: 'Unknown',
              sinceCovid: 'N/A'
            }
          );

          // Get centroid for popup positioning
          const [x, y] = pathGenerator.centroid(d);
          const svgRect = svgRef.current?.getBoundingClientRect();

          if (svgRect) {
            setPopupPosition({
              x: svgRect.left + x + 10,
              y: svgRect.top + y + 10
            });
          }

          // Highlight selected country
          g.selectAll('path')
            .transition()
            .duration(300)
            .attr('fill', (data: any) =>
              data.properties.name === countryName ? '#ffcc00' : '#69b3a2'
            );
        });

      // Enable zooming
      const zoom = d3.zoom<SVGSVGElement, unknown>()
        .scaleExtent([1, 8])
        .on('zoom', (event) => {
          g.attr('transform', event.transform);
        });

      svg.call(zoom);
    });
  }, []);

  return (
    <div style={{ position: 'relative', width: '80vw', height: '80vh', overflow: 'hidden' }}>
      <svg ref={svgRef} style={{ display: 'block' }}></svg>

      {selectedCountry && countryData && (
        <div
          style={{
            position: 'absolute',
            top: `${popupPosition.y}px`,
            left: `${popupPosition.x}px`,
            background: '#fff',
            padding: '10px',
            border: '1px solid #ccc',
            borderRadius: '5px',
            boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
            zIndex: 10,
            pointerEvents: 'none'
          }}
        >
          <h3 style={{ margin: 0 }}>{selectedCountry}</h3>
          <p style={{ margin: '4px 0' }}>👥 Population: {countryData.population}</p>
          <p style={{ margin: '4px 0' }}>🧭 Political Alignment: {countryData.alignment}</p>
          <p style={{ margin: '4px 0' }}>📉 Since COVID: {countryData.sinceCovid}</p>
        </div>
      )}
    </div>
  );
};

export default EuropeMap;
