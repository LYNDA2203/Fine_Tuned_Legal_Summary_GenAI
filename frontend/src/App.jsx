import { useState } from "react";

function App() {
  const [output, setOutput] = useState("");

  const generatePrompt = async () => {
    try {
      const response = await fetch("http://127.0.0.1:8000/generate"); // ✅ FIXED
      const data = await response.json();
      setOutput(data.result);
    } catch (error) {
      console.error("Error:", error);
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Prompt Generator</h1>
      <button onClick={generatePrompt}>Generate Prompt</button>
      <p>{output}</p>
    </div>
  );
}

export default App;