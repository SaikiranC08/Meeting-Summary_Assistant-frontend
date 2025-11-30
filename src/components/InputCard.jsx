import React from "react";

export default function InputCard({
  text,
  setText,
  pdfFile,
  setPdfFile,
  onTextSummarize,
  onPdfSummarize,
  loading
}) {
  return (
    <div className={`input-card glass-card enhanced-input-card ${loading ? "blurred" : ""}`}>

      {/* Header */}
      <div className="input-header">
        <h1 className="main-title">Meeting Summary Assistant</h1>
        <p className="main-subtitle">Clean, minimal & business-ready summaries.</p>
      </div>

      {/* TEXT AREA */}
      <label className="label">Paste Transcript</label>
      <textarea
        className="input-textarea enhanced-textarea"
        placeholder="Paste your meeting transcript here..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      {/* PDF Upload */}
      <div className="pdf-upload-container">
        <label className="label">Upload PDF (optional, max 15 pages)</label>
        <div className="pdf-box centered-pdf-box">
          
          <input
            className="hidden-file-input"
            id="file-upload"
            type="file"
            accept="application/pdf"
            onChange={(e) => setPdfFile(e.target.files[0])}
          />

          <label htmlFor="file-upload" className="choose-btn">Choose File</label>

          <span className="pdf-file-name">
            {pdfFile ? pdfFile.name : "No file selected"}
          </span>

          {pdfFile && (
            <button className="remove-file-btn" onClick={() => setPdfFile(null)}>
              ✕
            </button>
          )}
        </div>
      </div>

      {/* BUTTONS */}
      <div className="button-row enhanced-button-row">
        <button
          className="btn-primary large-btn"
          onClick={onTextSummarize}
          disabled={loading}
        >
          Summarize Transcript
        </button>

        <button
          className="btn-alt large-btn"
          onClick={onPdfSummarize}
          disabled={loading}
        >
          Summarize PDF
        </button>
      </div>
    </div>
  );
}
