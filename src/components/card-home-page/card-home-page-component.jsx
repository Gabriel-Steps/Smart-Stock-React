import React from 'react';
import './css/card-home-page-style.css';

export default function CardHomePageComponent({ icon, title, description }) {
  return (
    <div className="card-container">
      <div className="icon-wrapper">
        <div className="icon-circle">
          {icon}
        </div>
      </div>

      <h2 className="card-title">{title}</h2>

      <p className="card-description">{description}</p>
    </div>
  );
}
