'use client';

import { useState, useRef, useEffect } from 'react';
import { RESUME_DATA } from '@/data/resume';
import { useOSStore } from '@/store/useOSStore';

interface CommandOutput {
  command: string;
  output: React.ReactNode;
}

export default function TerminalApp() {
  const [history, setHistory] = useState<CommandOutput[]>([]);
  const [input, setInput] = useState('');
  const terminalRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const { openApp } = useOSStore();

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [history]);

  const handleCommand = (cmd: string) => {
    const trimmed = cmd.trim().toLowerCase();
    let output: React.ReactNode = '';

    switch (trimmed) {
      case 'help':
        output = (
          <div className="space-y-1 text-gray-300">
            <div><span className="text-gold font-bold">help</span>       - Show this message</div>
            <div><span className="text-gold font-bold">whoami</span>     - About me</div>
            <div><span className="text-gold font-bold">experience</span> - Work experience</div>
            <div><span className="text-gold font-bold">projects</span>   - Open Projects app</div>
            <div><span className="text-gold font-bold">skills</span>     - Technical skills</div>
            <div><span className="text-gold font-bold">resume</span>     - Open Resume app</div>
            <div><span className="text-gold font-bold">clear</span>      - Clear terminal output</div>
          </div>
        );
        break;
      case 'whoami':
        output = (
          <div className="text-gray-300">
            Hi, I'm <span className="text-white font-bold">{RESUME_DATA.personal.name}</span>.<br />
            {RESUME_DATA.personal.summary}
          </div>
        );
        break;
      case 'experience':
        output = (
          <div className="space-y-4">
            {RESUME_DATA.experience.map(exp => (
              <div key={exp.id}>
                <div className="text-white font-bold">{exp.role} @ {exp.company}</div>
                <div className="text-gray-400 text-xs">{exp.startDate} - {exp.endDate} | {exp.location}</div>
              </div>
            ))}
          </div>
        );
        break;
      case 'skills':
        output = (
          <div className="space-y-2">
            <div><span className="text-gold font-bold">Languages:</span> {RESUME_DATA.skills.languages.join(', ')}</div>
            <div><span className="text-gold font-bold">Frameworks:</span> {RESUME_DATA.skills.frameworks.join(', ')}</div>
            <div><span className="text-gold font-bold">Tools:</span> {RESUME_DATA.skills.tools.join(', ')}</div>
          </div>
        );
        break;
      case 'projects':
        openApp('projects', 'Projects');
        output = <div className="text-green-400">Launching Projects...</div>;
        break;
      case 'resume':
        openApp('resume', 'Resume');
        output = <div className="text-green-400">Launching Resume...</div>;
        break;
      case 'clear':
        setHistory([]);
        return;
      case '':
        output = '';
        break;
      default:
        output = <div className="text-red-400">Command not found: {cmd}. Type 'help' for available commands.</div>;
    }

    setHistory(prev => [...prev, { command: cmd, output }]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleCommand(input);
    setInput('');
  };

  return (
    <div className="h-full p-4 md:p-6 font-mono text-sm overflow-hidden flex flex-col bg-white text-gray-800">
      <div 
        ref={terminalRef}
        className="flex-1 overflow-y-auto space-y-4"
        onClick={() => inputRef.current?.focus()}
      >
        <div className="text-gray-500 mb-6">
          Ganesh OS [Version 1.0.0]<br />
          (c) 2026 Ganesh Kumili. All rights reserved.<br /><br />
          Type 'help' to see available commands.
        </div>

        {history.map((entry, i) => (
          <div key={i} className="space-y-1">
            <div className="flex gap-2 text-blue-600">
              <span>visitor@ganesh-os:~$</span>
              <span className="text-gray-800">{entry.command}</span>
            </div>
            <div className="text-gray-700 whitespace-pre-wrap">{entry.output}</div>
          </div>
        ))}

        <div className="flex gap-2 text-blue-600">
          <span>visitor@ganesh-os:~$</span>
          <form onSubmit={handleSubmit} className="flex-1">
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="w-full bg-transparent outline-none text-gray-800 caret-blue-600"
              autoFocus
            />
          </form>
        </div>
      </div>
    </div>
  );
}
