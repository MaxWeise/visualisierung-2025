/**
 * ==========================================================
 * Home Page Component
 * ----------------------------------------------------------
 * Created on:   01.06.2025
 * Author:       Oliver Gottwald
 *
 * Description:
 * Provides an introductory view of the application. Can be 
 * used for general information, welcome messages, or summaries.
 * ==========================================================
 */
import React from 'react';

const HomePage = () => {
  return (
    <main
      style={{
        maxWidth: 900,
        margin: '3rem auto',
        padding: '0 1.5rem',
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif",
        color: '#1a1a1a',
        lineHeight: 1.65,
      }}
    >
      <header
        style={{
          textAlign: 'center',
          marginBottom: '3rem',
          borderBottom: '2px solid #eaeaea',
          paddingBottom: '2rem',
        }}
      >
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/thumb/1/19/European_Social_Survey_logo.svg/2560px-European_Social_Survey_logo.svg.png"
          alt="European Social Survey Logo"
          style={{ width: 140, marginBottom: '1.5rem', filter: 'drop-shadow(0 0 3px rgba(0,0,0,0.1))' }}
        />
        <h1
          style={{
            fontWeight: 700,
            fontSize: '2.75rem',
            letterSpacing: '-0.02em',
            marginBottom: '0.5rem',
            color: '#222',
          }}
        >
          Explore European Social Insights
        </h1>
        <nav>
          <a
            href="#about"
            style={{
              fontWeight: 600,
              fontSize: '1.15rem',
              color: '#0070f3',
              textDecoration: 'none',
              borderBottom: '2px solid transparent',
              transition: 'border-color 0.25s ease',
              cursor: 'pointer',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.borderColor = '#0070f3')}
            onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'transparent')}
          >
            Learn More
          </a>
        </nav>
      </header>

      <section id="about" style={{ fontSize: '1.125rem', maxWidth: 700, margin: '0 auto' }}>
        <p>
          Welcome to our interactive visualization platform, designed to bring clarity and insight into complex social and political data collected by the{' '}
          <strong>European Social Survey (ESS)</strong>. This project allows you to explore how various social factors — from political attitudes to well-being — have evolved across European countries, especially in light of the COVID-19 pandemic.
        </p>
        <p>
          By selecting specific questions and demographic filters, you can tailor the visualizations to your interests. Dive deep into country-level details, examining political landscapes, social trust, democratic satisfaction, and more.
        </p>
        <p>
          Our aim is to provide an intuitive and informative tool for students, researchers, journalists, and anyone curious about Europe's social dynamics. Through interactive maps, charts, and detailed views, the data comes alive to tell the story behind the numbers.
        </p>
        <p>
          Interested in the original data? Visit the official{' '}
          <a
            href="https://www.europeansocialsurvey.org"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: '#0070f3', textDecoration: 'underline' }}
          >
            European Social Survey (ESS) website
          </a>{' '}
          for detailed documentation and datasets.
        </p>
        <p style={{ marginTop: '2rem', fontStyle: 'italic', color: '#555' }}>
          *Note: The project is continually evolving. We welcome feedback and suggestions to enhance the platform's scope and functionality.
        </p>
      </section>
    </main>
  );
};

export default HomePage;