import React, { useEffect, useRef, useState } from 'react';
import * as d3 from 'd3';
import { geoMercator, geoPath } from 'd3-geo';

const EuropeMap: React.FC = () => {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [selectedCountry, setSelectedCountry] = useState<string | null>(null);
  const [countryData, setCountryData] = useState<any>(null);
  const [popupPosition, setPopupPosition] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  // Beispielhafte Daten für Länder
  const countryInfo: Record<string, { population: string; gdp: string }> = {
    Germany: { population: '83 Mio.', gdp: '4,5 Bio. USD' },
    France: { population: '67 Mio.', gdp: '3,1 Bio. USD' },
    Italy: { population: '60 Mio.', gdp: '2,1 Bio. USD' },
    Spain: { population: '47 Mio.', gdp: '1,4 Bio. USD' },
    Poland: { population: '38 Mio.', gdp: '860 Mrd. USD' },
    // weitere Länder kannst du hier hinzufügen
  };

  useEffect(() => {
    d3.json('/europe.json').then((data: any) => {
      if (!data) return;

      const width = window.innerWidth;
      const height = window.innerHeight;

      const svg = d3.select(svgRef.current)
        .attr('width', width)
        .attr('height', height);

      svg.selectAll('*').remove(); // alte Elemente entfernen

      const g = svg.append('g');

      const projection = geoMercator().fitSize([width, height], data);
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
          setCountryData(countryInfo[countryName] || { population: 'N/A', gdp: 'N/A' });

          // Bildschirmkoordinaten berechnen
          const [x, y] = pathGenerator.centroid(d);
          const svgRect = svgRef.current?.getBoundingClientRect();
          if (svgRect) {
            setPopupPosition({
              x: svgRect.left + x,
              y: svgRect.top + y - 40
            });
          }

          // Farben aktualisieren
          g.selectAll('path')
            .transition()
            .duration(300)
            .attr('fill', (data: any) =>
              data.properties.name === countryName ? '#ffcc00' : '#69b3a2'
            );
        });

      // Zoom aktivieren
      const zoom = d3.zoom<SVGSVGElement, unknown>()
        .scaleExtent([1, 8])
        .on('zoom', (event) => {
          g.attr('transform', event.transform);
        });

      svg.call(zoom);
    });
  }, []);

  return (
    <div style={{ position: 'relative', width: '100vw', height: '100vh', overflow: 'hidden' }}>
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
          <p style={{ margin: '4px 0' }}>👥 {countryData.population}</p>
          <p style={{ margin: '4px 0' }}>💰 {countryData.gdp}</p>
        </div>
      )}
    </div>
  );
};

export default EuropeMap;
