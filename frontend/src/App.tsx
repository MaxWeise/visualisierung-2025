import React, { useState, useEffect } from 'react';
import Joyride from 'react-joyride';
import EuropeMap from './components/EuropeMap';
import RadarDiagram from './components/RadarDiagram';
import StackedBarPage from './components/StackedBarChart';
import HomePage from './components/Homepage';

import {
  fetchHappinessData,
  fetchPoliticalClimateData,
  fetchPartiesData,
  postFilter,
} from './api';

function App() {
  const [view, setView] = useState<'homepage' | 'map' | 'radar' | 'chart'>('homepage');
  const [selectedOption, setSelectedOption] = useState('');
  const [gender, setGender] = useState({ male: true, female: true, diverse: true });
  const [age, setAge] = useState({
    age18_24: true,
    age25_34: true,
    age35_44: true,
    age45_54: true,
    age55_64: true,
    age65_74: true,
    age75_84: true,
    age85: true,
  });
  const [education, setEducation] = useState({
    none: true,
    primary: true,
    secondary: true,
    university: true,
  });
  const [profession, setProfession] = useState({
    employed: true,
    selfEmployed: true,
    unemployed: true,
    retired: true,
  });
  const [income, setIncome] = useState({ low: true, medium: true, high: true });

  const [data, setData] = useState<any>(null);
  const [showPopup, setShowPopup] = useState(true);
  const [runTour, setRunTour] = useState(false);

  const handleChange = (setFn: any) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setFn((prev: any) => ({
      ...prev,
      [e.target.name]: e.target.checked,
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

  const handlePostFilter = async () => {
  const body = {
    selected_object: selectedOption,
    gender,
    age,
    education,
    profession,
    income,
  };

  try {
    const response = await postFilter(body);
    console.log('POST response:', response);
    alert('Filter posted successfully!');

    // Direkt nach erfolgreichem POST: passende Daten laden (GET)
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
    console.log('Loaded data after POST for', selectedOption, jsonData);

  } catch (error) {
    console.error('Failed to post filter data', error);
    alert('Failed to post filter data');
  }
};


  const tourSteps = [
    { target: '.sidebar-homepage', content: 'Homepage zeigt allgemeine Informationen.' },
    { target: '.sidebar-map', content: 'Hier siehst du Daten auf einer Europakarte.' },
    { target: '.sidebar-radar', content: 'Vergleiche Werte im Radar-Diagramm.' },
    { target: '.sidebar-chart', content: 'Sieh dir Balkendiagramme an.' },
    { target: '.select-analysis', content: 'Wähle eine Analyse aus.' },
    { target: '.filter-gender', content: 'Filtere nach Geschlecht.' },
    { target: '.filter-age', content: 'Filtere nach Altersgruppen.' },
    { target: '.filter-education', content: 'Filtere nach Bildung.' },
    { target: '.filter-profession', content: 'Filtere nach Beruf.' },
    { target: '.filter-income', content: 'Filtere nach Einkommen.' },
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
          top: 0, left: 0,
          width: '100vw', height: '100vh',
          backgroundColor: 'rgba(0, 0, 0, 0.4)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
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
              <button onClick={handleStartTour} style={buttonDark}>Yes</button>
              <button onClick={() => setShowPopup(false)} style={buttonLight}>No</button>
            </div>
          </div>
        </div>
      )}

      <div style={{ display: 'flex', height: '100vh', fontFamily: 'Inter, sans-serif', backgroundColor: '#f9f9f9' }}>
        {/* Sidebar */}
        <div style={sidebarStyle}>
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
        <div style={{ width: '280px', padding: '30px 20px', background: '#ffffff', overflowY: 'auto' }}>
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
            {renderCheckboxGroup('Age', age, handleChange(setAge), ['age18_24', 'age25_34', 'age35_44', 'age45_54', 'age55_64', 'age65_74', 'age75_84', 'age85'])}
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

          <button onClick={handlePostFilter} style={{ marginTop: '20px', ...buttonDark }}>
            Apply Filter
          </button>
        </div>

        {/* Main View */}
        <div style={{ flexGrow: 1, padding: '20px', overflowY: 'auto' }}>
          {view === 'homepage' && <HomePage />}
          {view === 'map' && data && <EuropeMap data={data} />}
          {view === 'radar' && data && <RadarDiagram data={data} />}
          {view === 'chart' && data && <StackedBarPage data={data} />}
        </div>
      </div>
    </>
  );
}

// Checkbox Groups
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

// Utils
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

const sidebarStyle: React.CSSProperties = {
  width: '80px',
  background: '#ffffff',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  paddingTop: '30px',
  gap: '20px',
};

const buttonDark: React.CSSProperties = {
  backgroundColor: '#4f46e5',
  color: '#fff',
  border: 'none',
  padding: '10px 16px',
  borderRadius: '6px',
  cursor: 'pointer',
  fontSize: '14px',
};

const buttonLight: React.CSSProperties = {
  backgroundColor: '#e0e0e0',
  color: '#333',
  border: 'none',
  padding: '10px 16px',
  borderRadius: '6px',
  cursor: 'pointer',
  fontSize: '14px',
};

export default App;
