import React from 'react';
import { Download } from './Icon';

export default function Header({ onPdf }) {
  return (
    <header className="bg-gray-900 p-4 rounded-lg shadow-sm flex justify-between items-center ring-1 ring-gray-800">
      <div>
        <h1 className="text-2xl font-bold text-white">Resume Builder</h1>
        <p className="text-xs text-gray-400 mt-1">Using an ATS-Friendly Template</p>
      </div>
      <button onClick={onPdf} className="inline-flex items-center px-4 py-2 rounded-md text-sm font-medium bg-white text-black hover:bg-gray-200">
        <Download />
        Download PDF
      </button>
    </header>
  );
}
