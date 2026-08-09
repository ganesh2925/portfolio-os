import { RESUME_DATA } from '@/data/resume';
import { Download, Printer } from 'lucide-react';

export default function ResumeApp() {
  return (
    <div className="h-full flex flex-col bg-white">
      {/* PDF Toolbar */}
      <div className="h-12 bg-gray-100 border-b border-gray-200 flex items-center justify-between px-4 sticky top-0 z-10 shrink-0">
        <div className="text-sm font-medium text-gray-600">Ganesh_Kumili_Resume.pdf</div>
        <div className="flex gap-2">
          <button className="p-2 hover:bg-gray-200 rounded text-gray-600 transition-colors" title="Print">
            <Printer size={16} />
          </button>
          <button className="p-2 hover:bg-gray-200 rounded text-gray-600 transition-colors" title="Download">
            <Download size={16} />
          </button>
        </div>
      </div>

      {/* PDF Page Container */}
      <div className="flex-1 overflow-auto bg-gray-200 p-8 flex justify-center items-start">
        {/* A4 Page Representation */}
        <div className="bg-white shadow-2xl w-full max-w-[800px] min-h-[1131px] h-fit shrink-0 p-12 text-black font-sans">
          {/* Header */}
          <header className="text-center border-b-2 border-black pb-6 mb-6">
            <h1 className="text-4xl font-bold uppercase tracking-widest">{RESUME_DATA.personal.name}</h1>
            <h2 className="text-xl text-gray-600 mt-2 uppercase tracking-wider">{RESUME_DATA.personal.role}</h2>
            <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 mt-4 text-sm text-gray-600">
              <span>{RESUME_DATA.personal.email}</span>
              <span>•</span>
              <span>{RESUME_DATA.personal.phone}</span>
              <span>•</span>
              <a href={`https://${RESUME_DATA.personal.linkedin}`} className="text-blue-600">{RESUME_DATA.personal.linkedin}</a>
            </div>
            <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 mt-1 text-sm text-gray-600">
              <a href={`https://${RESUME_DATA.personal.github}`} className="text-blue-600">{RESUME_DATA.personal.github}</a>
              <span>•</span>
              <a href={`https://${RESUME_DATA.personal.portfolio}`} className="text-blue-600">{RESUME_DATA.personal.portfolio}</a>
            </div>
          </header>

          {/* Summary */}
          <section className="mb-6">
            <h3 className="text-lg font-bold uppercase border-b border-gray-300 mb-3">Professional Summary</h3>
            <p className="text-sm text-gray-800 leading-relaxed text-justify">
              {RESUME_DATA.personal.summary}
            </p>
          </section>

          {/* Skills */}
          <section className="mb-6">
            <h3 className="text-lg font-bold uppercase border-b border-gray-300 mb-3">Technical Skills</h3>
            <div className="text-sm space-y-1 text-gray-800">
              <div><span className="font-bold">Languages & Core Tech:</span> {RESUME_DATA.skills.languages.join(', ')}</div>
              <div><span className="font-bold">Frameworks & Libraries:</span> {RESUME_DATA.skills.frameworks.join(', ')}</div>
              <div><span className="font-bold">Tools & Architecture:</span> {RESUME_DATA.skills.tools.join(', ')}</div>
            </div>
          </section>

          {/* Experience */}
          <section className="mb-6">
            <h3 className="text-lg font-bold uppercase border-b border-gray-300 mb-3">Professional Experience</h3>
            <div className="space-y-5">
              {RESUME_DATA.experience.map(exp => (
                <div key={exp.id}>
                  <div className="flex justify-between items-baseline mb-1">
                    <div className="font-bold text-base">{exp.role}</div>
                    <div className="text-sm font-semibold text-gray-700">{exp.startDate} – {exp.endDate}</div>
                  </div>
                  <div className="flex justify-between items-baseline mb-2">
                    <div className="italic text-gray-700 text-sm">{exp.company}</div>
                    <div className="text-sm text-gray-600">{exp.location}</div>
                  </div>
                  <ul className="list-disc list-outside ml-4 text-sm text-gray-800 space-y-1">
                    {exp.description.map((desc, i) => <li key={i}>{desc}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Projects */}
          <section className="mb-6">
            <h3 className="text-lg font-bold uppercase border-b border-gray-300 mb-3">Key Projects & Publications</h3>
            <div className="space-y-4">
              {RESUME_DATA.projects.map(proj => (
                <div key={proj.id}>
                  <div className="flex justify-between items-baseline mb-2">
                    <div className="font-bold text-sm">{proj.title}</div>
                    <div className="text-sm font-semibold text-gray-700">{proj.date}</div>
                  </div>
                  <ul className="list-disc list-outside ml-4 text-sm text-gray-800 space-y-1">
                    {proj.features.map((feat, i) => <li key={i}>{feat}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </section>
          
          {/* Education */}
          <section className="mb-6">
            <h3 className="text-lg font-bold uppercase border-b border-gray-300 mb-3">Education</h3>
            <div className="space-y-3">
              {RESUME_DATA.education.map(edu => (
                <div key={edu.id}>
                  <div className="flex justify-between items-baseline">
                    <div className="font-bold text-sm">{edu.institution}</div>
                    <div className="text-sm font-semibold text-gray-700">{edu.date}</div>
                  </div>
                  <div className="flex justify-between items-baseline text-sm text-gray-700 mt-1">
                    <div className="italic">{edu.degree}</div>
                    <div>{edu.grade}</div>
                  </div>
                </div>
              ))}
            </div>
          </section>
          
        </div>
      </div>
    </div>
  );
}
