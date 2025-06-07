/**
 * ==========================================================
 * App
 * ----------------------------------------------------------
 * Created on:   10.05.2025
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
    selfEmployed: true,
    unemployed: true,
    retired: true,
  });
  const [income, setIncome] = useState({ low: true, medium: true, high: true });

  const [data, setData] = useState<any>(null);
  const [showPopup, setShowPopup] = useState(true);
  const [runTour, setRunTour] = useState(false);

  const [postStatus, setPostStatus] = useState<string | null>(null);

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
              Would you like a tour of the tool?
            </p>
            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <button
                style={{
                  ...styles.buttonPrimary,
                  ...(hoveredApplyButton ? styles.buttonPrimaryHover : {}),
                }}
                onClick={handleStartTour}
                onMouseEnter={() => setHoveredApplyButton(true)}
                onMouseLeave={() => setHoveredApplyButton(false)}
              >
                Yes
              </button>
              <button
                style={{
                  ...styles.buttonSecondary,
                  ...(hoveredButton === 'no' ? styles.buttonSecondaryHover : {}),
                }}
                onClick={() => setShowPopup(false)}
                onMouseEnter={() => setHoveredButton('no')}
                onMouseLeave={() => setHoveredButton(null)}
              >
                No
              </button>
            </div>
          </div>
        </div>
      )}

      <div style={styles.appContainer}>
        {/* Sidebar */}
        <nav style={styles.sidebar}>
          {['homepage', 'map', 'radar', 'chart'].map((v) => {
            const isActive = view === v;
            return (
              <button
                key={v}
                className={`sidebar-${v}`}
                aria-label={v}
                onClick={() => setView(v as typeof view)}
                style={{
                  ...styles.sidebarButton,
                  ...(isActive ? styles.sidebarButtonActive : {}),
                }}
                onMouseEnter={(e) => {
                  if (!isActive) e.currentTarget.style.backgroundColor = '#e3e5f5';
                }}
                onMouseLeave={(e) => {
                  if (!isActive) e.currentTarget.style.backgroundColor = '#f3f4f6';
                }}
              >
                {v === 'homepage'
                  ? '🏠'
                  : v === 'map'
                  ? '🗺️'
                  : v === 'radar'
                  ? '🕸️'
                  : '📊'}
              </button>
            );
          })}
        </nav>

        {/* Filters */}
        <aside style={styles.filtersContainer}>
          <label htmlFor="analysis-select" style={{ ...styles.filterTitle, marginBottom: 8 }} className="select-analysis">
            What would you like to analyze?
          </label>
          <select
            id="analysis-select"
            className="select-analysis"
            value={selectedOption}
            onChange={(e) => setSelectedOption(e.target.value)}
            style={styles.selectAnalysis}
            onFocus={(e) =>
              (e.currentTarget.style.borderColor = styles.selectAnalysisFocus.borderColor)
            }
            onBlur={(e) => (e.currentTarget.style.borderColor = '#d1d5db')}
          >
            <option value="">Choose an option</option>
            <option value="happiness">Happiness</option>
            <option value="politicalClimate">Trust in politics</option>
            <option value="parties">Parties</option>
          </select>

          <div className="filter-gender" style={styles.filterGroup}>
            {renderCheckboxGroup('Gender', gender, handleChange(setGender), [
              'male',
              'female',
              'diverse',
            ])}
          </div>
          <div className="filter-age" style={styles.filterGroup}>
            {renderCheckboxGroup(
              'Age',
              age,
              handleChange(setAge),
              [
                'age18_24',
                'age25_34',
                'age35_44',
                'age45_54',
                'age55_64',
                'age65_74',
                'age75_84',
                'age85',
              ]
            )}
          </div>
          <div className="filter-education" style={styles.filterGroup}>
            {renderCheckboxGroup('Education', education, handleChange(setEducation), [
              'none',
              'primary',
              'secondary',
              'university',
            ])}
          </div>
          <div className="filter-profession" style={styles.filterGroup}>
            {renderCheckboxGroup('Profession', profession, handleChange(setProfession), [
              'employed',
              'selfEmployed',
              'unemployed',
              'retired',
            ])}
          </div>
          <div className="filter-income" style={styles.filterGroup}>
            {renderCheckboxGroup('Income', income, handleChange(setIncome), [
              'low',
              'medium',
              'high',
            ])}
          </div>

          <button
            onClick={handlePostFilter}
            style={{
              ...styles.applyFilterButton,
              ...(hoveredApplyButton ? styles.applyFilterButtonHover : {}),
            }}
            onMouseEnter={() => setHoveredApplyButton(true)}
            onMouseLeave={() => setHoveredApplyButton(false)}
          >
            Apply Filter
          </button>

          {postStatus && (
            <div
              style={
                postStatus.includes('Failed')
                  ? styles.postStatusError
                  : styles.postStatusSuccess
              }
            >
              {postStatus}
            </div>
          )}
        </aside>

        {/* Main Content */}
        <main style={styles.mainContent}>
          {view === 'homepage' && <HomePage />}
          {view === 'map' && data && <EuropeMap data={data} />}
          {view === 'radar' && data && <RadarDiagram data={data} />}
          {view === 'chart' && data && <StackedBarPage data={data} />}
          {!data && view !== 'homepage' && (
            <p style={{ color: '#666', fontSize: 16 }}>
              Please select an analysis option above.
            </p>
          )}
        </main>
      </div>
    </>
  );
}

// Helper to render checkbox groups dynamically
function renderCheckboxGroup(
  label: string,
  stateObj: Record<string, boolean>,
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void,
  keys: string[]
) {
  return (
    <>
      <p style={styles.filterTitle}>{label}</p>
      {keys.map((key) => (
        <label key={key} style={styles.checkboxLabel}>
          <input
            type="checkbox"
            name={key}
            checked={stateObj[key]}
            onChange={onChange}
            style={styles.checkboxInput}
          />
          {formatKeyLabel(key)}
        </label>
      ))}
    </>
  );
}

// Format keys into user-friendly labels
function formatKeyLabel(key: string) {
  return key
    .replace(/([A-Z])/g, ' $1')
    .replace(/_/g, ' ')
    .replace(/\b\w/g, (l) => l.toUpperCase());
}

export default App;
