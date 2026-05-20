import { UploadCloud, FileSpreadsheet, Download, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';
import React, { useState } from 'react';

export function DataUpload({ onUpload }: { onUpload?: () => void }) {
  const [isDragging, setIsDragging] = useState(false);
  const [uploaded, setUploaded] = useState(false);

  const handleUploadSuccess = () => {
    window.dispatchEvent(new CustomEvent('bela-speak', { detail: 'Dataset uploaded successfully. The dashboard has been updated.' }));
    setUploaded(true);
    if (onUpload) {
      setTimeout(() => onUpload(), 1000);
    } else {
      setTimeout(() => setUploaded(false), 3000);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleUploadSuccess();
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      handleUploadSuccess();
    }
  };

  const generateAndDownloadCSV = () => {
    let csv = 'Date,Platform,Impressions,Reach,Likes,Comments,Shares\\n';
    let date = new Date('2023-01-01');
    const platforms = ['Instagram', 'Twitter', 'LinkedIn', 'Facebook'];
    
    for(let i=0; i<365; i++) {
      platforms.forEach(p => {
         csv += `${date.toISOString().split('T')[0]},${p},${Math.floor(Math.random()*10000+5000)},${Math.floor(Math.random()*8000+2000)},${Math.floor(Math.random()*1000+100)},${Math.floor(Math.random()*200+10)},${Math.floor(Math.random()*100+5)}\n`;
      });
      date.setDate(date.getDate() + 1);
    }

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', 'social_analytics_1y_sample.csv');
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-stone-100 p-6 flex flex-col md:flex-row gap-6 mb-6 w-full relative overflow-hidden">
      <div className="flex-1">
        <h3 className="text-lg font-bold tracking-tight text-stone-800 mb-2">Dataset Configuration</h3>
        <p className="text-sm text-stone-500 mb-6">
          Upload your social media export (.csv, .xlsx) to populate the dashboard with your own analytics data.
        </p>

        <div className="flex items-center gap-4">
        </div>
      </div>

      <div className="flex-1 cursor-pointer">
        <label 
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`relative flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-xl transition-all cursor-pointer ${
            isDragging 
              ? 'border-emerald-500 bg-emerald-50 scale-[1.02]' 
              : uploaded 
                ? 'border-emerald-500 bg-emerald-50' 
                : 'border-stone-300 bg-stone-50 hover:bg-stone-100 hover:border-emerald-400'
          }`}
        >
          <input type="file" className="hidden" accept=".csv,.xlsx" onChange={handleFileChange} />
          {uploaded ? (
            <motion.div 
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="flex flex-col items-center text-emerald-600"
            >
              <CheckCircle2 className="w-8 h-8 mb-2" />
              <span className="text-sm font-bold">Data Uploaded Successfully</span>
            </motion.div>
          ) : (
            <div className="flex flex-col items-center text-stone-500">
              <UploadCloud className={`w-8 h-8 mb-2 ${isDragging ? 'text-emerald-500' : 'text-stone-400'}`} />
              <span className="text-sm font-bold text-stone-700">Drop your CSV here</span>
              <span className="text-xs mt-1">or click to browse files</span>
            </div>
          )}
        </label>
      </div>
    </div>
  );
}
