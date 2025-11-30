import React, { useState } from "react";
import InputCard from "./components/InputCard";
import OutputCard from "./components/OutputCard";
import LoadingOverlay from "./components/LoadingOverlay";

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:8000";

export default function App() {
  const [text, setText] = useState("");
  const [pdfFile, setPdfFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [summary, setSummary] = useState(null);
  const [abortController, setAbortController] = useState(null);

  
  // Cancel Request
  
  const handleCancel = () => {
    if (abortController) {
      abortController.abort();
      setAbortController(null);
      setLoading(false);
      alert("Processing canceled.");
    }
  };

  
  // Summarize Text
 
  const handleSummarizeText = async () => {
    if (!text.trim()) return alert("Enter transcript or upload PDF.");

    const controller = new AbortController();
    setAbortController(controller);

    setLoading(true);
    setSummary(null);

    try {
      const res = await fetch(`${API_BASE}/api/summarize-meeting`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
        signal: controller.signal,
      });

      const data = await res.json();
      if (!data.ok) throw new Error("Failed");

      setSummary(data.summary);
    } catch (err) {
      if (err.name === "AbortError") {
        console.log("Request aborted");
      } else {
        alert("Something went wrong.");
      }
    }

    setLoading(false);
  };

  
  // Summarize PDF
  
  const handleSummarizePdf = async () => {
    if (!pdfFile) return alert("Select a PDF first.");

    const controller = new AbortController();
    setAbortController(controller);

    setLoading(true);
    setSummary(null);

    try {
      const form = new FormData();
      form.append("file", pdfFile);

      const res = await fetch(`${API_BASE}/api/upload-pdf`, {
        method: "POST",
        body: form,
        signal: controller.signal,
      });

      const data = await res.json();
      if (!data.ok) throw new Error("Failed");

      setSummary(data.summary);
    } catch (err) {
      if (err.name === "AbortError") {
        console.log("PDF summarization aborted");
      } else {
        alert("PDF processing failed.");
      }
    }

    setLoading(false);
  };

  return (
    <div className="page-container">
      {loading && <LoadingOverlay onCancel={handleCancel} />}

      <InputCard
        text={text}
        setText={setText}
        pdfFile={pdfFile}
        setPdfFile={setPdfFile}
        onTextSummarize={handleSummarizeText}
        onPdfSummarize={handleSummarizePdf}
      />

      {summary && <OutputCard summary={summary} />}
    </div>
  );
}
