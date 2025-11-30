import React from "react";
import "./overlay.css";

export default function LoadingOverlay({ onCancel }) {
  return (
    <div className="overlay">
      <div className="overlay-box">
        <div className="loader"></div>
        <p>Processing… Please wait</p>

        <button className="cancel-btn" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </div>
  );
}
