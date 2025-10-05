import React, { useEffect, useRef, useCallback } from 'react';
import '../Styles/globals.css';

const DataVisualization = ({ data, isAnalyzing, results }) => {
  const chartRef = useRef(null);
  const containerRef = useRef(null);

  const resizeCanvas = useCallback(() => {
    const canvas = chartRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    const rect = container.getBoundingClientRect();
    canvas.width = Math.max(600, Math.floor(rect.width));
    canvas.height = Math.min(480, Math.floor(rect.height));
  }, []);

  const drawChart = useCallback(() => {
    const canvas = chartRef.current;
    if (!canvas || !data) return;

    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;

    // Clear
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, width, height);

    if (!data || data.length === 0) return;

    // Axes
    ctx.strokeStyle = '#e5e7eb';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(40, 20);
    ctx.lineTo(40, height - 40);
    ctx.lineTo(width - 20, height - 40);
    ctx.stroke();

    // Line
    ctx.strokeStyle = '#2563eb';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    data.forEach((point, index) => {
      const x = 40 + (index / (data.length - 1)) * (width - 80);
      const y = height - 40 - (point.flux - 0.98) * (height - 80) / 0.04;
      if (index === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.stroke();

    // Points
    ctx.fillStyle = '#2563eb';
    data.forEach((point, index) => {
      const x = 40 + (index / (data.length - 1)) * (width - 80);
      const y = height - 40 - (point.flux - 0.98) * (height - 80) / 0.04;
      ctx.beginPath();
      ctx.arc(x, y, 2, 0, 2 * Math.PI);
      ctx.fill();
    });
  }, [data]);

  useEffect(() => {
    resizeCanvas();
    drawChart();
    window.addEventListener('resize', resizeCanvas);
    return () => window.removeEventListener('resize', resizeCanvas);
  }, [resizeCanvas, drawChart]);

  return (
    <div ref={containerRef} className="h-full">
      <div className="flex justify-between items-center mb-2">
        <h2 className="text-lg font-medium text-gray-800">Light Curve Analysis</h2>
        {results && (
          <div className={`text-sm font-medium px-3 py-1 rounded ${
            results.planetDetected ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
          }`}>
            {results.planetDetected ? 'Planet Detected' : 'No Planet Found'}
          </div>
        )}
      </div>

      <div className="bg-white border border-gray-300 rounded p-2 h-full">
        <canvas ref={chartRef} className="w-full h-full block" />
      </div>

      {!data && !isAnalyzing && (
        <div className="text-center py-8 text-gray-500 text-sm">
          <div className="text-2xl mb-2">📊</div>
          <p>Upload data to see analysis</p>
        </div>
      )}
    </div>
  );
};

export default DataVisualization;