import React, { useState, useRef, useEffect, useCallback } from 'react';
import { gsap } from 'gsap';
import FileUpload from './FileUpload';
import DataVisualization from './DataVisualization';
import ToolPanel from './ToolPanel';
import '../Styles/globals.css';

// Small TopBar component: replaced title + Run button with a round profile image container
const TopBar = () => (
  <div className="flex items-center justify-between py-3 px-4 border-b">
    <div className="flex items-center gap-3">
      <div className="w-12 h-12 rounded-full overflow-hidden bg-gradient-to-tr from-violet-600 to-cyan-400 flex items-center justify-center">
        {/* placeholder for profile/logo image - replace with <img> if available */}
        <span className="text-white font-semibold">IR</span>
      </div>
      <div className="text-sm text-sm-muted">Interactive analysis</div>
    </div>
    <div />
  </div>
);

// Sidebar that contains FileUpload and quick actions
const Sidebar = ({ onFileUpload, isAnalyzing }) => (
  <aside className="w-full lg:w-64 bg-gray-50 border-r border-gray-200 p-4">
    <div className="mb-4">
      <h2 className="text-lg font-semibold">Data</h2>
      <p className="text-sm text-gray-500">Upload light curve files or run a quick demo.</p>
    </div>

    <div className="mb-4">
      <FileUpload onFileUpload={onFileUpload} isAnalyzing={isAnalyzing} />
    </div>

    {/* no quick action buttons per design */}
  </aside>
);

const Dashboard = () => {
  const [_uploadedFiles, setUploadedFiles] = useState([]);
  const [analysisResults, setAnalysisResults] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const dashboardRef = useRef(null);

  useEffect(() => {
    if (dashboardRef.current) {
      gsap.fromTo(
        dashboardRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' }
      );
    }
  }, []);

  const generateSampleData = useCallback(() => {
    return Array.from({ length: 50 }, (_, i) => ({
      time: i * 0.2,
      flux: 1 + 0.015 * Math.sin(i * 0.4) + (Math.random() - 0.5) * 0.003,
    }));
  }, []);

  const simulateAnalysis = useCallback(
    async (filesOrData) => {
      setIsAnalyzing(true);

      // simulate a network/compute delay
      await new Promise((resolve) => setTimeout(resolve, 1200));

      const results = {
        planetDetected: Math.random() > 0.6,
        confidence: (Math.random() * 30 + 70).toFixed(1),
        lightCurveData: Array.isArray(filesOrData) && filesOrData.length > 0 ? generateSampleData() : generateSampleData(),
        statistics: {
          period: (Math.random() * 2 + 1.5).toFixed(2),
          depth: (Math.random() * 0.01 + 0.015).toFixed(4),
          duration: (Math.random() * 1 + 1.5).toFixed(2),
        },
      };

      setAnalysisResults(results);
      setIsAnalyzing(false);
    },
    [generateSampleData]
  );

  const handleFileUpload = useCallback(
    (files) => {
      setUploadedFiles(files);
      simulateAnalysis(files);
    },
    [simulateAnalysis]
  );

  // ... no quick sample actions needed in this design

  return (
    <div ref={dashboardRef} className="min-h-screen bg-gray-50">
  <div className="max-w-[1200px] mx-auto dashboard-grid">
        <TopBar title="NASA Analysis Dashboard" />

        <div className="flex flex-col lg:flex-row gap-6 mt-6 h-[calc(100vh-120px)]">
          {/* Left: FileUpload (25%) */}
          <div className="w-full lg:w-1/4 dashboard-left">
            <div className="h-full">
              <Sidebar onFileUpload={handleFileUpload} isAnalyzing={isAnalyzing} />
            </div>
          </div>

          {/* Right: ContentArea (75%) */}
          <div className="w-full lg:w-3/4 flex flex-col dashboard-right">
            <div className="visual-area flex-1">
              <div className="visual-panel h-full bg-white rounded-lg border border-gray-200 p-4">
                {isAnalyzing && <div className="text-sm text-indigo-600 mb-2">Running analysis…</div>}
                <DataVisualization data={analysisResults?.lightCurveData} isAnalyzing={isAnalyzing} results={analysisResults} />
              </div>
            </div>

            <div className="tools-area mt-4">
              <ToolPanel results={analysisResults} onToolAction={(action) => console.log('Tool action:', action)} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;