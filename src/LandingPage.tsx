import React from 'react';
import { Link } from 'react-router-dom';
import './LandingPage.css';

const LandingPage: React.FC = () => {
  return (
    <div className="landing-container">
      <div className="content">
        <div className="left-section">
          <h1 className="title">Web-System Conference</h1>
          <p className="subtitle">Let's get  Enjoy and  Fun for us!</p>
          <Link to="/products" className="get-started-btn">Get Started</Link>
        </div>

        <div className="right-section">
          <p>
            Welcome to <strong>Web-System Conference</strong>,Manage, explore, and experience efficiency like never before.
             This platform is designed to make your tasks easier, faster, and smarter.
            With a commitment to efficiency and innovation, we empower individuals and businesses to take control of their finances and achieve their goals with ease.
          </p>
          <p>
            To provide an efficient, user-friendly, and reliable web system that simplifies daily tasks, enhances productivity, and delivers excellent service through the power of technology.
          </p>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;