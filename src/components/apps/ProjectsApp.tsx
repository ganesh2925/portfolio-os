import { RESUME_DATA } from '@/data/resume';
import { ExternalLink, LucideGitFork } from 'lucide-react';

export default function ProjectsApp() {
  return (
    <div className="p-6 md:p-8 h-full overflow-y-auto text-black space-y-12 bg-white">
      <div className="space-y-2">
        <h1 className="text-3xl font-serif tracking-tight text-black">Projects</h1>
        <p className="text-gray-600 text-sm">A selection of my recent work.</p>
      </div>

      <div className="grid gap-8">
        {RESUME_DATA.projects.map((project, i) => (
          <div key={project.id} className="group relative">
            <div className="bg-gray-50 rounded-2xl p-6 md:p-8 space-y-6 border border-gray-200 hover:border-gray-300 hover:shadow-lg transition-all duration-300">
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                <div className="space-y-1">
                  <h2 className="text-xl font-bold font-sans tracking-tight text-black">{project.title}</h2>
                  <div className="text-sm text-blue-600 font-medium">{project.date}</div>
                </div>

                <div className="flex items-center gap-3">
                  <button className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors text-gray-700">
                    <LucideGitFork size={18} />
                  </button>
                  <button className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors text-gray-700">
                    <ExternalLink size={18} />
                  </button>
                </div>
              </div>

              <p className="text-gray-700 leading-relaxed">
                {project.overview}
              </p>

              <div className="space-y-3">
                <div className="text-xs font-semibold tracking-wider text-gray-500 uppercase">Tech Stack</div>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map(tech => (
                    <span key={tech} className="px-3 py-1 rounded-full bg-gray-200 text-gray-800 text-xs font-medium">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="space-y-3 pt-4 border-t border-gray-200">
                <div className="text-xs font-semibold tracking-wider text-gray-500 uppercase">Key Features</div>
                <ul className="space-y-2">
                  {project.features.map((feature, j) => (
                    <li key={j} className="flex gap-3 text-sm text-gray-700">
                      <span className="text-blue-500 shrink-0">✦</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
