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
  fetchDatasets,
  postDataset,
} from './api';

const styles = {
  overlay: {
    position: 'fixed' as const,
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 100,
  },
  loadingCircle: {
    border: '5px solid #f3f3f3',
    borderTop: '5px solid #5c6ac4',
    borderRadius: '50%',
    width: '50px',
    height: '50px',
    animation: 'spin 1s linear infinite',
  },
  popup: {
    backgroundColor: '#fff',
    padding: 24,
    borderRadius: 12,
    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.2)',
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
    boxShadow: '2px 0 10px rgba(0, 0, 0, 0.07)',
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
    boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'all 0.3s ease',
    userSelect: 'none' as const,
  },
  sidebarButtonActive: {
    backgroundColor: '#5c6ac4',
    color: '#fff',
    boxShadow: '0 4px 15px rgba(92, 106, 196, 0.6)',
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
    boxShadow: '0 0 6px rgba(92, 106, 196, 0.4)',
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
    boxShadow: '0 4px 12px rgba(92, 106, 196, 0.5)',
    transition: 'background-color 0.3s ease',
  },
  applyFilterButtonHover: {
    backgroundColor: '#4957a0',
  },
  infoButton: {
    width: '100%',
    backgroundColor: '#5c6ac4',
    color: 'white',
    border: 'none',
    padding: '12px 0',
    borderRadius: 10,
    fontWeight: 600,
    fontSize: 16,
    cursor: 'pointer',
    boxShadow: '0 4px 12px rgba(92, 106, 196, 0.5)',
    transition: 'background-color 0.3s ease',
    marginBottom: 24,
  },
  infoButtonDisabled: {
    backgroundColor: '#e5e7eb',
    color: '#a1a1aa',
    cursor: 'not-allowed',
    boxShadow: 'none',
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
  infoPopup: {
    position: 'fixed' as const,
    left: 0,
    top: 0,
    bottom: 0,
    width: 280,
    backgroundColor: '#fff',
    padding: 24,
    borderRight: '1px solid #e5e7eb',
    overflowY: 'auto' as const,
    zIndex: 100,
    boxShadow: '2px 0 10px rgba(0, 0, 0, 0.1)',
  },
  closeButton: {
    backgroundColor: '#dc2626',
    color: 'white',
    border: 'none',
    padding: '8px 16px',
    borderRadius: 8,
    cursor: 'pointer',
    fontWeight: 600,
    fontSize: 14,
    marginTop: 20,
  },
  infoText: {
    fontSize: 14,
    color: '#374151',
    marginBottom: 10,
    textAlign: 'left' as const,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: 600,
    color: '#374151',
    marginBottom: 5,
    textAlign: 'left' as const,
  },
  selectionNotification: {
    position: 'fixed' as const,
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    color: 'white',
    padding: '20px',
    borderRadius: '10px',
    zIndex: 1001,
    textAlign: 'center' as const,
    maxWidth: '300px',
  },
  arrow: {
    position: 'absolute' as const,
    top: '-20px',
    left: '50%',
    width: '0',
    height: '0',
    borderLeft: '20px solid transparent',
    borderRight: '20px solid transparent',
    borderBottom: '20px solid rgba(0, 0, 0, 0.8)',
  },
};

function App() {
  const [view, setView] = useState<'homepage' | 'map' | 'radar' | 'chart'>('homepage');
  const [selectedOption, setSelectedOption] = useState('');
  const [selectedDataset, setSelectedDataset] = useState('');
  const [availableDatasets, setAvailableDatasets] = useState<string[]>([]);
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
  const [showInfoPopup, setShowInfoPopup] = useState(false);
  const [showSelectionNotification, setShowSelectionNotification] = useState(false);
  const [postStatus, setPostStatus] = useState<string | null>(null);
  const [filterError, setFilterError] = useState<string | null>(null);
  const [hoveredButton, setHoveredButton] = useState<string | null>(null);
  const [hoveredApplyButton, setHoveredApplyButton] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const loadDatasets = async () => {
      try {
        const datasets = await fetchDatasets();
        const availableKeys = JSON.parse(datasets.data.available_keys.replace(/'/g, '"'));
        setAvailableDatasets(availableKeys);
        setSelectedDataset(datasets.data.current_key);
      } catch (error) {
        console.error('Error fetching datasets:', error);
      }
    };

    loadDatasets();
  }, []);

  const fetchDataBasedOnOption = async () => {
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
          jsonData = await fetchPartiesOrientationData();
          break;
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

  const handleDatasetChange = async (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newDataset = e.target.value;
    setIsLoading(true);
    try {
      await postDataset(newDataset);
      setSelectedDataset(newDataset);
      setPostStatus('Dataset updated successfully!');
      setTimeout(() => setPostStatus(null), 3000);
      await fetchDataBasedOnOption();
    } catch (error) {
      console.error('Failed to update dataset:', error);
      setPostStatus('Failed to update dataset.');
      setTimeout(() => setPostStatus(null), 3000);
    } finally {
      setIsLoading(false);
    }
  };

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

  const handleInfoButtonClick = () => {
    setShowInfoPopup(!showInfoPopup);
  };

  const handleClosePopup = () => {
    setShowInfoPopup(false);
  };

  const handleViewChange = (newView: typeof view) => {
    if (!selectedOption && newView !== 'homepage') {
      setShowSelectionNotification(true);
      setTimeout(() => setShowSelectionNotification(false), 3000);
    } else {
      setView(newView);
    }
  };

  useEffect(() => {
    if (!selectedOption) {
      setData(null);
      return;
    }

    fetchDataBasedOnOption();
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

      await fetchDataBasedOnOption();
    } catch (error) {
      console.error('Failed to post filter data', error);
      setPostStatus('Failed to apply filter.');
      setTimeout(() => setPostStatus(null), 3000);
    }
  };

  const tourSteps = [
    {
      target: '.sidebar-homepage',
      content: 'The landing page shows general information about the project, the objectives, and where the data comes from.',
    },
    {
      target: '.sidebar-map',
      content: 'In this tab, the data is displayed on a choropleth map. This shows Europe divided into the countries.',
    },
    {
      target: '.sidebar-radar',
      content: 'Here, data can be compared using radar charts to enable a more detailed analysis of individual countries.',
    },
    {
      target: '.sidebar-chart',
      content: 'This tab displays bar charts for a better comparison.',
    },
    {
      target: '.select-analysis',
      content: 'Here you can choose one of the different topics.',
    },
    {
      target: '.filter-gender',
      content: 'Filter by gender.',
    },
    {
      target: '.filter-age',
      content: 'Filter by age group.',
    },
    {
      target: '.filter-education',
      content: 'Filter according to education.',
    },
    {
      target: '.filter-profession',
      content: 'Filter according to professional status.',
    },
    {
      target: '.filter-income',
      content: 'Filter by income.',
    },
    {
      target: '.info-button',
      content: 'Click here to get more information about the selected analysis.',
    },
    {
      target: '.select-dataset',
      content: 'Here you can choose the dataset you want to analyze.',
    },
    {
      target: '.apply-filter-button',
      content: 'After selecting your filters, click here to apply them and see the results.',
    },
    {
      target: '.select-analysis',
      content: 'Remember, first select an analysis option to proceed with the visualization.',
    },
  ];

  const isSidebarButtonDisabled = (btnView: typeof view) => {
    if (selectedOption === 'parties') {
      return false;
    }
    return !selectedOption;
  };

  const getInfoText = () => {
    switch (selectedOption) {
      case 'happiness':
        return (
          <>
            <div style={styles.infoTitle}>General Happiness</div>
            <div style={styles.infoText}>Respondents were asked how satisfied they were overall. The values were normalized so that they are displayed from 0 to 1. 0 means extremely unhappy and 1 means extremely happy.</div>
            <div style={styles.infoTitle}>Subjective Health</div>
            <div style={styles.infoText}>Respondents were asked to assess their general health. The values were normalized so that they are displayed from 0 to 1. 0 means very good and 1 means very bad.</div>
            <div style={styles.infoTitle}>Social Meetings</div>
            <div style={styles.infoText}>Respondents were asked how often they meet socially with friends, relatives, or work colleagues. The values were normalized so that they are displayed from 0 to 1. 0 means never and 1 means every day.</div>
            <div style={styles.infoTitle}>Social Activities</div>
            <div style={styles.infoText}>Respondents were asked how often they take part in social activities compared to others their age. The values were normalized so that they are displayed from 0 to 1. 0 means much less than most and 1 means much more than most.</div>
            <div style={styles.infoTitle}>Feeling Safe Alone in the Dark</div>
            <div style={styles.infoText}>Respondents were asked how safe they feel - or would feel - when walking alone in their neighborhood after dark. The values were normalized so that they are displayed from 0 to 1. 0 means very safe and 1 means very unsafe.</div>
          </>
        );
      case 'politicalClimate':
        return (
          <>
            <div style={styles.infoTitle}>Trust in Parliament</div>
            <div style={styles.infoText}>Respondents were asked to rate their trust in various institutions on a scale of 0 to 10, with 0 being no trust at all and 10 being full trust. This was about the parliament of their own country.</div>
            <div style={styles.infoTitle}>Trust in Legal System</div>
            <div style={styles.infoText}>Respondents were asked to rate their trust in various institutions on a scale of 0 to 10, where 0 stood for no trust at all and 10 for full trust. This was about the legal system.</div>
            <div style={styles.infoTitle}>Trust in Party</div>
            <div style={styles.infoText}>Respondents were asked to rate their trust in various institutions on a scale of 0 to 10, where 0 stood for no trust at all and 10 for full trust. This was about political parties.</div>
            <div style={styles.infoTitle}>Trust in EU</div>
            <div style={styles.infoText}>Respondents were asked to rate their trust in various institutions on a scale of 0 to 10, where 0 stood for no trust at all and 10 for full trust. This was about the European Parliament.</div>
            <div style={styles.infoTitle}>Trust in UN</div>
            <div style={styles.infoText}>Respondents were asked to rate their trust in various institutions on a scale of 0 to 10, where 0 stood for no trust at all and 10 for full trust. This was about the United Nations.</div>
          </>
        );
      case 'parties':
        return (
          <>
            <div style={styles.infoTitle}>Parties</div>
            <div style={styles.infoText}>Respondents were asked which party they had voted for in the last national elections. The parties were assigned on the political spectrum from far left to far right for better comparability between countries.</div>
          </>
        );
      case 'corona':
        return (
          <>
            <div style={styles.infoTitle}>Had Corona Virus</div>
            <div style={styles.infoText}>Respondents were asked whether they had been infected with the coronavirus at any time since the beginning of 2020. Here is a summary of those who answered yes.</div>
            <div style={styles.infoTitle}>Not Had Corona Virus</div>
            <div style={styles.infoText}>Respondents were asked whether they had been infected with the coronavirus at any time since the beginning of 2020. Here is a summary of those who answered no.</div>
            <div style={styles.infoTitle}>Symptoms Lasted Three Months</div>
            <div style={styles.infoText}>Respondents who had contracted coronavirus were asked whether they experienced any symptoms lasting 3 months or longer that they did not have before their infection. Here is a summary of those who had symptoms lasting 3 months or longer.</div>
            <div style={styles.infoTitle}>Still Has Symptoms</div>
            <div style={styles.infoText}>Respondents were asked if they were currently suffering from any of the following symptoms. Here is a summary of those who still have symptoms.</div>
            <div style={styles.infoTitle}>Received Corona Shot</div>
            <div style={styles.infoText}>Respondents were asked whether they had received at least one dose of a coronavirus vaccine. Here is a summary of those who received at least one shot.</div>
          </>
        );
      default:
        return <div style={styles.infoText}>Please select an analysis to see more information.</div>;
    }
  };

  return (
    <>
      {isLoading && (
        <div style={styles.overlay}>
          <div style={styles.loadingCircle}></div>
        </div>
      )}

      <style>
        {`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}
      </style>

      <Joyride
        steps={tourSteps}
        run={runTour}
        continuous
        showProgress
        showSkipButton
        styles={{ options: { zIndex: 10000 } }}
        scrollToFirstStep
        spotlightClicks
      />

      {showPopup && (
        <div style={styles.overlay}>
          <div style={styles.popup}>
            <p style={{ marginBottom: 24, fontSize: 18, fontWeight: 600 }}>
              Would you like a tour of this site?
            </p>
            <button
              style={styles.buttonPrimary}
              onClick={handleStartTour}
              onMouseEnter={() => setHoveredButton('startTour')}
              onMouseLeave={() => setHoveredButton(null)}
            >
              Yes, please
            </button>
            <button
              style={styles.buttonSecondary}
              onClick={() => setShowPopup(false)}
              onMouseEnter={() => setHoveredButton('noThanks')}
              onMouseLeave={() => setHoveredButton(null)}
            >
              No, thanks
            </button>
          </div>
        </div>
      )}

      {showSelectionNotification && (
        <div style={styles.selectionNotification}>
          <div style={styles.arrow}></div>
          Please select an analysis to view the diagrams.
        </div>
      )}

      <div style={styles.appContainer}>
        <aside style={styles.sidebar}>
          <button
            className="sidebar-homepage"
            style={{
              ...styles.sidebarButton,
              ...(view === 'homepage' ? styles.sidebarButtonActive : {}),
            }}
            onClick={() => setView('homepage')}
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
            onClick={() => handleViewChange('map')}
            disabled={isSidebarButtonDisabled('map')}
            title={isSidebarButtonDisabled('map') ? 'Please select an analysis' : 'Europe Map'}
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
            onClick={() => handleViewChange('radar')}
            disabled={isSidebarButtonDisabled('radar')}
            title={isSidebarButtonDisabled('radar') ? 'Please select an analysis' : 'Radar Diagram'}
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
            onClick={() => handleViewChange('chart')}
            disabled={isSidebarButtonDisabled('chart')}
            title={isSidebarButtonDisabled('chart') ? 'Please select an analysis' : 'Stacked Bar Chart'}
          >
            📊
          </button>
        </aside>

        <aside style={styles.filtersContainer}>
          <select
            className="select-dataset"
            value={selectedDataset}
            onChange={handleDatasetChange}
            style={styles.selectAnalysis}
          >
            <option value="" disabled>
              Which dataset would you like to analyze?
            </option>
            {availableDatasets.map((dataset) => (
              <option key={dataset} value={dataset}>
                {dataset}
              </option>
            ))}
          </select>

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

          <button
            className="info-button"
            style={{
              ...styles.infoButton,
              ...(!selectedOption ? styles.infoButtonDisabled : {}),
            }}
            onClick={handleInfoButtonClick}
            disabled={!selectedOption}
          >
            Information
          </button>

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
            className="apply-filter-button"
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

        {showInfoPopup && (
          <div style={styles.infoPopup}>
            {getInfoText()}
            <button style={styles.closeButton} onClick={handleClosePopup}>
              Close
            </button>
          </div>
        )}

        <main style={styles.mainContent}>
          {view === 'homepage' && <HomePage />}
          {view === 'map' && <EuropeMap data={data} selectedOption={selectedOption} />}
          {view === 'radar' && <RadarDiagram data={data} selectedOption={selectedOption} />}
          {view === 'chart' && <StackedBarPage data={data} selectedOption={selectedOption} />}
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
