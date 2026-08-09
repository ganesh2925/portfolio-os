import { RESUME_DATA } from '@/data/resume';
import { Download, Printer } from 'lucide-react';
import { useOSStore } from '@/store/useOSStore';

export default function ResumeApp() {
  const { openApp } = useOSStore();

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = async () => {
    const element = document.getElementById('resume-content');
    if (!element) return;

    try {
      const html2pdf = (await import('html2pdf.js')).default;

      const opt = {
        margin: [0.5, 0, 0.5, 0] as [number, number, number, number],
        filename: 'Ganesh_Kumili_Resume.pdf',
        image: {
          type: 'jpeg' as const,
          quality: 0.98,
        },
        html2canvas: {
          scale: 2,
          useCORS: true,
        },
        jsPDF: {
          unit: 'in',
          format: 'a4',
          orientation: 'portrait',
        } as const,
      };

      await html2pdf()
        .set(opt)
        .from(element)
        .save();
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert(
        'Failed to generate PDF. Please try printing and saving as PDF instead.'
      );
    }
  };

  return (
    <div className="h-full flex flex-col bg-[#ffffff]">
      {/* PDF Toolbar */}
      <div className="h-12 bg-[#f3f4f6] border-b border-[#e5e7eb] flex items-center justify-between px-4 sticky top-0 z-10 shrink-0">
        <div className="text-sm font-medium text-[#4b5563]">Ganesh_Kumili_Resume.pdf</div>
        <div className="flex gap-2">
          <button onClick={handlePrint} className="p-2 hover:bg-[#e5e7eb] rounded text-[#4b5563] transition-colors" title="Print">
            <Printer size={16} />
          </button>
          <button onClick={handleDownload} className="p-2 hover:bg-[#e5e7eb] rounded text-[#4b5563] transition-colors" title="Download">
            <Download size={16} />
          </button>
        </div>
      </div>

      {/* PDF Page Container */}
      <div className="flex-1 overflow-auto bg-[#e5e7eb] p-8 flex justify-center items-start">
        {/* A4 Page Representation */}
        <div id="resume-content" className="bg-[#ffffff] shadow-2xl w-full max-w-[800px] min-h-[1131px] h-fit shrink-0 p-12 text-[#000000] font-sans">
          {/* Header */}
          <header className="text-center border-b-2 border-[#000000] pb-6 mb-6">
            <h1 className="text-4xl font-bold uppercase tracking-widest">{RESUME_DATA.personal.name}</h1>
            <h2 className="text-xl text-[#4b5563] mt-2 uppercase tracking-wider">{RESUME_DATA.personal.role}</h2>
            <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 mt-4 text-sm text-[#4b5563]">
              <button
                onClick={() => openApp('contact', 'Contact')}
                className="text-[#2563eb] hover:underline hover:text-[#1e40af] transition-colors font-medium cursor-pointer"
              >
                {RESUME_DATA.personal.email}
              </button>
              <span>•</span>
              <a href={`https://${RESUME_DATA.personal.linkedin}`} className="text-[#2563eb]">{RESUME_DATA.personal.linkedin}</a>
            </div>
            <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 mt-1 text-sm text-[#4b5563]">
              <a href={`https://${RESUME_DATA.personal.github}`} className="text-[#2563eb]">{RESUME_DATA.personal.github}</a>
              <span>•</span>
              <a href={`https://${RESUME_DATA.personal.portfolio}`} className="text-[#2563eb]">{RESUME_DATA.personal.portfolio}</a>
            </div>
          </header>

          {/* Summary */}
          <section className="mb-6">
            <h3 className="text-lg font-bold uppercase border-b border-[#d1d5db] mb-3">Professional Summary</h3>
            <p className="text-sm text-[#1f2937] leading-relaxed text-justify">
              {RESUME_DATA.personal.summary}
            </p>
          </section>

          {/* Skills */}
          <section className="mb-6">
            <h3 className="text-lg font-bold uppercase border-b border-[#d1d5db] mb-3">Technical Skills</h3>
            <div className="text-sm space-y-1 text-[#1f2937]">
              <div><span className="font-bold">Languages & Core Tech:</span> {RESUME_DATA.skills.languages.join(', ')}</div>
              <div><span className="font-bold">Frameworks & Libraries:</span> {RESUME_DATA.skills.frameworks.join(', ')}</div>
              <div><span className="font-bold">Tools & Architecture:</span> {RESUME_DATA.skills.tools.join(', ')}</div>
            </div>
          </section>

          {/* Experience */}
          <section className="mb-6">
            <h3 className="text-lg font-bold uppercase border-b border-[#d1d5db] mb-3">Professional Experience</h3>
            <div className="space-y-5">
              {RESUME_DATA.experience.map(exp => (
                <div key={exp.id}>
                  <div className="flex justify-between items-baseline mb-1">
                    <div className="font-bold text-base">{exp.role}</div>
                    <div className="text-sm font-semibold text-[#374151]">{exp.startDate} – {exp.endDate}</div>
                  </div>
                  <div className="flex justify-between items-baseline mb-2">
                    <div className="italic text-[#374151] text-sm">{exp.company}</div>
                    <div className="text-sm text-[#4b5563]">{exp.location}</div>
                  </div>
                  <ul className="list-disc list-outside ml-4 text-sm text-[#1f2937] space-y-1">
                    {exp.description.map((desc, i) => <li key={i}>{desc}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Projects */}
          <section className="mb-6">
            <h3 className="text-lg font-bold uppercase border-b border-[#d1d5db] mb-3">Key Projects & Publications</h3>
            <div className="space-y-4">
              {RESUME_DATA.projects.map(proj => (
                <div key={proj.id}>
                  <div className="flex justify-between items-baseline mb-2">
                    <div className="font-bold text-sm">{proj.title}</div>
                    <div className="text-sm font-semibold text-[#374151]">{proj.date}</div>
                  </div>
                  <ul className="list-disc list-outside ml-4 text-sm text-[#1f2937] space-y-1">
                    {proj.features.map((feat, i) => <li key={i}>{feat}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Education */}
          <section className="mb-6">
            <h3 className="text-lg font-bold uppercase border-b border-[#d1d5db] mb-3">Education</h3>
            <div className="space-y-3">
              {RESUME_DATA.education.map(edu => (
                <div key={edu.id}>
                  <div className="flex justify-between items-baseline">
                    <div className="font-bold text-sm">{edu.institution}</div>
                    <div className="text-sm font-semibold text-[#374151]">{edu.date}</div>
                  </div>
                  <div className="flex justify-between items-baseline text-sm text-[#374151] mt-1">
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
