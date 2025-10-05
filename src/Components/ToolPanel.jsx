import React from 'react';
import '../Styles/globals.css';

const ToolPanel = ({ results, onToolAction }) => {
  const tools = [
    { name: 'Zoom', icon: '🔍', action: 'zoom' },
    { name: 'Pan', icon: '✋', action: 'pan' },
    { name: 'Measure', icon: '📏', action: 'measure' },
    { name: 'Compare', icon: '📊', action: 'compare' },
    { name: 'Export', icon: '💾', action: 'export' },
    { name: 'Settings', icon: '⚙️', action: 'settings' }
  ];

  return (
    <div className="bg-white rounded-lg border border-gray-300 p-6">
      <h3 className="text-md font-semibold text-gray-800 mb-3">Tools</h3>
      
      <div className="grid grid-cols-3 gap-2">
        {tools.map((tool, index) => (
          <button
            key={index}
            onClick={() => onToolAction(tool.action)}
            className="bg-gray-100 hover:bg-gray-200 border border-gray-300 rounded p-2 transition-colors flex flex-col items-center justify-center space-y-1"
          >
            <span className="text-base">{tool.icon}</span>
            <span className="text-xs text-gray-700">{tool.name}</span>
          </button>
        ))}
      </div>

      {results && (
        <div className="mt-4 pt-3 border-t border-gray-200">
          <h4 className="text-sm font-medium text-gray-800 mb-2">Analysis Results</h4>
          <div className="space-y-1 text-xs text-gray-600">
            <div className="flex justify-between">
              <span>Confidence:</span>
              <span className="font-medium">{results.confidence}%</span>
            </div>
            {results.planetDetected && (
              <>
                <div className="flex justify-between">
                  <span>Period:</span>
                  <span className="font-medium">{results.statistics.period}d</span>
                </div>
                <div className="flex justify-between">
                  <span>Depth:</span>
                  <span className="font-medium">{results.statistics.depth}</span>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default ToolPanel;