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
    <main className="shell">
      {/* HEADER */}
      <header className="topbar">
        <h1 className="title">NASA Data Explorer</h1>
        <p className="subtitle">Visualize mission data by upload files</p>
      </header>

      {/* LAYOUT 25% / 75% */}
      <section className="grid-outer">
        {/* IZQUIERDA 25% */}
        <aside className="glass-panel panel-gradient panel-glow left-pane">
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
              <span className="icon cloud" aria-hidden="true" />
              <span className="btn-title">
                {loading ? "Uploading..." : "Upload File"}
              </span>
              <span className="btn-sub">.csv, .xlsx</span>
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

          <div className="file-list" role="list" aria-label="Uploaded files">
            {(files.length ? files : ["File 4", "File 3", "File 2", "File 1"]).map(
              (it, idx) => {
                const label = typeof it === "string" ? it : it.name;
                return (
                  <div key={idx} className="file-item" role="listitem" tabIndex={0}>
                    <span className="file-name">{label}</span>
                  </div>
                );
              }
            )}
          </div>
        </aside>

        {/* DERECHA 75% (70/30) */}
        <section className="right-pane">
          {/* 70%: GRÁFICA */}
          <div className="glass-panel panel-gradient panel-glow graph-pane">
            <div className="panel-head">
              <h2 className="h2">Light Curve Analysis</h2>
              {!hasData && !loading && (
                <span className="hint">Upload data to begin</span>
              )}
              {loading && <span className="hint">Loading data…</span>}
            </div>

            <div className={`graph-surface ${loading ? "skeleton" : ""}`}>
              {!hasData && !loading && (
                <div className="graph-empty">
                  <span className="icon cloud" aria-hidden="true" />
                  <p>Upload data to begin</p>
                </div>
              )}
              <canvas id="lightcurve" aria-label="Light curve plot area" />
            </div>
          </div>

          {/* 30%: HERRAMIENTAS */}
          <div
            className={`glass-panel panel-gradient panel-glow tools-pane ${
              !hasData ? "tools-disabled" : ""
            }`}
          >
            <div className="tools-grid">
              {[
                { icon: "plus", label: "Zoom In" },
                { icon: "minus", label: "Zoom Out" },
                { icon: "reset", label: "Reset" },
                { icon: "share", label: "Share" },
                { icon: "download", label: "Download" },
                { icon: "trash", label: "Clear" },
              ].map((t, i) => (
                <button
                  key={i}
                  type="button"
                  className="tool-btn"
                  aria-disabled={!hasData}
                  title={t.label}
                >
                  <span className={`icon ${t.icon}`} aria-hidden="true" />
                  <span className="tool-label">{t.label}</span>
                </button>
              ))}
            </div>
          </div>
        </section>
      </section>
    </main>
  );
}
