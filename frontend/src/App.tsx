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
  fetchPartiesOrientationData,
  fetchCoronaData,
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
    userSelect: 'none' as const,
  },
  sidebarButtonActive: {
    backgroundColor: '#5c6ac4',
    color: '#fff',
    boxShadow: '0 4px 15px rgba(92,106,196,0.6)',
  },
  sidebarButtonDisabled: {
    cursor: 'not-allowed',
    color: '#a1a1aa',
    backgroundColor: '#e5e7eb',
    boxShadow: 'none',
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
          case 'parties': {     
             jsonData = await fetchPartiesOrientationData();
            break;
          }
          case 'corona':
            jsonData = await fetchCoronaData();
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

    for (const [category, values] of Object.entries(filterGroups)) {
      const anySelected = Object.values(values).some((v) => v);
      if (!anySelected) {
        setFilterError(`Please select at least one option in "${formatKeyLabel(category)}".`);
        setPostStatus(null);
        return;
      }
    }

    setFilterError(null);

    const body = {
      selected_object: selectedOption,
      ...filterGroups,
    };

    try {
      await postFilter(body);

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
        case 'corona':
          jsonData = await fetchCoronaData();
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
    { target: '.sidebar-homepage', content: 'The landing page shows general information about the project, the objectives and where the data comes from.' },
    { target: '.sidebar-map', content: 'In this tab, the data is displayed on a choropleth map. This shows Europe divided into the countries.' },
    { target: '.sidebar-radar', content: 'Here, data can be compared using radar charts to enable a more detailed analysis of individual countries.' },
    { target: '.sidebar-chart', content: 'This tab displays bar charts for a better comparison.' },
    { target: '.select-analysis', content: 'Here you can choose one of the different topics.' },
    { target: '.filter-gender', content: 'Filter by gender' },
    { target: '.filter-age', content: 'Filter by age Group' },
    { target: '.filter-education', content: 'Filter according to education' },
    { target: '.filter-profession', content: 'Filter according to professional Status.' },
    { target: '.filter-income', content: 'Filter by income' },
  ];

  // Hover states for buttons
  const [hoveredButton, setHoveredButton] = useState<string | null>(null);
  const [hoveredApplyButton, setHoveredApplyButton] = useState(false);

  // Hilfsfunktion: Deaktiviert Sidebar-Buttons außer Homepage, wenn "parties" ausgewählt ist
  const isSidebarButtonDisabled = (btnView: typeof view) => {
    if (selectedOption === 'parties') {
      return btnView === 'map' || btnView === 'radar';
    }
    return false;
  };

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
        <aside style={styles.sidebar}>
          <button
            className="sidebar-homepage"
            style={{
              ...styles.sidebarButton,
              ...(view === 'homepage' ? styles.sidebarButtonActive : {}),
              ...(isSidebarButtonDisabled('homepage') ? styles.sidebarButtonDisabled : {}),
            }}
            onClick={() => !isSidebarButtonDisabled('homepage') && setView('homepage')}
            disabled={isSidebarButtonDisabled('homepage')}
            title={isSidebarButtonDisabled('homepage') ? 'Disabled for Parties selection' : 'Homepage'}
          >
            🏠
          </button>

          <button
            className="sidebar-map"
            style={{
              ...styles.sidebarButton,
              ...(view === 'map' ? styles.sidebarButtonActive : {}),
              ...(isSidebarButtonDisabled('map') ? styles.sidebarButtonDisabled : {}),
            }}
            onClick={() => !isSidebarButtonDisabled('map') && setView('map')}
            disabled={isSidebarButtonDisabled('map')}
            title={isSidebarButtonDisabled('map') ? 'Disabled for Parties selection' : 'Europe Map'}
          >
            🗺️
          </button>

          <button
            className="sidebar-radar"
            style={{
              ...styles.sidebarButton,
              ...(view === 'radar' ? styles.sidebarButtonActive : {}),
              ...(isSidebarButtonDisabled('radar') ? styles.sidebarButtonDisabled : {}),
            }}
            onClick={() => !isSidebarButtonDisabled('radar') && setView('radar')}
            disabled={isSidebarButtonDisabled('radar')}
            title={isSidebarButtonDisabled('radar') ? 'Disabled for Parties selection' : 'Radar Diagram'}
          >
            📡
          </button>

          <button
            className="sidebar-chart"
            style={{
              ...styles.sidebarButton,
              ...(view === 'chart' ? styles.sidebarButtonActive : {}),
              ...(isSidebarButtonDisabled('chart') ? styles.sidebarButtonDisabled : {}),
            }}
            onClick={() => !isSidebarButtonDisabled('chart') && setView('chart')}
            disabled={isSidebarButtonDisabled('chart')}
            title={isSidebarButtonDisabled('chart') ? 'Disabled for Parties selection' : 'Stacked Bar Chart'}
          >
            📊
          </button>
        </aside>

        <aside style={styles.filtersContainer}>
          <select
            className="select-analysis"
            value={selectedOption}
            onChange={(e) => setSelectedOption(e.target.value)}
            style={styles.selectAnalysis}
          >
            <option value="" disabled>
              Select Analysis
            </option>
            <option value="happiness">Happiness</option>
            <option value="politicalClimate">Political Climate</option>
            <option value="parties">Parties</option>
            <option value="corona">Corona</option>
          </select>

          <div className="filter-gender" style={styles.filterGroup}>
            <div style={styles.filterTitle}>Gender</div>
            {Object.entries(gender).map(([key, checked]) => (
              <label key={key} style={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  name={key}
                  checked={checked}
                  onChange={handleChange(setGender)}
                  style={styles.checkboxInput}
                />
                {formatKeyLabel(key)}
              </label>
            ))}
          </div>

          <div className="filter-age" style={styles.filterGroup}>
            <div style={styles.filterTitle}>Age</div>
            {Object.entries(age).map(([key, checked]) => (
              <label key={key} style={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  name={key}
                  checked={checked}
                  onChange={handleChange(setAge)}
                  style={styles.checkboxInput}
                />
                {formatKeyLabel(key)}
              </label>
            ))}
          </div>

          <div className="filter-education" style={styles.filterGroup}>
            <div style={styles.filterTitle}>Education</div>
            {Object.entries(education).map(([key, checked]) => (
              <label key={key} style={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  name={key}
                  checked={checked}
                  onChange={handleChange(setEducation)}
                  style={styles.checkboxInput}
                />
                {formatKeyLabel(key)}
              </label>
            ))}
          </div>

          <div className="filter-profession" style={styles.filterGroup}>
            <div style={styles.filterTitle}>Profession</div>
            {Object.entries(profession).map(([key, checked]) => (
              <label key={key} style={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  name={key}
                  checked={checked}
                  onChange={handleChange(setProfession)}
                  style={styles.checkboxInput}
                />
                {formatKeyLabel(key)}
              </label>
            ))}
          </div>

          <div className="filter-income" style={styles.filterGroup}>
            <div style={styles.filterTitle}>Income</div>
            {Object.entries(income).map(([key, checked]) => (
              <label key={key} style={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  name={key}
                  checked={checked}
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

          {filterError && <p style={{ color: '#dc2626', marginTop: 12 }}>{filterError}</p>}
          {postStatus && (
            <p
              style={
                postStatus.includes('successfully')
                  ? styles.postStatusSuccess
                  : styles.postStatusError
              }
            >
              {postStatus}
            </p>
          )}
        </aside>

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
  const mapLabels: Record<string, string> = {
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
    unemployed: 'Unemployed',
    retired: 'Retired',
    low: 'Low',
    medium: 'Medium',
    high: 'High',
  };

  return mapLabels[key] ?? key;
}

export default App;
