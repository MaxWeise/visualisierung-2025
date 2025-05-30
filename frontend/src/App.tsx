import React, { useState } from 'react';
import EuropeMap from './components/EuropeMap';
import RadarDiagram from './components/RadarDiagram';
import StackedBarPage from './components/StackedBarChart';
import HomePage from './components/Homepage';

function App() {
  const [view, setView] = useState<'homepage' | 'map' | 'radar' | 'chart'>('map');
  const [selectedOption, setSelectedOption] = useState('');
  const [gender, setGender] = useState({ male: true, female: true, diverse: true });
  const [age, setAge] = useState({ age18_24: true, age25_34: true, age35_44: true, age45_54: true, age55_64: true, age65_74: true, age75_84: true, age85: true });
  const [education, setEducation] = useState({ none: true, primary: true, secondary: true, university: true });
  const [profession, setProfession] = useState({ employed: true, selfEmployed: true, unemployed: true, retired: true });
  const [income, setIncome] = useState({ low: true, medium: true, high: true });

  const [showPopup, setShowPopup] = useState(true);

  const handleChange = (setFn: any) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setFn((prev: any) => ({
      ...prev,
      [e.target.name]: e.target.checked
    }));
  };

  return (
    <>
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
              <button onClick={() => setShowPopup(false)} style={{
                backgroundColor: '#444444',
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
          borderRight: '1px solidrgb(150, 37, 37)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          paddingTop: '30px',
          gap: '20px',
          boxShadow: '2px 0 4px rgba(0, 0, 0, 0)',
        }}>
          {['homepage' , 'map', 'radar', 'chart'].map((v) => (
            <button
              key={v}
              onClick={() => setView(v as typeof view)}
              style={{
                ...iconStyle,
                backgroundColor: view === v ? '#4f46e5' : '#f1f1f1',
                color: view === v ? '#fff' : '#555',
                transition: 'all 0.3s ease',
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
          borderRight: '1px solidrgb(158, 24, 24)',
          overflowY: 'auto',
          boxShadow: '2px 0 4px rgba(0,0,0,0.02)',
        }}>
          <label style={{ fontSize: '16px', fontWeight: 600, marginBottom: '10px', display: 'block' }}>
            What would you like to analyze?
          </label>
          <select style={dropdownStyle} value={selectedOption} onChange={(e) => setSelectedOption(e.target.value)}>
            <option value="">Choose an option</option>
            <option value="happiness">Happiness since COVID</option>
            <option value="politicalClimate">Political climate change since COVID</option>
          </select>

          {renderCheckboxGroup('Gender', gender, handleChange(setGender), ['male', 'female', 'diverse'])}
          {renderCheckboxGroup('Age', age, handleChange(setAge), ['age18_24', 'age25_34', 'age35_44', 'age45_54'])}
          {renderCheckboxGroup('Education', education, handleChange(setEducation), ['none', 'primary', 'secondary', 'university'])}
          {renderCheckboxGroup('Profession', profession, handleChange(setProfession), ['employed', 'selfEmployed', 'unemployed', 'retired'])}
          {renderCheckboxGroup('Income', income, handleChange(setIncome), ['low', 'medium', 'high'])}
        </div>

        {/* Main View */}
        <div style={{ flexGrow: 1, padding: '20px', overflowY: 'auto' }}>
          {view === 'homepage' && <HomePage />}
          {view === 'map' && <EuropeMap />}
          {view === 'radar' && <RadarDiagram />}
          {view === 'chart' && <StackedBarPage />}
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

// Helper: Format key names into readable labels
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
