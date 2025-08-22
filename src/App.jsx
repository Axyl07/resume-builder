import React, { useState, useRef, useEffect } from 'react';
import html2pdf from 'html2pdf.js';
import Header from './Header';
import ResumeForm from './ResumeForm';
import ResumePreview from './ResumePreview';

export default function App() {
  const [data, setData] = useState({
    name: "ROHAN SHARMA",
    location: "Mumbai, MH",
    phone: "+91 98765 43210",
    email: "rohan.sharma.dev@email.com",
    linkedin: { alias: "LinkedIn", url: "https://linkedin.com/in/rohansharmadev" },
    github: { alias: "Github", url: "https://github.com/rohansharmadev" },
    education: [
      { institution: "Mumbai Institute of Technology", degree: "B.Tech in Computer Engineering", graduation: "Expected: 2026", gpa: "8.8/10", courses: "Data Structures, Web Tech, DBMS, OS, OOP" },
      { institution: "Delhi Public School, Mumbai", degree: "Graduated 2022", graduation: "CBSE (XII): 92%", gpa: "", courses: "" }
    ],
    projects: [
      { title: "BHARATCONNECT - Social Platform for Rural India", points: ["Built a MERN stack social app.", "Implemented real-time chat & JWT auth.", "Deployed backend on Vercel with MongoDB Atlas."], liveLink: { alias: "Demo", url: "#" }, sourceLink: { alias: "Github", url: "#" } },
      { title: "DIGILOCKER API Integration", points: ["Integrated DigiLocker API for document verification.", "React frontend to fetch official docs.", "Handled OAuth 2.0 securely."], liveLink: { alias: "Demo", url: "#" }, sourceLink: { alias: "Github", url: "#" } }
    ],
    achievements: [
      { title: "Zonal Winner, Smart India Hackathon 2024", date: "Sept 2024", points: ["Led team of 5 to win zonal round.", "Received expert accolades for innovation."]}
    ],
    additional: {
      skills: { proficient: "Java, JS, React, Node.js", familiar: "SQL, MongoDB, Python" },
      certifications: "NPTEL Certified - Data Structures, Python, IIT Madras",
      languages: "English, Hindi"
    }
  });

  const previewRef = useRef();
  const [warn, setWarn] = useState(false);

  useEffect(() => {
    if (previewRef.current) {
      const height = previewRef.current.scrollHeight;
      setWarn(height > 1122);
    }
  }, [data]);

  function handlePdf() {
    const options = {
      margin: 0.3,
      filename: 'resume.pdf',
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 1.3, useCORS: true },
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait', compress: true },
      pagebreak: { mode: ['avoid-all'] }
    };
    html2pdf().set(options).from(previewRef.current).save();
  }

  return (
    <>
      <style>{`body { font-family: 'Poppins', sans-serif; }`}</style>
      <div className="min-h-screen bg-black text-gray-300 p-8">
        <div className="max-w-7xl mx-auto">
          <Header onPdf={handlePdf} />
          {warn ? (
            <div className="mb-4 p-3 bg-yellow-900 border border-yellow-600 rounded-lg">
              <span className="text-yellow-300 text-sm font-medium">
                ⚠️ Resume content exceeds one page. Consider reducing content.
              </span>
            </div>
          ) : null}
          <main className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-6">
            <ResumeForm data={data} setData={setData} />
            <div className="bg-gray-900 rounded-lg shadow-lg overflow-hidden ring-1 ring-gray-800 p-2">
              <div ref={previewRef}>
                <ResumePreview data={data} />
              </div>
            </div>
          </main>
        </div>
      </div>
    </>
  );
}
