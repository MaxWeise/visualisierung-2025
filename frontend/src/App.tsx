import React, { useState } from 'react';
import EuropeMap from './components/EuropeMap';
import NetworkDiagram from './components/Netzdiagramm';

function App() {
  const [view, setView] = useState<'map' | 'network'>('map'); // View-State
  const [selectedOption, setSelectedOption] = useState(''); // Dropdown-State
  const [gender, setGender] = useState<{ male: boolean, female: boolean, diverse: boolean }>({
    male: false,
    female: false,
    diverse: false,
  });

  const [age, setAge] = useState<{ age18_24: boolean, age25_34: boolean, age35_44: boolean }>({
    age18_24: false,
    age25_34: false,
    age35_44: false,
  });

  const [education, setEducation] = useState<{ none: boolean, primary: boolean, secondary: boolean, university: boolean }>({
    none: false,
    primary: false,
    secondary: false,
    university: false,
  });

  const [profession, setProfession] = useState<{ employed: boolean, selfEmployed: boolean, unemployed: boolean, retired: boolean }>({
    employed: false,
    selfEmployed: false,
    unemployed: false,
    retired: false,
  });

  const [income, setIncome] = useState<{ low: boolean, medium: boolean, high: boolean }>({
    low: false,
    medium: false,
    high: false,
  });

  const handleDropdownChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedOption(event.target.value);
  };

  const handleGenderChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setGender({
      ...gender,
      [event.target.name]: event.target.checked
    });
  };

  const handleAgeChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setAge({
      ...age,
      [event.target.name]: event.target.checked
    });
  };

  const handleEducationChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setEducation({
      ...education,
      [event.target.name]: event.target.checked
    });
  };

  const handleProfessionChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setProfession({
      ...profession,
      [event.target.name]: event.target.checked
    });
  };

  const handleIncomeChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setIncome({
      ...income,
      [event.target.name]: event.target.checked
    });
  };

  return (
    <div style={{ display: 'flex', height: '100vh', fontFamily: 'sans-serif' }}>
      {/* Linke Sidebar mit Icons */}
      <div style={{
        width: '100px',
        minWidth: '100px',
        maxWidth: '100px',
        boxSizing: 'border-box',
        background: '#f0f0f0',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        paddingTop: '40px',
        gap: '30px',
        borderRight: '1px solid #ccc'
      }}>
        <div
          style={iconStyle}
          onClick={() => setView('map')}
          className={view === 'map' ? 'active' : ''}
        >
          🗺️
        </div>
        <div
          style={iconStyle}
          onClick={() => setView('network')}
          className={view === 'network' ? 'active' : ''}
        >
          🕸️
        </div>
      </div>

      {/* Filter- und Dropdown-Leiste */}
      <div style={{
        width: '300px', // Breite des Filterbereichs
        minWidth: '300px',
        maxWidth: '300px',
        boxSizing: 'border-box',
        background: '#fafafa',
        padding: '40px 20px',
        display: 'flex',
        flexDirection: 'column',
        gap: '20px',
        borderRight: '1px solid #ccc'
      }}>
        {/* Dropdown-Menü mit der Frage */}
        <label style={{ fontSize: '16px', fontWeight: 'bold' }}>
          Was möchtest du Untersuchen?
        </label>
        <select style={dropdownStyle} value={selectedOption} onChange={handleDropdownChange}>
          <option value="">Wählen Sie eine Option</option>
          <option value="map">Karte</option>
          <option value="network">Netzdiagramm</option>
        </select>

        {/* Gender Filter */}
        <div>
          <h4>Geschlecht:</h4>
          <label>
            <input
              type="checkbox"
              name="male"
              checked={gender.male}
              onChange={handleGenderChange}
            />
            Männlich
          </label>
          <label>
            <input
              type="checkbox"
              name="female"
              checked={gender.female}
              onChange={handleGenderChange}
            />
            Weiblich
          </label>
          <label>
            <input
              type="checkbox"
              name="diverse"
              checked={gender.diverse}
              onChange={handleGenderChange}
            />
            Divers
          </label>
        </div>

        {/* Age Filter */}
        <div>
          <h4>Alter:</h4>
          <label>
            <input
              type="checkbox"
              name="age18_24"
              checked={age.age18_24}
              onChange={handleAgeChange}
            />
            18–24
          </label>
          <label>
            <input
              type="checkbox"
              name="age25_34"
              checked={age.age25_34}
              onChange={handleAgeChange}
            />
            25–34
          </label>
          <label>
            <input
              type="checkbox"
              name="age35_44"
              checked={age.age35_44}
              onChange={handleAgeChange}
            />
            35–44
          </label>
        </div>

        {/* Education Filter */}
        <div>
          <h4>Bildung:</h4>
          <label>
            <input
              type="checkbox"
              name="none"
              checked={education.none}
              onChange={handleEducationChange}
            />
            Keine
          </label>
          <label>
            <input
              type="checkbox"
              name="primary"
              checked={education.primary}
              onChange={handleEducationChange}
            />
            Grundschule
          </label>
          <label>
            <input
              type="checkbox"
              name="secondary"
              checked={education.secondary}
              onChange={handleEducationChange}
            />
            Sekundarstufe
          </label>
          <label>
            <input
              type="checkbox"
              name="university"
              checked={education.university}
              onChange={handleEducationChange}
            />
            Universität
          </label>
        </div>

        {/* Profession Filter */}
        <div>
          <h4>Beruf:</h4>
          <label>
            <input
              type="checkbox"
              name="employed"
              checked={profession.employed}
              onChange={handleProfessionChange}
            />
            Angestellt
          </label>
          <label>
            <input
              type="checkbox"
              name="selfEmployed"
              checked={profession.selfEmployed}
              onChange={handleProfessionChange}
            />
            Selbstständig
          </label>
          <label>
            <input
              type="checkbox"
              name="unemployed"
              checked={profession.unemployed}
              onChange={handleProfessionChange}
            />
            Arbeitslos
          </label>
          <label>
            <input
              type="checkbox"
              name="retired"
              checked={profession.retired}
              onChange={handleProfessionChange}
            />
            Rentner
          </label>
        </div>

        {/* Income Filter */}
        <div>
          <h4>Einkommen:</h4>
          <label>
            <input
              type="checkbox"
              name="low"
              checked={income.low}
              onChange={handleIncomeChange}
            />
            Niedrig
          </label>
          <label>
            <input
              type="checkbox"
              name="medium"
              checked={income.medium}
              onChange={handleIncomeChange}
            />
            Mittel
          </label>
          <label>
            <input
              type="checkbox"
              name="high"
              checked={income.high}
              onChange={handleIncomeChange}
            />
            Hoch
          </label>
        </div>
      </div>

      {/* Dynamische Anzeige */}
      <div style={{ flexGrow: 1 }}>
        {view === 'map' && <EuropeMap />}
        {view === 'network' && <NetworkDiagram />}
      </div>
    </div>
  );
}

// 🔘 Styles
const iconStyle = {
  width: '50px',
  height: '50px',
  background: '#e0e0e0',
  borderRadius: '8px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  cursor: 'pointer',
  fontSize: '24px'
};

const dropdownStyle = {
  marginTop: '8px',
  padding: '5px',
  fontSize: '14px',
  width: '100%'  // Gleiche Breite wie andere Filter
};

export default App;
