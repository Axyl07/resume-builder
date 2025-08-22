import React from 'react';

export default function ResumeInputCard({ title, children }) {
  return (
    <div className="mb-6">
      <div className="text-lg font-bold text-white mb-3">{title}</div>
      <div>{children}</div>
    </div>
  );
}
