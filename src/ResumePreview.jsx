import React from 'react';

export default function ResumePreview({ data }) {
  return (
    <div className="p-8 bg-white text-black font-[Calibri] text-base leading-normal max-h-[297mm] overflow-hidden">
      <header className="text-center mb-6">
        <h1 className="text-2xl font-bold uppercase mb-2">{data.name}</h1>
        <p className="text-base">
          {data.location} | P: {data.phone} | Email: <a href={`mailto:${data.email}`} className="text-blue-600 hover:underline">{data.email}</a> | <a href={data.linkedin.url} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">{data.linkedin.alias}</a> | <a href={data.github.url} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">{data.github.alias}</a>
        </p>
      </header>
      <hr className="border-t-2 border-gray-400 my-4" />
      <section className="mb-4">
        <h2 className="text-lg font-bold uppercase border-b-2 border-gray-400 pb-1 mb-4">Education</h2>
        {data.education.map((edu, i) => (
          <div key={i} className="mb-3">
            <div className="flex justify-between items-baseline">
              <h3 className="font-semibold text-base">{edu.institution}</h3>
              <p className="text-base font-semibold">{edu.graduation}</p>
            </div>
            <div className="flex justify-between items-baseline">
              <p className="italic text-base">{edu.degree}</p>
              {edu.gpa && <p className="text-base">{edu.gpa}</p>}
            </div>
            {edu.courses && <p className="text-base mt-2"><strong>Courses:</strong> {edu.courses}</p>}
          </div>
        ))}
      </section>
      <section className="mb-4">
        <h2 className="text-lg font-bold uppercase border-b-2 border-gray-400 pb-1 mb-4">Projects</h2>
        {data.projects.map((proj, i) => (
          <div key={i} className="mb-3">
            <h3 className="font-semibold text-base mb-2">{proj.title}</h3>
            <ul className="list-disc list-outside pl-6 text-base space-y-1">
              {proj.points.map((point, pi) => (
                <li key={pi}>{point}</li>
              ))}
            </ul>
            <p className="text-base mt-2">
              Live Demo: <a href={proj.liveLink.url} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">{proj.liveLink.alias}</a> | Source Code: <a href={proj.sourceLink.url} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">{proj.sourceLink.alias}</a>
            </p>
          </div>
        ))}
      </section>
      <section className="mb-4">
        <h2 className="text-lg font-bold uppercase border-b-2 border-gray-400 pb-1 mb-4">Achievements</h2>
        {data.achievements.map((ach, i) => (
          <div key={i} className="mb-3">
            <div className="flex justify-between items-baseline">
              <h3 className="font-semibold text-base">{ach.title}</h3>
              <p className="text-base font-semibold">{ach.date}</p>
            </div>
            <ul className="list-disc list-outside pl-6 text-base space-y-1">
              {ach.points.map((point, pi) => (
                <li key={pi}>{point}</li>
              ))}
            </ul>
          </div>
        ))}
      </section>
      <section>
        <h2 className="text-lg font-bold uppercase border-b-2 border-gray-400 pb-1 mb-4">Additional</h2>
        <div className="text-base space-y-2">
          <div>
            <p><strong>Technical Skills:</strong></p>
            <p className="pl-2"><strong>Proficient:</strong> {data.additional.skills.proficient}</p>
            <p className="pl-2"><strong>Familiar With:</strong> {data.additional.skills.familiar}</p>
          </div>
          <div className="mt-2">
            <p><strong>Certifications:</strong> {data.additional.certifications}</p>
          </div>
          <div className="mt-2">
            <p><strong>Languages:</strong> {data.additional.languages}</p>
          </div>
        </div>
      </section>
    </div>
  );
}
