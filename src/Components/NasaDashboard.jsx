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

  const triggerUpload = () => inputRef.current?.click();

  const handleFiles = async (e) => {
    const f = Array.from(e.target.files || []);
    if (!f.length) return;
    setLoading(true);

    // enforce a minimum loading duration (ms)
    const minDuration = 10000;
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

      // try to parse JSON; if the API returns non-json this will throw and go to catch
      const data = await res.json().catch(() => null);

      // ensure minimum duration before updating UI
      const elapsed = Date.now() - start;
      const wait = Math.max(0, minDuration - elapsed);
      if (wait > 0) await new Promise((r) => setTimeout(r, wait));

      // append uploaded file meta (and response if present) to file list
      setFiles((prev) => [
        { id: `${Date.now()}-0`, name: fileToSend.name || `File 1`, response: data },
        ...prev,
      ]);
      setHasData(true);
      // keep console log for debugging during development
      console.log('CSV uploaded, server response:', data);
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

              {/* <a
                className="btn-download"
                href="/assets/datos_modelo.csv"
                download="datos_modelo.csv"
                role="button"
                aria-label="Download template CSV"
              >
                <span className="icon download" aria-hidden="true" />
                <span className="btn-title">Download template</span>
                <span className="btn-sub">.csv</span>
              </a> */}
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
          {/* <FileUpload /:> */}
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
