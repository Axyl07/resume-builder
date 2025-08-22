import React from 'react';
import ResumeInputCard from './ResumeInputCard';

export default function ResumeSectionAccordion({ data, setData }) {

  function handleSimple(path, value) {
    setData(old => {
      const split = path.split('.');
      const copy = JSON.parse(JSON.stringify(old));
      let obj = copy;
      for (let i = 0; i < split.length - 1; i++) obj = obj[split[i]];
      obj[split[split.length - 1]] = value;
      return copy;
    });
  }

  function addItem(section) {
    setData(old => {
      const copy = JSON.parse(JSON.stringify(old));
      const arr = copy[section];
      const first = arr[0] || {};
      const next = Object.fromEntries(Object.keys(first).map(k => [k, Array.isArray(first[k]) ? [] : typeof first[k] === 'object' ? { alias: '', url: '' } : '']));
      if (next.points !== undefined) next.points = [''];
      arr.push(next);
      return copy;
    });
  }

  function removeItem(section, i) {
    setData(old => {
      const copy = JSON.parse(JSON.stringify(old));
      copy[section].splice(i, 1);
      return copy;
    });
  }

  function addPoint(section, itemIndex) {
    setData(old => {
      const copy = JSON.parse(JSON.stringify(old));
      copy[section][itemIndex].points.push('');
      return copy;
    });
  }

  function removePoint(section, itemIndex, pointIndex) {
    setData(old => {
      const copy = JSON.parse(JSON.stringify(old));
      copy[section][itemIndex].points.splice(pointIndex, 1);
      return copy;
    });
  }

  return (
    <div className="bg-black border border-gray-800 rounded-lg shadow-sm p-6">
      <ResumeInputCard
        title="Personal Information"
        children={
          <div className="space-y-4">
            <input 
              className="w-full p-3 rounded bg-gray-900 border border-gray-700 text-xs text-gray-50 placeholder:text-gray-500" 
              value={data.name} 
              onChange={e => handleSimple('name', e.target.value)} 
              placeholder="Full Name" 
            />
            <div className="grid grid-cols-2 gap-4">
              <input 
                className="p-3 rounded bg-gray-900 border border-gray-700 text-xs text-gray-50 placeholder:text-gray-500" 
                value={data.location} 
                onChange={e => handleSimple('location', e.target.value)} 
                placeholder="Location" 
              />
              <input 
                className="p-3 rounded bg-gray-900 border border-gray-700 text-xs text-gray-50 placeholder:text-gray-500" 
                value={data.phone} 
                onChange={e => handleSimple('phone', e.target.value)} 
                placeholder="Phone" 
              />
            </div>
            <input 
              className="w-full p-3 rounded bg-gray-900 border border-gray-700 text-xs text-gray-50 placeholder:text-gray-500" 
              value={data.email} 
              onChange={e => handleSimple('email', e.target.value)} 
              placeholder="Email" 
            />
            <div className="grid grid-cols-2 gap-4">
              <input 
                className="p-3 rounded bg-gray-900 border border-gray-700 text-xs text-gray-50 placeholder:text-gray-500" 
                value={data.linkedin.alias} 
                onChange={e => handleSimple('linkedin.alias', e.target.value)} 
                placeholder="LinkedIn Alias" 
              />
              <input 
                className="p-3 rounded bg-gray-900 border border-gray-700 text-xs text-gray-50 placeholder:text-gray-500" 
                value={data.linkedin.url} 
                onChange={e => handleSimple('linkedin.url', e.target.value)} 
                placeholder="LinkedIn URL" 
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <input 
                className="p-3 rounded bg-gray-900 border border-gray-700 text-xs text-gray-50 placeholder:text-gray-500" 
                value={data.github.alias} 
                onChange={e => handleSimple('github.alias', e.target.value)} 
                placeholder="GitHub Alias" 
              />
              <input 
                className="p-3 rounded bg-gray-900 border border-gray-700 text-xs text-gray-50 placeholder:text-gray-500" 
                value={data.github.url} 
                onChange={e => handleSimple('github.url', e.target.value)} 
                placeholder="GitHub URL" 
              />
            </div>
          </div>
        }
      />

      <ResumeInputCard
        title="Education"
        children={
          <div className="space-y-4">
            {data.education.map((ed, i) => (
              <div className="bg-gray-900 p-4 rounded border border-gray-700 relative" key={i}>
                <button 
                  className="absolute top-2 right-2 px-2 py-1 bg-red-600 text-white rounded text-xs" 
                  onClick={() => removeItem('education', i)}
                >
                  Remove
                </button>
                <div className="space-y-3">
                  <input 
                    className="w-full p-2 rounded bg-gray-800 border border-gray-600 text-xs text-gray-50" 
                    value={ed.institution} 
                    onChange={e => handleSimple(`education.${i}.institution`, e.target.value)} 
                    placeholder="Institution" 
                  />
                  <input 
                    className="w-full p-2 rounded bg-gray-800 border border-gray-600 text-xs text-gray-50" 
                    value={ed.degree} 
                    onChange={e => handleSimple(`education.${i}.degree`, e.target.value)} 
                    placeholder="Degree" 
                  />
                  <input 
                    className="w-full p-2 rounded bg-gray-800 border border-gray-600 text-xs text-gray-50" 
                    value={ed.graduation} 
                    onChange={e => handleSimple(`education.${i}.graduation`, e.target.value)} 
                    placeholder="Graduation Date" 
                  />
                  <input 
                    className="w-full p-2 rounded bg-gray-800 border border-gray-600 text-xs text-gray-50" 
                    value={ed.gpa} 
                    onChange={e => handleSimple(`education.${i}.gpa`, e.target.value)} 
                    placeholder="GPA (Optional)" 
                  />
                  <textarea 
                    className="w-full p-2 rounded bg-gray-800 border border-gray-600 text-xs text-gray-50 min-h-[60px]" 
                    value={ed.courses} 
                    onChange={e => handleSimple(`education.${i}.courses`, e.target.value)} 
                    placeholder="Relevant Coursework" 
                    rows="2"
                  />
                </div>
              </div>
            ))}
            <button 
              className="w-full p-2 border border-gray-700 bg-transparent text-gray-300 hover:bg-gray-800 rounded text-xs" 
              onClick={() => addItem('education')}
            >
              Add Education
            </button>
          </div>
        }
      />

      <ResumeInputCard
        title="Projects"
        children={
          <div className="space-y-4">
            {data.projects.map((proj, i) => (
              <div className="bg-gray-900 p-4 rounded border border-gray-700 relative" key={i}>
                <button 
                  className="absolute top-2 right-2 px-2 py-1 bg-red-600 text-white rounded text-xs" 
                  onClick={() => removeItem('projects', i)}
                >
                  Remove
                </button>
                <div className="space-y-3">
                  <input 
                    className="w-full p-2 rounded bg-gray-800 border border-gray-600 text-xs text-gray-50" 
                    value={proj.title} 
                    onChange={e => handleSimple(`projects.${i}.title`, e.target.value)} 
                    placeholder="Project Title" 
                  />
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Description Points</label>
                    {proj.points.map((point, pi) => (
                      <div key={pi} className="flex gap-2 mb-2">
                        <textarea 
                          className="flex-1 p-2 rounded bg-gray-800 border border-gray-600 text-xs text-gray-50 min-h-[60px]" 
                          value={point} 
                          onChange={e => handleSimple(`projects.${i}.points.${pi}`, e.target.value)} 
                          placeholder={`Point ${pi + 1}`} 
                          rows="2"
                        />
                        <button 
                          className="px-2 py-1 bg-red-600 text-white rounded text-xs" 
                          onClick={() => removePoint('projects', i, pi)}
                        >
                          Remove
                        </button>
                      </div>
                    ))}
                    <button 
                      className="px-3 py-1 bg-blue-600 text-white rounded text-xs" 
                      onClick={() => addPoint('projects', i)}
                    >
                      Add Point
                    </button>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <input 
                      className="p-2 rounded bg-gray-800 border border-gray-600 text-xs text-gray-50" 
                      value={proj.liveLink.alias} 
                      onChange={e => handleSimple(`projects.${i}.liveLink.alias`, e.target.value)} 
                      placeholder="Live Demo Alias" 
                    />
                    <input 
                      className="p-2 rounded bg-gray-800 border border-gray-600 text-xs text-gray-50" 
                      value={proj.liveLink.url} 
                      onChange={e => handleSimple(`projects.${i}.liveLink.url`, e.target.value)} 
                      placeholder="Live Demo URL" 
                    />
                    <input 
                      className="p-2 rounded bg-gray-800 border border-gray-600 text-xs text-gray-50" 
                      value={proj.sourceLink.alias} 
                      onChange={e => handleSimple(`projects.${i}.sourceLink.alias`, e.target.value)} 
                      placeholder="Source Code Alias" 
                    />
                    <input 
                      className="p-2 rounded bg-gray-800 border border-gray-600 text-xs text-gray-50" 
                      value={proj.sourceLink.url} 
                      onChange={e => handleSimple(`projects.${i}.sourceLink.url`, e.target.value)} 
                      placeholder="Source Code URL" 
                    />
                  </div>
                </div>
              </div>
            ))}
            <button 
              className="w-full p-2 border border-gray-700 bg-transparent text-gray-300 hover:bg-gray-800 rounded text-xs" 
              onClick={() => addItem('projects')}
            >
              Add Project
            </button>
          </div>
        }
      />

      <ResumeInputCard
        title="Achievements"
        children={
          <div className="space-y-4">
            {data.achievements.map((ach, i) => (
              <div className="bg-gray-900 p-4 rounded border border-gray-700 relative" key={i}>
                <button 
                  className="absolute top-2 right-2 px-2 py-1 bg-red-600 text-white rounded text-xs" 
                  onClick={() => removeItem('achievements', i)}
                >
                  Remove
                </button>
                <div className="space-y-3">
                  <div className="grid grid-cols-3 gap-4">
                    <input 
                      className="col-span-2 p-2 rounded bg-gray-800 border border-gray-600 text-xs text-gray-50" 
                      value={ach.title} 
                      onChange={e => handleSimple(`achievements.${i}.title`, e.target.value)} 
                      placeholder="Achievement Title" 
                    />
                    <input 
                      className="p-2 rounded bg-gray-800 border border-gray-600 text-xs text-gray-50" 
                      value={ach.date} 
                      onChange={e => handleSimple(`achievements.${i}.date`, e.target.value)} 
                      placeholder="Date" 
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Description Points</label>
                    {ach.points.map((point, pi) => (
                      <div key={pi} className="flex gap-2 mb-2">
                        <textarea 
                          className="flex-1 p-2 rounded bg-gray-800 border border-gray-600 text-xs text-gray-50 min-h-[60px]" 
                          value={point} 
                          onChange={e => handleSimple(`achievements.${i}.points.${pi}`, e.target.value)} 
                          placeholder={`Point ${pi + 1}`} 
                          rows="2"
                        />
                        <button 
                          className="px-2 py-1 bg-red-600 text-white rounded text-xs" 
                          onClick={() => removePoint('achievements', i, pi)}
                        >
                          Remove
                        </button>
                      </div>
                    ))}
                    <button 
                      className="px-3 py-1 bg-blue-600 text-white rounded text-xs" 
                      onClick={() => addPoint('achievements', i)}
                    >
                      Add Point
                    </button>
                  </div>
                </div>
              </div>
            ))}
            <button 
              className="w-full p-2 border border-gray-700 bg-transparent text-gray-300 hover:bg-gray-800 rounded text-xs" 
              onClick={() => addItem('achievements')}
            >
              Add Achievement
            </button>
          </div>
        }
      />

      <ResumeInputCard
        title="Additional Information"
        children={
          <div className="space-y-4">
            <div className="bg-gray-900 p-4 rounded border border-gray-700">
              <div className="space-y-3">
                <label className="block text-sm font-medium text-gray-300">Technical Skills (Proficient)</label>
                <textarea 
                  className="w-full p-2 rounded bg-gray-800 border border-gray-600 text-xs text-gray-50 min-h-[60px]" 
                  value={data.additional.skills.proficient} 
                  onChange={e => handleSimple('additional.skills.proficient', e.target.value)} 
                  placeholder="e.g., Java, HTML, CSS, JavaScript..." 
                  rows="2"
                />
                <label className="block text-sm font-medium text-gray-300">Technical Skills (Familiar With)</label>
                <textarea 
                  className="w-full p-2 rounded bg-gray-800 border border-gray-600 text-xs text-gray-50 min-h-[60px]" 
                  value={data.additional.skills.familiar} 
                  onChange={e => handleSimple('additional.skills.familiar', e.target.value)} 
                  placeholder="e.g., SQL, Node.js, Firebase..." 
                  rows="2"
                />
              </div>
            </div>
            <div className="bg-gray-900 p-4 rounded border border-gray-700">
              <div className="space-y-3">
                <label className="block text-sm font-medium text-gray-300">Certifications & Training</label>
                <textarea 
                  className="w-full p-2 rounded bg-gray-800 border border-gray-600 text-xs text-gray-50 min-h-[60px]" 
                  value={data.additional.certifications} 
                  onChange={e => handleSimple('additional.certifications', e.target.value)} 
                  placeholder="Certification details" 
                  rows="2"
                />
              </div>
            </div>
            <div className="bg-gray-900 p-4 rounded border border-gray-700">
              <div className="space-y-3">
                <label className="block text-sm font-medium text-gray-300">Languages</label>
                <input 
                  className="w-full p-2 rounded bg-gray-800 border border-gray-600 text-xs text-gray-50" 
                  value={data.additional.languages} 
                  onChange={e => handleSimple('additional.languages', e.target.value)} 
                  placeholder="e.g., Fluent in English, Hindi" 
                />
              </div>
            </div>
          </div>
        }
      />
    </div>
  );
}
