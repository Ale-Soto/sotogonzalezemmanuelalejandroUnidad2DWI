import React, { useRef, useState } from "react";
import "../styles/dashboard.css";

export default function NasaDashboard() {
  const inputRef = useRef(null);
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [hasData, setHasData] = useState(false);

  const triggerUpload = () => inputRef.current?.click();

  const handleFiles = (e) => {
    const f = Array.from(e.target.files || []);
    if (!f.length) return;
    setLoading(true);
    setTimeout(() => {
      setFiles((prev) => [
        ...f.map((file, i) => ({
          id: `${Date.now()}-${i}`,
          name: file.name || `File ${i + 1}`,
        })),
        ...prev,
      ]);
      setLoading(false);
      setHasData(true);
    }, 1200);
  };

  return (
    <div className="stars-bg">
      <main className="shell">
        <header className="topbar">
          <h1 className="title">NASA Data Explorer</h1>
          <p className="subtitle">Visualize mission data by upload files</p>
        </header>

        <section className="grid-outer">
          {/* PANEL IZQUIERDO */}
          <aside className="glass-panel left-pane">
            <h2 className="h2">Mission Data Upload</h2>
            <p className="muted">Visualize data by uploading files</p>

            <div className={`upload-block ${loading ? "loading-pulse" : ""}`}>
              <button
                type="button"
                className="btn-upload"
                onClick={triggerUpload}
                aria-busy={loading}
                aria-disabled={loading}
              >
                {loading ? "Uploading..." : "Upload File"}
              </button>
              <input
                ref={inputRef}
                type="file"
                accept=".csv,.xlsx"
                multiple
                onChange={handleFiles}
                style={{ display: "none" }}
              />
            </div>

            <div className="file-list">
              {(files.length ? files : ["File 4", "File 3", "File 2", "File 1"]).map(
                (it, idx) => {
                  const label = typeof it === "string" ? it : it.name;
                  return (
                    <div key={idx} className="file-item">
                      <span className="file-name">{label}</span>
                    </div>
                  );
                }
              )}
            </div>
          </aside>

          {/* PANEL DERECHO */}
          <section className="right-pane">
            {/* GRÁFICA */}
            <div className="glass-panel graph-pane">
              <div className="panel-head">
                <h2 className="h2">Light Curve Analysis</h2>
                {!hasData && !loading && (
                  <span className="hint">Upload data to begin</span>
                )}
                {loading && <span className="hint">Loading data…</span>}
              </div>

              <div className={`graph-surface ${!hasData ? "skeleton" : ""}`}>
                <canvas id="lightcurve" />
              </div>
            </div>

            {/* HERRAMIENTAS */}
            <div
              className={`glass-panel tools-pane ${
                !hasData ? "tools-disabled" : ""
              }`}
            >
              <div className="tools-grid">
                {[
                  "Zoom In",
                  "Zoom Out",
                  "Reset",
                  "Share",
                  "Download",
                  "Clear",
                ].map((label, i) => (
                  <button
                    key={i}
                    type="button"
                    className="tool-btn"
                    aria-disabled={!hasData}
                  >
                    <span className="tool-label">{label}</span>
                  </button>
                ))}
              </div>
            </div>
          </section>
        </section>
      </main>
    </div>
  );
}
