import React, { useState, useEffect } from 'react';
import Joyride from 'react-joyride';
import EuropeMap from './components/EuropeMap';
import RadarDiagram from './components/RadarDiagram';
import StackedBarPage from './components/StackedBarChart';
import HomePage from './components/Homepage';

import { fetchHappinessData, fetchPoliticalClimateData, fetchPartiesData } from './api';

function App() {
  const [view, setView] = useState<'homepage' | 'map' | 'radar' | 'chart'>('homepage');
  const [selectedOption, setSelectedOption] = useState('');
  const [gender, setGender] = useState({ male: true, female: true, diverse: true });
  const [age, setAge] = useState({ age18_24: true, age25_34: true, age35_44: true, age45_54: true, age55_64: true, age65_74: true, age75_84: true, age85: true });
  const [education, setEducation] = useState({ none: true, primary: true, secondary: true, university: true });
  const [profession, setProfession] = useState({ employed: true, selfEmployed: true, unemployed: true, retired: true });
  const [income, setIncome] = useState({ low: true, medium: true, high: true });

  const [data, setData] = useState<any>(null);

  const [showPopup, setShowPopup] = useState(true);
  const [runTour, setRunTour] = useState(false);

  const handleChange = (setFn: any) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setFn((prev: any) => ({
      ...prev,
      [e.target.name]: e.target.checked
    }));
  };

  const handleStartTour = () => {
    setShowPopup(false);
    setRunTour(true);
  };

  useEffect(() => {
    if (!selectedOption) {
      setData(null);
      return;
    }

    const fetchData = async () => {
      try {
        let jsonData;
        switch (selectedOption) {
          case 'happiness':
            jsonData = await fetchHappinessData();
            break;
          case 'politicalClimate':
            jsonData = await fetchPoliticalClimateData();
            break;
          case 'parties':
            jsonData = await fetchPartiesData();
            break;
          default:
            jsonData = null;
        }
        setData(jsonData);
        console.log('Loaded data for', selectedOption, jsonData);
      } catch (error) {
        console.error('Error fetching data:', error);
        setData(null);
      }
    };

    fetchData();
  }, [selectedOption]);

  const tourSteps = [
    { target: '.sidebar-homepage', content: 'TODO: Homepage zeigt allgemeine Informationen oder eine Einleitung.' },
    { target: '.sidebar-map', content: 'TODO: Hier kannst du die Daten auf einer Europakarte sehen.' },
    { target: '.sidebar-radar', content: 'TODO: Vergleiche verschiedene Dimensionen mit einem Radar-Diagramm.' },
    { target: '.sidebar-chart', content: 'TODO: Sieh dir detaillierte Balkendiagramme zu den Daten an.' },
    { target: '.select-analysis', content: 'TODO: Wähle aus, was du analysieren möchtest.' },
    { target: '.filter-gender', content: 'TODO: Filtere die Daten nach Geschlecht.' },
    { target: '.filter-age', content: 'TODO: Filtere nach Altersgruppen.' },
    { target: '.filter-education', content: 'TODO: Filtere nach Bildungsstand.' },
    { target: '.filter-profession', content: 'TODO: Filtere nach Berufstätigkeit.' },
    { target: '.filter-income', content: 'TODO: Filtere nach Einkommen.' },
  ];

  return (
    <>
      <Joyride
        steps={tourSteps}
        run={runTour}
        continuous
        showProgress
        showSkipButton
        styles={{ options: { zIndex: 10000 } }}
      />

      {showPopup && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          backgroundColor: 'rgba(0, 0, 0, 0.4)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 9999,
        }}>
          <div style={{
            background: 'white',
            padding: '24px',
            borderRadius: '8px',
            textAlign: 'center',
            boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
            maxWidth: '300px',
          }}>
            <p style={{ marginBottom: '16px', fontSize: '16px' }}>
              Would you like a tour of the tool?
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '10px' }}>
              <button onClick={handleStartTour} style={{
                backgroundColor: '#444',
                color: 'white',
                border: 'none',
                padding: '8px 16px',
                borderRadius: '4px',
                cursor: 'pointer',
              }}>
                Yes
              </button>
              <button onClick={() => setShowPopup(false)} style={{
                backgroundColor: '#e0e0e0',
                color: '#333',
                border: 'none',
                padding: '8px 16px',
                borderRadius: '4px',
                cursor: 'pointer',
              }}>
                No
              </button>
            </div>
          </div>
        </div>
      )}

      <div style={{ display: 'flex', height: '100vh', fontFamily: 'Inter, sans-serif', backgroundColor: '#f9f9f9' }}>
        {/* Sidebar */}
        <div style={{
          width: '80px',
          background: '#ffffff',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          paddingTop: '30px',
          gap: '20px',
        }}>
          {['homepage', 'map', 'radar', 'chart'].map((v) => (
            <button
              key={v}
              className={`sidebar-${v}`}
              onClick={() => setView(v as typeof view)}
              style={{
                ...iconStyle,
                backgroundColor: view === v ? '#4f46e5' : '#f1f1f1',
                color: view === v ? '#fff' : '#555',
              }}
            >
              {v === 'homepage' ? 'H' : v === 'map' ? '🗺️' : v === 'radar' ? '🕸️' : '📊'}
            </button>
          ))}
        </div>

        {/* Filters */}
        <div style={{
          width: '280px',
          padding: '30px 20px',
          background: '#ffffff',
          overflowY: 'auto',
        }}>
          <label style={{ fontSize: '16px', fontWeight: 600, marginBottom: '10px', display: 'block' }}>
            What would you like to analyze?
          </label>
          <select
            className="select-analysis"
            style={dropdownStyle}
            value={selectedOption}
            onChange={(e) => setSelectedOption(e.target.value)}
          >
            <option value="">Choose an option</option>
            <option value="happiness">Happiness</option>
            <option value="politicalClimate">Trust in politics</option>
            <option value="parties">Parties</option>
          </select>

          <div className="filter-gender">
            {renderCheckboxGroup('Gender', gender, handleChange(setGender), ['male', 'female', 'diverse'])}
          </div>
          <div className="filter-age">
            {renderCheckboxGroup('Age', age, handleChange(setAge), ['age18_24', 'age25_34', 'age35_44', 'age45_54'])}
          </div>
          <div className="filter-education">
            {renderCheckboxGroup('Education', education, handleChange(setEducation), ['none', 'primary', 'secondary', 'university'])}
          </div>
          <div className="filter-profession">
            {renderCheckboxGroup('Profession', profession, handleChange(setProfession), ['employed', 'selfEmployed', 'unemployed', 'retired'])}
          </div>
          <div className="filter-income">
            {renderCheckboxGroup('Income', income, handleChange(setIncome), ['low', 'medium', 'high'])}
          </div>
        </div>

        {/* Main View */}
        <div style={{ flexGrow: 1, padding: '20px', overflowY: 'auto' }}>
          {view === 'homepage' && <HomePage />}
          {view === 'map' && <EuropeMap />}
          {view === 'radar' && <RadarDiagram data={data} />}
          {view === 'chart' && <StackedBarPage data={data} />}
        </div>
      </div>
    </>
  );
}

// Reusable Checkbox Groups
const renderCheckboxGroup = (
  title: string,
  state: any,
  handleChange: (e: React.ChangeEvent<HTMLInputElement>) => void,
  keys: string[]
) => (
  <div style={{ marginTop: '20px' }}>
    <h4 style={{ fontSize: '14px', marginBottom: '8px', color: '#333' }}>{title}</h4>
    {keys.map((key) => (
      <label key={key} style={{ display: 'block', marginBottom: '6px', fontSize: '13px', color: '#555' }}>
        <input
          type="checkbox"
          name={key}
          checked={state[key]}
          onChange={handleChange}
          style={{ marginRight: '6px' }}
        />
        {formatLabel(key)}
      </label>
    ))}
  </div>
);

// Format key names into readable labels
const formatLabel = (key: string) => {
  const map: any = {
    male: 'Male',
    female: 'Female',
    diverse: 'Diverse',
    age18_24: '18-24',
    age25_34: '25-34',
    age35_44: '35-44',
    age45_54: '45-54',
    age55_64: '55-64',
    age65_74: '65-74',
    age75_84: '75-84',
    age85: '85+',
    none: 'None',
    primary: 'Primary',
    secondary: 'Secondary',
    university: 'University',
    employed: 'Employed',
    selfEmployed: 'Self-Employed',
    unemployed: 'Unemployed',
    retired: 'Retired',
    low: 'Low',
    medium: 'Medium',
    high: 'High',
  };
  return map[key] || key;
};

// Styles
const iconStyle: React.CSSProperties = {
  width: '48px',
  height: '48px',
  borderRadius: '12px',
  border: 'none',
  fontSize: '20px',
  cursor: 'pointer',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
};

const dropdownStyle: React.CSSProperties = {
  marginTop: '8px',
  padding: '8px',
  fontSize: '14px',
  borderRadius: '6px',
  border: '1px solid #ccc',
  width: '100%',
  boxSizing: 'border-box',
};

export default App;
