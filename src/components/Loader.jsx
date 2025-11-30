import React from "react";
import "../Styles/loader.css";

export default function Loader() {
  return (
    <div className="loading-overlay">
      <div className="loader-box">
        <div className="spinner"></div>
        <p>Processing...</p>
      </div>
    </div>
  );
}
