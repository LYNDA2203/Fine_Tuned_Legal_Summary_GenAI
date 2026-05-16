import React, { useState } from "react";
import FileUpload from "./file.js";
import axios from "axios";

function App() {
  const [fileId, setFileId] = useState("");
  const [summary, setSummary] = useState("");

  const handleUploadComplete = (id) => {
    setFileId(id);
  };

  const generateSummary = async () => {
    try {
      const res = await axios.post("http://localhost:8000/summarize", {
        file_id: fileId,
      });
      setSummary(res.data.summary);
    } catch (err) {
      console.error("Error generating summary:", err);
    }
  };

  return (
    <div>
      <h2>Legal Summarizer</h2>

      <FileUpload onUploadComplete={handleUploadComplete} />

      {fileId && (
        <button onClick={generateSummary}>Generate Summary</button>
      )}

      {summary && (
        <div>
          <h4>Summary</h4>
          <p>{summary}</p>
        </div>
      )}
    </div>
  );
}

export default App;