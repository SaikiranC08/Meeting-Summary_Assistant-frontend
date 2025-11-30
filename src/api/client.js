const API_BASE = (import.meta.env && import.meta.env.VITE_API_BASE) || "http://localhost:8000";

async function checkResponse(res) {
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    const msg = body.detail || body.error || `HTTP ${res.status}`;
    throw new Error(msg);
  }
  return res.json();
}

/**
 * Summarize raw text
 * returns parsed JSON from backend
 */
export async function summarizeText(text) {
  const res = await fetch(`${API_BASE}/api/summarize-meeting`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text }),
  });
  return checkResponse(res);
}

/**
 * Upload PDF File (FormData)
 * returns parsed JSON from backend
 */
export async function uploadPdfFile(file) {
  const form = new FormData();
  form.append("file", file);
  const res = await fetch(`${API_BASE}/api/upload-pdf`, {
    method: "POST",
    body: form,
  });
  return checkResponse(res);
}
