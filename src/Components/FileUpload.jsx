import React, { useRef } from 'react';
import '../Styles/globals.css';

const FileUpload = ({ onFileUpload, isAnalyzing }) => {
  const fileInputRef = useRef(null);

  const handleFileSelect = (event) => {
    const files = Array.from(event.target.files);
    if (files.length > 0) {
      onFileUpload(files);
    }
  };

  return (
    <div className="bg-white rounded-lg border border-gray-300 p-4">
      <h2 className="text-lg font-semibold text-gray-800 mb-3">Upload Files</h2>
      
      <div className="space-y-3">
        <button
          onClick={() => fileInputRef.current?.click()}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-3 rounded text-sm font-medium transition-colors flex items-center justify-center space-x-2"
        >
          <span>📁</span>
          <span>Select CSV or XLSX Files</span>
        </button>
        
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept=".csv,.xlsx"
          onChange={handleFileSelect}
          className="hidden"
        />

        {isAnalyzing && (
          <div className="text-center py-2">
            <div className="inline-flex items-center space-x-2 text-sm text-gray-600">
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"></div>
              <span>Analyzing...</span>
            </div>
          </div>
        )}
      </div>

      <div className="mt-4 text-xs text-gray-500">
        <p>Supported formats: .csv, .xlsx</p>
      </div>
    </div>
  );
};

export default FileUpload;