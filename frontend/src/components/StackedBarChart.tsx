/**
 * ==========================================================
 * Stacked Bar Chart Component
 * ----------------------------------------------------------
 * Created on:   01.06.2025
 * Author:       Oliver Gottwald
 *
 * Description:
 * Visualizes comparative data using stacked bar charts. 
 * Highlights proportional differences across groups or 
 * categories based on user-selected filters.
 * ==========================================================
 */
import React from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';

const data1 = [
    { name: 'Austria', 'Far-Left': 5, 'Left': 30, 'Center': 40, 'Right': 20, 'Far-Right': 5 },
    { name: 'Belgium', 'Far-Left': 15, 'Left': 40, 'Center': 30, 'Right': 9, 'Far-Right': 6 },
    { name: 'Croatia', 'Far-Left': 3, 'Left': 12, 'Center': 30, 'Right': 35, 'Far-Right': 20 },
    { name: 'Cyprus', 'Far-Left': 5, 'Left': 15, 'Center': 30, 'Right': 32, 'Far-Right': 18 },
    { name: 'Finland', 'Far-Left': 14, 'Left': 26, 'Center': 39, 'Right': 16, 'Far-Right': 5 },
    { name: 'France', 'Far-Left': 15, 'Left': 24, 'Center': 15, 'Right': 26, 'Far-Right': 20 },
];

const data2 = [
    { name: 'Austria', 'Far-Left': 9, 'Left': 15, 'Center': 30, 'Right': 36, 'Far-Right': 10 },
    { name: 'Belgium', 'Far-Left': 20, 'Left': 40, 'Center': 25, 'Right': 10, 'Far-Right': 5 },
    { name: 'Croatia', 'Far-Left': 6, 'Left': 15, 'Center': 34, 'Right': 30, 'Far-Right': 15 },
    { name: 'Cyprus', 'Far-Left': 8, 'Left': 15, 'Center': 32, 'Right': 25, 'Far-Right': 20 },
    { name: 'Finland', 'Far-Left': 22, 'Left': 30, 'Center': 30, 'Right': 12, 'Far-Right': 6 },
    { name: 'France', 'Far-Left': 17, 'Left': 23, 'Center': 40, 'Right': 15, 'Far-Right': 5 },
];

// Farben konsistent definieren
const colorFarLeft     = '#b30000'; // Dunkelrot (extreme Linke / sozialistisch, kommunistisch)
const colorLeft        = '#e6194b'; // Rot (klassisch links / sozialdemokratisch)
const colorCenter      = '#ffd700'; // Gelb (liberal / zentristisch)
const colorRight       = '#1f78b4'; // Blau (konservativ / wirtschaftsliberal)
const colorFarRight    = '#000080'; // Dunkelblau (rechtspopulistisch / nationalkonservativ)

const StackedBarChart: React.FC = () => {
  return (
    <div style={{ padding: '40px', textAlign: 'center' }}>
        <h2></h2>

        <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', marginBottom: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{ width: 16, height: 16, backgroundColor: colorFarLeft }}></div>
            <span>Far-Left</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{ width: 16, height: 16, backgroundColor: colorLeft }}></div>
            <span>Left</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{ width: 16, height: 16, backgroundColor: colorCenter }}></div>
            <span>Center</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{ width: 16, height: 16, backgroundColor: colorRight }}></div>
            <span>Right</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{ width: 16, height: 16, backgroundColor: colorFarRight }}></div>
            <span>Far-Right</span>
            </div>
        </div>

        {/* Zwei horizontale gestapelte Diagramme */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '40px' }}>
            {/* Diagramm 1 */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                 {/* Dropdown zur Jahr-Auswahl (noch ohne Wirkung) */}
                <select style={{ marginBottom: '8px' }} defaultValue="2020">
                    <option value="2019">2019</option>
                    <option value="2020">2020</option>
                    <option value="2021">2021</option>
                    <option value="2022">2022</option>
                    <option value="2023">2023</option>
                    <option value="2024">2024</option>
                </select>
                <ResponsiveContainer width={400} height={300}>
                <BarChart data={data1} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis type="number" tickFormatter={(value) => `${value}%`} />
                    <YAxis dataKey="name" type="category" />
                    <Tooltip />
                    <Bar dataKey="Far-Left" stackId="a" fill={colorFarLeft} />
                    <Bar dataKey="Left" stackId="a" fill={colorLeft} />
                    <Bar dataKey="Center" stackId="a" fill={colorCenter} />
                    <Bar dataKey="Right" stackId="a" fill={colorRight} />
                    <Bar dataKey="Far-Right" stackId="a" fill={colorFarRight} />
                </BarChart>
                </ResponsiveContainer>
            </div>
            {/* Diagramm 2 */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <select style={{ marginBottom: '8px' }} defaultValue="2024">
                    <option value="2019">2019</option>
                    <option value="2020">2020</option>
                    <option value="2021">2021</option>
                    <option value="2022">2022</option>
                    <option value="2023">2023</option>
                    <option value="2024">2024</option>
                </select>
                <ResponsiveContainer width={400} height={300}>
                <BarChart data={data2} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis type="number" tickFormatter={(value) => `${value}%`} />
                    <YAxis dataKey="name" type="category" />
                    <Tooltip />
                    <Bar dataKey="Far-Left" stackId="a" fill={colorFarLeft} />
                    <Bar dataKey="Left" stackId="a" fill={colorLeft} />
                    <Bar dataKey="Center" stackId="a" fill={colorCenter} />
                    <Bar dataKey="Right" stackId="a" fill={colorRight} />
                    <Bar dataKey="Far-Right" stackId="a" fill={colorFarRight} />
                </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
    </div>
  );
};

export default StackedBarChart;