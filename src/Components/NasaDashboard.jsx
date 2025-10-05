import React, { useRef, useState, useEffect } from "react";
import "../Styles/dashboard.css";
import SyntaxModal from "./SyntaxModal.jsx";
import FileUpload from "./FileUpload";

export default function NasaDashboard() {
  const [showSyntax, setShowSyntax] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const closeTimeoutRef = useRef(null);
  const inputRef = useRef(null);
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [hasData, setHasData] = useState(false);
  const [parsedData, setParsedData] = useState(null); // array of objects from CSV

  // simple CSV parser: returns array of objects using first row as headers
  const parseCSV = (text) => {
    const lines = text.trim().split(/\r?\n/).filter(Boolean);
    if (!lines.length) return [];
    const headers = lines[0].split(',').map(h => h.trim());
    const rows = lines.slice(1).map(line => {
      // split on commas but keep simple (doesn't support quoted commas)
      const cols = line.split(',').map(c => c.trim());
      const obj = {};
      headers.forEach((h, i) => { obj[h] = cols[i] ?? ''; });
      return obj;
    });
    return rows;
  };

  const triggerUpload = () => inputRef.current?.click();

  const handleFiles = async (e) => {
    const f = Array.from(e.target.files || []);
    if (!f.length) return;
    setLoading(true);

    // enforce a minimum loading duration (ms)
    const minDuration = 20000;
    const start = Date.now();

    // send the first selected file to the API endpoint as FormData
    const apiUrl = 'https://api-irregularity-ac3e8a012b73.herokuapp.com/api/predict/from_csv';
    const fileToSend = f[0];

    try {
      const form = new FormData();
      form.append('file', fileToSend);

      // simple timeout for the fetch (60s)
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 60000);

      const res = await fetch(apiUrl, {
        method: 'POST',
        body: form,
        signal: controller.signal,
      });
      clearTimeout(timeoutId);

      if (!res.ok) {
        const text = await res.text().catch(() => '');
        throw new Error(`Server responded ${res.status} ${text}`);
      }

      // read body as text once, then try JSON.parse; otherwise parse as CSV
      const rawText = await res.text();
      const sanitized = rawText ? rawText.replace(/^\uFEFF/, '') : '';
      let data;
      let parsedAsCsv = false;
      try {
        data = JSON.parse(sanitized);
      } catch {
        data = parseCSV(sanitized);
        parsedAsCsv = true;
      }

      // ensure minimum duration before updating UI
      const elapsed = Date.now() - start;
      const wait = Math.max(0, minDuration - elapsed);
      if (wait > 0) await new Promise((r) => setTimeout(r, wait));

      // append uploaded file meta (and parsed response if present) to file list
      setFiles((prev) => [
        { id: `${Date.now()}-0`, name: fileToSend.name || `File 1`, response: data },
        ...prev,
      ]);
      // if we have parsed CSV array, set parsedData to switch to visualization view
      if (Array.isArray(data) && data.length) {
        setParsedData(data);
        // trigger automatic download of the raw CSV as predicciones.py
        if (parsedAsCsv && sanitized) {
          try {
            const blob = new Blob([sanitized], { type: 'text/plain;charset=utf-8' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = 'predicciones.py';
            document.body.appendChild(a);
            a.click();
            a.remove();
            URL.revokeObjectURL(url);
          } catch (e) {
            console.error('Failed to auto-download predictions file', e);
          }
        }
      }
      setHasData(true);
      // keep console log for debugging during development
      console.log('CSV uploaded, server response (parsed):', data);
    } catch (err) {
      // if an error happened, still wait the remaining minimum duration before clearing loading
      const elapsed = Date.now() - start;
      const wait = Math.max(0, minDuration - elapsed);
      if (wait > 0) await new Promise((r) => setTimeout(r, wait));

      console.error('Upload failed', err);
      // minimal user feedback
      alert('Upload failed: ' + (err.message || 'Network error'));
    } finally {
      setLoading(false);
      // clear input so same file can be selected again
      if (inputRef.current) inputRef.current.value = '';
    }
  };

  const requestCloseSyntax = () => {
    setIsClosing(true);
    // wait for animation (300ms) then hide
    closeTimeoutRef.current = setTimeout(() => {
      setShowSyntax(false);
      setIsClosing(false);
      closeTimeoutRef.current = null;
    }, 300);
  };

  // cleanup any pending close timeout when component unmounts
  useEffect(() => {
    return () => {
      if (closeTimeoutRef.current) {
        clearTimeout(closeTimeoutRef.current);
        closeTimeoutRef.current = null;
      }
    };
  }, []);

  // base phrases used as source texts
  const basePhrases = [
    'Analizando Datos',
    'Leyendo CSV',
    'Modelo pensando...',
    'Procesando información',
    'Cargando modelo',
    'Validando estructura',
    'Calculando resultados',
    'Preparando respuesta',
  ];

  // how many phrases to show simultaneously (change this number to increase/decrease density)
  const phrasesCount = 18; // increase to show more at once

  // generate an array of active phrases with randomized positions/sizes/delays
  // ensure phrases are not tightly overlapped by enforcing a minimum vertical gap
  const fonts = [
    'Inter, system-ui, -apple-system, sans-serif',
    'Roboto, system-ui, -apple-system, sans-serif',
    'Poppins, system-ui, -apple-system, sans-serif',
    'Montserrat, system-ui, -apple-system, sans-serif',
    'Playfair Display, serif',
    'Oswald, sans-serif',
    'Bebas Neue, cursive',
    'Abril Fatface, cursive',
    'Lobster, cursive',
    'Anton, sans-serif',
    'Righteous, cursive',
    'Helvetica, Arial, sans-serif',
  ];

  const minGap = 4; // minimum vertical gap in percent between phrases
  const takenTops = [];

  const generatedPhrases = Array.from({ length: phrasesCount }).map((_, i) => {
    const text = basePhrases[i % basePhrases.length];

    // pick a top position that isn't too close to existing ones
    let top = 5 + Math.round(Math.random() * 90);
    let attempts = 0;
    while (
      takenTops.some((t) => Math.abs(t - top) < minGap) &&
      attempts < 10
    ) {
      top = 5 + Math.round(Math.random() * 90);
      attempts += 1;
    }
    takenTops.push(top);

    // wider font size range for variety
    const fontSize = +(0.6 + Math.random() * 1.8).toFixed(2); // 0.6..2.4rem
    const opacity = +(0.35 + Math.random() * 0.65).toFixed(2);
    const duration = +(2.2 + Math.random() * 2.8).toFixed(2);
    const delay = +(Math.random() * 2.5).toFixed(2);
    // pick a random font for each phrase so visuals vary
    const fontFamily = fonts[Math.floor(Math.random() * fonts.length)];
    const fontWeight = [300, 400, 600, 700][Math.floor(Math.random() * 4)];
    return { text, top, fontSize, opacity, duration, delay, fontFamily, fontWeight };
  });

  const ShootingTextSmall = ({ text, delay, duration, top, fontSize, opacity, fontFamily, fontWeight }) => (
    <div
      className="absolute whitespace-nowrap pointer-events-none"
      style={{
        top: `${top}%`,
        left: '-140%',
        fontSize: `${fontSize}rem`,
        color: '#ffffff',
        opacity: opacity,
        fontFamily: fontFamily,
        fontWeight: fontWeight,
        animation: `shootRight ${duration}s linear ${delay}s infinite`,
        textShadow: '0 1px 1px rgba(0,0,0,0.25)'
      }}
    >
      {text}
    </div>
  );

  // download template handler (used by 'Download Format' tool button)
  const handleDownloadTemplate = () => {
    try {
      const a = document.createElement('a');
      a.href = '/assets/datos_modelo.csv';
      a.download = 'datos_modelo.csv';
      document.body.appendChild(a);
      a.click();
      a.remove();
    } catch {
      // fallback: navigate to file URL
      window.location.href = '/assets/datos_modelo.csv';
    }
  };

  // if parsed CSV is present, render the visualization view and return early
  if (parsedData) {
    return (
      <main className="shell mb-10">
        <section>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <h2 className="title">CSV Visualizations</h2>
            <button className="btn-syntax" onClick={() => { setParsedData(null); setHasData(false); }} style={{ padding: '0.4rem 0.7rem', borderRadius: 6 }}>Back</button>
          </div>

          <div className="glass-panel panel-gradient" style={{ padding: 12, marginBottom: 12 }}>
            <h3 className="h2">Prediction counts</h3>
            <PredictionCounts data={parsedData} />
          </div>

          <div className="glass-panel panel-gradient" style={{ padding: 12, marginBottom: 12 }}>
            <h3 className="h2">Model comparison</h3>
            <ModelComparison />
          </div>

        </section>
        {showSyntax && (
          <SyntaxModal requestCloseSyntax={requestCloseSyntax} isClosing={isClosing} />
        )}
      </main>
    );
  }

  // normal UI when not visualizing parsed CSV
  return (
    <main className="shell mb-10">
      {/* HEADER */}
      <header className="topbar mb-10 grid-outer">
        <div className="left-pane">
          <h1 className="title">NASA Data Explorer</h1>
          <p className="subtitle">Visualize mission data by upload files</p>
        </div>
        <div className="right-pane" style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center' }}>
          <button
            type="button"
            className="btn-syntax"
            onClick={() => {
              // open immediately (cancel any pending close)
              if (closeTimeoutRef.current) {
                clearTimeout(closeTimeoutRef.current);
                closeTimeoutRef.current = null;
              }
              setIsClosing(false);
              setShowSyntax(true);
            }}
            aria-label="Syntax"
            style={{ padding: '0.5rem 0.9rem', borderRadius: 6 }}
          >
            Syntax
          </button>
        </div>
      </header>

      {/* LAYOUT 25% / 75% */}
      <section className="grid-outer">
        {/* IZQUIERDA 25% */}
        <aside className="glass-panel panel-gradient panel-glow left-pane">
          <div className={`upload-block ${loading ? "loading-pulse" : ""}`}>
            <div className="upload-actions">
              <button
                type="button"
                className="btn-upload"
                onClick={triggerUpload}
                aria-busy={loading}
                aria-disabled={loading}
              >
                <span className="icon cloud" aria-hidden="true" />
                <span className="btn-title">
                  {loading ? "Uploading..." : "Upload File (.csv)"}
                </span>
              </button>

            </div>

            <input
              ref={inputRef}
              type="file"
              accept=".csv"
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

            <div className={`graph-surface ${loading ? "skeleton" : ""}`}>
              <style>{`
                @keyframes shootRight {
                  0% { left: -120%; opacity: 0 }
                  10% { opacity: var(--max-opacity, 1) }
                  90% { opacity: var(--max-opacity, 1) }
                  100% { left: 120%; opacity: 0 }
                }
              `}</style>

              {loading && (
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  {generatedPhrases.map((p, i) => (
                    <ShootingTextSmall
                      key={i}
                      text={p.text}
                      delay={p.delay}
                      duration={p.duration}
                      top={p.top}
                      fontSize={p.fontSize}
                      opacity={p.opacity}
                    />
                  ))}
                </div>
              )}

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
            className={`glass-panel panel-gradient panel-glow tools-pane ${!hasData ? "tools-disabled" : ""
              }`}
            style={{ backgroundColor: 'rgba(255,255,255,0.03)' }}
          >
            <div className="tools-grid">
              {[
                { icon: "zoom_in", label: "Zoom In" },
                { icon: "zoom_out", label: "Zoom Out" },
                { icon: "refresh", label: "Reset" },
                { icon: "description", label: "Download Format" },
                { icon: "download", label: "Download" },
                { icon: "delete", label: "Clear" },
              ].map((t, i) => {
                const isDownloadFormat = t.label === 'Download Format';
                const disabled = !hasData && !isDownloadFormat; // allow download format regardless of hasData
                return (
                  <button
                    key={i}
                    type="button"
                    className={`tool-btn inline-flex items-center px-3 py-2 rounded-md w-full text-left ${disabled ? 'opacity-40 pointer-events-none' : 'hover:bg-white/3'}`}
                    aria-disabled={disabled}
                    title={t.label}
                    onClick={isDownloadFormat ? handleDownloadTemplate : () => { }}
                    data-action={t.label}
                  >
                    {/* Icono */}
                    <span className="inline-flex items-center justify-center w-9 h-9 bg-white/5 rounded-md mr-3 flex-shrink-0">
                      <span className="material-icons text-sm" aria-hidden="true" style={{ lineHeight: 1 }}>
                        {t.icon}
                      </span>
                    </span>

                    {/* Label alineado a la izquierda */}
                    <span className="tool-label flex-1 text-left block">{t.label}</span>
                  </button>

                );
              })}
            </div>
          </div>
        </section>
      </section>
      {showSyntax && (
        <SyntaxModal requestCloseSyntax={requestCloseSyntax} isClosing={isClosing} />
      )}
    </main>
  );
}

// small component to render counts of prediction column
function PredictionCounts({ data }) {
  const counts = data.reduce((acc, row) => {
    const p = row.prediccion ?? row.prediction ?? row.prediccion?.trim?.();
    const key = (p === '1' || p === '1.0' || p === 1) ? 'candidate' : 'false';
    acc[key] = (acc[key] || 0) + 1;
    return acc;
  }, {});
  const cand = counts.candidate || 0;
  const fals = counts.false || 0;
  const total = cand + fals || 1;
  const candPct = Math.round((cand / total) * 100);
  const falsPct = 100 - candPct;

  return (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
      <div style={{ width: 220 }}>
        <div style={{ height: 24, background: 'rgba(255,255,255,0.06)', borderRadius: 6, overflow: 'hidden', display: 'flex' }}>
          {/* Blue segment: candidates */}
          <div style={{ width: `${candPct}%`, height: '100%', background: 'linear-gradient(90deg,#3b82f6,#1c7be6)' }} />
          {/* Red segment: false */}
          <div style={{ width: `${falsPct}%`, height: '100%', background: 'linear-gradient(90deg,#ef4444,#dc2626)' }} />
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 6 }}>
          <small>candidates: {cand} ({candPct}%)</small>
          <small>false: {fals} ({falsPct}%)</small>
        </div>
      </div>
      <div style={{ flex: 1 }}>
        <svg width="180" height="80" viewBox="0 0 180 80">
          <rect x="20" y={80 - (cand / total) * 60 - 10} width="40" height={(cand / total) * 60 + 10} fill="#3b82f6" />
          <rect x="100" y={80 - (fals / total) * 60 - 10} width="40" height={(fals / total) * 60 + 10} fill="#ef4444" />
          <text x="40" y="75" fontSize="10" textAnchor="middle" fill="#fff">Candidates</text>
          <text x="120" y="75" fontSize="10" textAnchor="middle" fill="#fff">False</text>
        </svg>
      </div>
    </div>
  );
}

// Model comparison component (Precision and relative efficiency)
function ModelComparison() {
  const models = [
    { name: 'Robovetter', precision: 0.95, time: 600, efficiency: 0.00158 },
    { name: 'AstroNet', precision: 0.98, time: 20, efficiency: 0.049 },
    { name: 'IrregularityIA', precision: 0.96, time: 18, efficiency: 0.48 },
  ];

  // We will display precision as percentage and efficiency as relative bars
  const maxPrecision = Math.max(...models.map(m => m.precision));
  const maxEff = Math.max(...models.map(m => m.efficiency));

  return (
    <div style={{ display: 'grid', gap: 12 }}>
      <div style={{ display: 'flex', gap: 12 }}>
        {models.map(m => (
          <div key={m.name} style={{ flex: 1, padding: 8, borderRadius: 8, background: 'rgba(255,255,255,0.02)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <strong>{m.name}</strong>
              <small>{Math.round(m.precision * 100)}%</small>
            </div>
            <div style={{ height: 10, background: 'rgba(255,255,255,0.04)', borderRadius: 6, marginTop: 8 }}>
              <div style={{ width: `${(m.precision / maxPrecision) * 100}%`, height: '100%', background: m.name === 'IrregularityIA' ? 'linear-gradient(90deg,#06b6d4,#3b82f6)' : '#7c3aed' }} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8 }}>
              <small>Time: {m.time}s</small>
              <small>Eff: {m.efficiency}</small>
            </div>
          </div>
        ))}
      </div>

      <div>
        <h4 style={{ margin: '6px 0' }}>Relative efficiency (bigger = better)</h4>
        <div style={{ display: 'flex', gap: 12, alignItems: 'flex-end', height: 140 }}>
          {models.map(m => (
            <div key={m.name} style={{ flex: 1, textAlign: 'center' }}>
              <div style={{ height: `${(m.efficiency / maxEff) * 100}%`, background: m.name === 'IrregularityIA' ? '#06b6d4' : '#ef4444', borderRadius: 6 }} />
              <div style={{ marginTop: 8, fontSize: 34 }}><small>{m.name}</small></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
