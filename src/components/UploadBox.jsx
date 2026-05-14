import { extractTextFromFile } from "../services/parser";

function UploadBox({ setResumeText }) {
  const handleFile = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    try {
      const text = await extractTextFromFile(file);
      if (!text || !text.trim()) {
        alert("File was read, but no text was found.");
        return;
      }
      setResumeText(text);
    } catch (err) {
      console.error("File read error:", err);
      alert(`Could not read file: ${err.message}`);
    }
  };

  return (
    <div className="card upload-card">
      <h3>Upload Resume</h3>
      <input type="file" accept=".pdf,.docx,.txt" onChange={handleFile} />
      <p>Supported: PDF, DOCX, TXT</p>
    </div>
  );
}

export default UploadBox;