/**
 * ==========================================================
 * App.tsx
 * ----------------------------------------------------------
 * Created on:   06.05.2025
 * Author:       Oliver Gottwald
 *
 * Description:
 * 
 * ==========================================================
 */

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

const styles = {
  overlay: {
    position: 'fixed' as const,
    inset: 0,
    backgroundColor: 'rgba(0,0,0,0.5)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 50,
  },
  popup: {
    backgroundColor: '#fff',
    padding: 24,
    borderRadius: 12,
    boxShadow: '0 4px 20px rgba(0,0,0,0.2)',
    maxWidth: 320,
    textAlign: 'center' as const,
  },
  buttonPrimary: {
    backgroundColor: '#5c6ac4',
    color: 'white',
    border: 'none',
    padding: '12px 24px',
    borderRadius: 10,
    cursor: 'pointer',
    fontWeight: 600,
    fontSize: 16,
    marginRight: 12,
    transition: 'background-color 0.3s ease',
  },
  buttonPrimaryHover: {
    backgroundColor: '#4957a0',
  },
  buttonSecondary: {
    backgroundColor: '#ddd',
    color: '#444',
    border: 'none',
    padding: '12px 24px',
    borderRadius: 10,
    cursor: 'pointer',
    fontWeight: 600,
    fontSize: 16,
    transition: 'background-color 0.3s ease',
  },
  buttonSecondaryHover: {
    backgroundColor: '#bbb',
  },
  appContainer: {
    display: 'flex',
    height: '100vh',
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    backgroundColor: '#f9fafb',
  },
  sidebar: {
    width: 88,
    backgroundColor: '#fff',
    display: 'flex',
    flexDirection: 'column' as const,
    alignItems: 'center',
    paddingTop: 40,
    gap: 28,
    boxShadow: '2px 0 10px rgba(0,0,0,0.07)',
    borderTopRightRadius: 14,
    borderBottomRightRadius: 14,
  },
  sidebarButton: {
    width: 56,
    height: 56,
    borderRadius: 16,
    border: 'none',
    fontSize: 26,
    cursor: 'pointer',
    backgroundColor: '#f3f4f6',
    color: '#555',
    boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'all 0.3s ease',
  },
  sidebarButtonActive: {
    backgroundColor: '#5c6ac4',
    color: '#fff',
    boxShadow: '0 4px 15px rgba(92,106,196,0.6)',
  },
  filtersContainer: {
    width: 280,
    backgroundColor: '#fff',
    padding: 24,
    borderLeft: '1px solid #e5e7eb',
    overflowY: 'auto' as const,
  },
  filterGroup: {
    marginTop: 20,
  },
  filterTitle: {
    fontSize: 14,
    fontWeight: 600,
    color: '#374151',
    marginBottom: 8,
  },
  checkboxLabel: {
    display: 'flex',
    alignItems: 'center',
    marginBottom: 6,
    fontSize: 14,
    color: '#4b5563',
    cursor: 'pointer',
    userSelect: 'none' as const,
  },
  checkboxInput: {
    marginRight: 8,
    cursor: 'pointer',
  },
  selectAnalysis: {
    width: '100%',
    padding: '8px 12px',
    fontSize: 15,
    borderRadius: 8,
    border: '1.5px solid #d1d5db',
    marginBottom: 24,
    outline: 'none',
    transition: 'border-color 0.3s ease',
  },
  selectAnalysisFocus: {
    borderColor: '#5c6ac4',
    boxShadow: '0 0 6px rgba(92,106,196,0.4)',
  },
  applyFilterButton: {
    marginTop: 28,
    width: '100%',
    backgroundColor: '#5c6ac4',
    color: 'white',
    border: 'none',
    padding: '12px 0',
    borderRadius: 10,
    fontWeight: 600,
    fontSize: 16,
    cursor: 'pointer',
    boxShadow: '0 4px 12px rgba(92,106,196,0.5)',
    transition: 'background-color 0.3s ease',
  },
  applyFilterButtonHover: {
    backgroundColor: '#4957a0',
  },
  postStatusSuccess: {
    marginTop: 16,
    fontSize: 13,
    color: '#16a34a',
    fontWeight: 600,
  },
  postStatusError: {
    marginTop: 16,
    fontSize: 13,
    color: '#dc2626',
    fontWeight: 600,
  },
  mainContent: {
    flexGrow: 1,
    padding: 24,
    overflowY: 'auto' as const,
  },
};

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
    unemployed: true,
    retired: true,
  });
  const [income, setIncome] = useState({ low: true, medium: true, high: true });

  const [data, setData] = useState<any>(null);
  const [showPopup, setShowPopup] = useState(true);
  const [runTour, setRunTour] = useState(false);

  const [postStatus, setPostStatus] = useState<string | null>(null);
  const [filterError, setFilterError] = useState<string | null>(null);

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
      } catch (error) {
        console.error('Error fetching data:', error);
        setData(null);
      }
    };

    fetchData();
  }, [selectedOption]);

  const handlePostFilter = async () => {
    const filterGroups = { gender, age, education, profession, income };

    // Validierung: Mindestens ein Haken pro Kategorie
    for (const [category, values] of Object.entries(filterGroups)) {
      const anySelected = Object.values(values).some((v) => v);
      if (!anySelected) {
        setFilterError(`Please select at least one option in "${formatKeyLabel(category)}".`);
        setPostStatus(null);
        return;
      }
    }

    setFilterError(null); // Fehler zurücksetzen, wenn alle Kategorien gültig sind

    const body = {
      selected_object: selectedOption,
      ...filterGroups,
    };

    try {
      const response = await postFilter(body);

      setPostStatus('Filter applied successfully!');
      setTimeout(() => setPostStatus(null), 3000);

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
    } catch (error) {
      console.error('Failed to post filter data', error);
      setPostStatus('Failed to apply filter.');
      setTimeout(() => setPostStatus(null), 3000);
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

  // Hover states for buttons
  const [hoveredButton, setHoveredButton] = useState<string | null>(null);
  const [hoveredApplyButton, setHoveredApplyButton] = useState(false);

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
        <div style={styles.overlay}>
          <div style={styles.popup}>
            <p style={{ marginBottom: 24, fontSize: 18, fontWeight: 600 }}>
              Would you like a tour of this site?
            </p>
            <button
              style={{ ...styles.buttonPrimary }}
              onClick={handleStartTour}
              onMouseEnter={() => setHoveredButton('startTour')}
              onMouseLeave={() => setHoveredButton(null)}
            >
              Yes, please
            </button>
            <button
              style={{ ...styles.buttonSecondary }}
              onClick={() => setShowPopup(false)}
              onMouseEnter={() => setHoveredButton('noThanks')}
              onMouseLeave={() => setHoveredButton(null)}
            >
              No, thanks
            </button>
          </div>
        </div>
      )}

      <div style={styles.appContainer}>
        <nav style={styles.sidebar}>
          <button
            className="sidebar-homepage"
            style={{
              ...styles.sidebarButton,
              ...(view === 'homepage' ? styles.sidebarButtonActive : {}),
            }}
            onClick={() => setView('homepage')}
            title="Homepage"
          >
            🏠
          </button>
          <button
            className="sidebar-map"
            style={{
              ...styles.sidebarButton,
              ...(view === 'map' ? styles.sidebarButtonActive : {}),
            }}
            onClick={() => setView('map')}
            title="Map"
          >
            🗺️
          </button>
          <button
            className="sidebar-radar"
            style={{
              ...styles.sidebarButton,
              ...(view === 'radar' ? styles.sidebarButtonActive : {}),
            }}
            onClick={() => setView('radar')}
            title="Radar Diagram"
          >
            📈
          </button>
          <button
            className="sidebar-chart"
            style={{
              ...styles.sidebarButton,
              ...(view === 'chart' ? styles.sidebarButtonActive : {}),
            }}
            onClick={() => setView('chart')}
            title="Stacked Bar Chart"
          >
            📊
          </button>
        </nav>

        <section style={styles.filtersContainer}>
          <select
            className="select-analysis"
            value={selectedOption}
            onChange={(e) => setSelectedOption(e.target.value)}
            style={styles.selectAnalysis}
          >
            <option value="">-- Select analysis --</option>
            <option value="happiness">Happiness</option>
            <option value="politicalClimate">Political Climate</option>
            <option value="parties">Parties</option>
          </select>

          <div className="filter-gender" style={styles.filterGroup}>
            <div style={styles.filterTitle}>Gender</div>
            {Object.entries(gender).map(([key, value]) => (
              <label key={key} style={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  name={key}
                  checked={value}
                  onChange={handleChange(setGender)}
                  style={styles.checkboxInput}
                />
                {formatKeyLabel(key)}
              </label>
            ))}
          </div>

          <div className="filter-age" style={styles.filterGroup}>
            <div style={styles.filterTitle}>Age</div>
            {Object.entries(age).map(([key, value]) => (
              <label key={key} style={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  name={key}
                  checked={value}
                  onChange={handleChange(setAge)}
                  style={styles.checkboxInput}
                />
                {formatKeyLabel(key)}
              </label>
            ))}
          </div>

          <div className="filter-education" style={styles.filterGroup}>
            <div style={styles.filterTitle}>Education</div>
            {Object.entries(education).map(([key, value]) => (
              <label key={key} style={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  name={key}
                  checked={value}
                  onChange={handleChange(setEducation)}
                  style={styles.checkboxInput}
                />
                {formatKeyLabel(key)}
              </label>
            ))}
          </div>

          <div className="filter-profession" style={styles.filterGroup}>
            <div style={styles.filterTitle}>Profession</div>
            {Object.entries(profession).map(([key, value]) => (
              <label key={key} style={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  name={key}
                  checked={value}
                  onChange={handleChange(setProfession)}
                  style={styles.checkboxInput}
                />
                {formatKeyLabel(key)}
              </label>
            ))}
          </div>

          <div className="filter-income" style={styles.filterGroup}>
            <div style={styles.filterTitle}>Income</div>
            {Object.entries(income).map(([key, value]) => (
              <label key={key} style={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  name={key}
                  checked={value}
                  onChange={handleChange(setIncome)}
                  style={styles.checkboxInput}
                />
                {formatKeyLabel(key)}
              </label>
            ))}
          </div>

          <button
            style={{
              ...styles.applyFilterButton,
              ...(hoveredApplyButton ? styles.applyFilterButtonHover : {}),
            }}
            onClick={handlePostFilter}
            onMouseEnter={() => setHoveredApplyButton(true)}
            onMouseLeave={() => setHoveredApplyButton(false)}
          >
            Apply Filter
          </button>

          {postStatus && !filterError && (
            <div style={styles.postStatusSuccess}>{postStatus}</div>
          )}
          {filterError && <div style={styles.postStatusError}>{filterError}</div>}
        </section>

        <main style={styles.mainContent}>
          {view === 'homepage' && <HomePage />}
          {view === 'map' && <EuropeMap data={data} />}
          {view === 'radar' && <RadarDiagram data={data} />}
          {view === 'chart' && <StackedBarPage data={data} />}
        </main>
      </div>
    </>
  );
}

function formatKeyLabel(key: string): string {
  // Hilfsfunktion um Keys wie 'age18_24' in lesbare Labels zu verwandeln
  if (key === 'male') return 'Male';
  if (key === 'female') return 'Female';
  if (key === 'diverse') return 'Diverse';

  if (key.startsWith('age')) {
    return key
      .replace('age', '')
      .replace('_', '-')
      .replace(/_/g, '')
      .replace(/-/g, '-');
  }

  // Bildung etc.
  switch (key) {
    case 'none':
      return 'None';
    case 'primary':
      return 'Primary';
    case 'secondary':
      return 'Secondary';
    case 'university':
      return 'University';
    case 'employed':
      return 'Employed';
    case 'unemployed':
      return 'Unemployed';
    case 'retired':
      return 'Retired';
    case 'low':
      return 'Low';
    case 'medium':
      return 'Medium';
    case 'high':
      return 'High';
  }

  // fallback: Schlüssel als Text, erstes Wort groß
  return key.charAt(0).toUpperCase() + key.slice(1);
}

export default App;
