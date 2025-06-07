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
        maxWidth: 960,
        margin: '4rem auto',
        padding: '0 2rem',
        fontFamily:
          "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif",
        color: '#1a1a1a',
        lineHeight: 1.7,
        backgroundColor: '#f9fafb',
        borderRadius: '1rem',
        boxShadow: '0 10px 30px rgba(0, 0, 0, 0.05)',
      }}
    >
      <header
        style={{
          textAlign: 'center',
          padding: '3rem 1rem 2rem',
          borderBottom: '1px solid #e0e0e0',
        }}
      >
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/thumb/1/19/European_Social_Survey_logo.svg/2560px-European_Social_Survey_logo.svg.png"
          alt="European Social Survey Logo"
          style={{
            width: 120,
            marginBottom: '1rem',
            filter: 'drop-shadow(0 1px 4px rgba(0,0,0,0.1))',
          }}
        />
        <h1
          style={{
            fontWeight: 800,
            fontSize: '2.5rem',
            letterSpacing: '-0.02em',
            color: '#1a1a1a',
            marginBottom: '1rem',
          }}
        >
          Explore European Social Insights
        </h1>
        <nav>
          <a
            href="#about"
            style={{
              fontWeight: 600,
              fontSize: '1rem',
              color: '#0070f3',
              textDecoration: 'none',
              padding: '0.5rem 1rem',
              border: '1px solid #0070f3',
              borderRadius: '0.5rem',
              transition: 'all 0.3s ease',
              display: 'inline-block',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#0070f3';
              e.currentTarget.style.color = '#fff';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent';
              e.currentTarget.style.color = '#0070f3';
            }}
          >
            Learn More
          </a>
        </nav>
      </header>

      <section
        id="about"
        style={{
          fontSize: '1.125rem',
          maxWidth: 720,
          margin: '3rem auto',
          backgroundColor: '#fff',
          padding: '2rem',
          borderRadius: '1rem',
          boxShadow: '0 5px 15px rgba(0, 0, 0, 0.03)',
        }}
      >
        <p style={{ marginBottom: '1.25rem' }}>
          Welcome to our interactive visualization platform, designed to bring clarity and insight into complex social and political data collected by the{' '}
          <strong>European Social Survey (ESS)</strong>. This project allows you to explore how various social factors — from political attitudes to well-being —
          have evolved across European countries, especially in light of the COVID-19 pandemic.
        </p>
        <p style={{ marginBottom: '1.25rem' }}>
          By selecting specific questions and demographic filters, you can tailor the visualizations to your interests. Dive deep into country-level details,
          examining political landscapes, social trust, democratic satisfaction, and more.
        </p>
        <p style={{ marginBottom: '1.25rem' }}>
          Our aim is to provide an intuitive and informative tool for students, researchers, journalists, and anyone curious about Europe's social dynamics.
          Through interactive maps, charts, and detailed views, the data comes alive to tell the story behind the numbers.
        </p>
        <p style={{ marginBottom: '1.25rem' }}>
          Interested in the original data? Visit the official{' '}
          <a
            href="https://www.europeansocialsurvey.org"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              color: '#0070f3',
              textDecoration: 'underline',
              fontWeight: 500,
            }}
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
