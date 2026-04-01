import React from 'react';
import { Info } from 'lucide-react';

const About = () => {
  return (
    <div className="page-container fade-in">
      <div className="header-section">
        <h1 className="title">
          <Info className="inline-icon" size={32} /> About Us
        </h1>
        <p className="subtitle">Learn more about our React application.</p>
      </div>
      <div className="card">
        <p className="paragraph">
          This application was built to demonstrate advanced React Hooks, multiple-page 
          navigation in a Single Page Application (SPA), and dynamic routing.
        </p>
        <p className="paragraph">
          We used Vite for fast scaffolding, React Router DOM for routing, and standard 
          vanilla CSS for styling with a custom Light/Dark theme provider.
        </p>
      </div>
    </div>
  );
};

export default About;
