'use client';

import ReactMarkdown from 'react-markdown';
import { Send, Bot, User, Loader2, LockKeyhole, Mail, Trash2 } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useOSStore } from '@/store/useOSStore';

export default function AIAssistantApp() {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isLocked, setIsLocked] = useState(false);
  const [email, setEmail] = useState('');
  const [isUnlocking, setIsUnlocking] = useState(false);
  const [otp, setOtp] = useState('');
  const [isOtpSent, setIsOtpSent] = useState(false);
  const [authError, setAuthError] = useState('');

  const { openApp } = useOSStore();

  // Load from secure Server-Side Session on mount
  useEffect(() => {
    async function loadHistory() {
      try {
        const res = await fetch('/api/chat/history');
        if (res.ok) {
          const data = await res.json();
          if (data.messages && data.messages.length > 0) {
            setMessages(data.messages);
          }
        }
      } catch (err) {
        console.error("Failed to load chat history", err);
      }
    }
    loadHistory();
  }, []);

  const clearChat = async () => {
    setMessages([]);
    try {
      await fetch('/api/chat/history', { method: 'DELETE' });
    } catch (err) { }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => setInput(e.target.value);

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;
    setIsUnlocking(true);
    setAuthError('');
    
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'send_otp', email }),
      });
      const data = await res.json();
      if (res.ok) {
        setIsOtpSent(true);
      } else {
        setAuthError(data.error || "Failed to send code. Please try again.");
      }
    } catch (err) {
      setAuthError("Network error.");
    } finally {
      setIsUnlocking(false);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!otp.trim()) return;
    setIsUnlocking(true);
    setAuthError('');
    
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'verify_otp', email, otp }),
      });
      const data = await res.json();
      if (res.ok) {
        setIsLocked(false);
        setIsOtpSent(false);
        setOtp('');
      } else {
        setAuthError(data.error || "Invalid security code.");
      }
    } catch (err) {
      setAuthError("Network error.");
    } finally {
      setIsUnlocking(false);
    }
  };
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading || isLocked) return;

    const userMessage = { id: Date.now().toString(), role: 'user', parts: [{ type: 'text', text: input }] };
    const newMessages = [...messages, userMessage];

    setMessages(newMessages);
    setInput('');
    setIsLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: newMessages }),
      });

      const data = await res.json();

      if (res.status === 429 || data.error === 'RATE_LIMIT_EXCEEDED') {
        setIsLocked(true);
        // Revert the user's message since it failed
        setMessages(prev => {
          const updated = [...prev];
          updated.pop();
          return updated;
        });
      } else if (data.text) {
        setMessages(prev => [...prev, { id: Date.now().toString(), role: 'assistant', parts: [{ type: 'text', text: data.text }] }]);
      } else if (data.error) {
        console.error("Frontend: API returned an error:", data.error, data.details);
        
        let errorMessage = "I'm sorry, my servers are currently experiencing an issue. Please try again later.";
        
        if (data.details && data.details.includes("Quota exceeded")) {
          errorMessage = "I'm sorry, but my underlying AI provider (Google Gemini) has exhausted its free daily quota. Please come back tomorrow or reach out to Ganesh directly!";
        } else if (data.error) {
          errorMessage = `I encountered an error: ${data.error}`;
        }

        setMessages(prev => [...prev, { id: Date.now().toString(), role: 'assistant', parts: [{ type: 'text', text: errorMessage }] }]);
      }
    } catch (err) {
      console.error("Frontend: Network or fetch error:", err);
      setMessages(prev => [...prev, { id: Date.now().toString(), role: 'assistant', parts: [{ type: 'text', text: "I'm sorry, but I am unable to connect to the server right now. Please check your internet connection and try again." }] }]);
    } finally {
      setIsLoading(false);
    }
  };

  const containerRef = useRef<HTMLDivElement>(null);

  // Auto scroll to bottom
  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [messages]);

  return (
    <div className="h-full flex flex-col bg-white text-gray-800 relative">

      {/* Chat History */}
      <div ref={containerRef} className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6 bg-gray-50 pt-10">

        {messages.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full text-center space-y-4 text-gray-500">
            <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center">
              <Bot size={32} />
            </div>
            <p className="max-w-md">
              Hi! I&apos;m Ganesh&apos;s AI Assistant. Ask me anything about his skills, experience, or recent projects!
            </p>
          </div>
        )}

        {messages.map((m) => (
          <div key={m.id} className={`flex gap-4 max-w-[85%] ${m.role === 'user' ? 'ml-auto flex-row-reverse' : ''}`}>

            <div className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${m.role === 'user' ? 'bg-gold text-white' : 'bg-blue-600 text-white'}`}>
              {m.role === 'user' ? <User size={16} /> : <Bot size={16} />}
            </div>

            <div className={`px-4 py-3 rounded-2xl whitespace-pre-wrap text-sm ${m.role === 'user' ? 'bg-gold text-white rounded-tr-none' : 'bg-white border border-gray-200 shadow-sm text-gray-800 rounded-tl-none'}`}>
              {m.parts?.map((part: any, idx: number) => {
                if (part.type === 'text') {
                  return (
                    <div key={idx} className="prose prose-sm max-w-none dark:prose-invert">
                      <ReactMarkdown
                        components={{
                          h3: ({ node, ...props }) => <h3 className="text-lg font-bold mt-4 mb-2" {...props} />,
                          p: ({ node, ...props }) => <p className="mb-2 last:mb-0" {...props} />,
                          ul: ({ node, ...props }) => <ul className="list-disc pl-5 mb-4" {...props} />,
                          li: ({ node, ...props }) => <li className="mb-1" {...props} />,
                          strong: ({ node, ...props }) => <strong className="font-bold" {...props} />,
                          em: ({ node, ...props }) => <em className="italic" {...props} />,
                          img: ({ node, ...props }) => (
                            <img
                              {...props}
                              className="max-w-[200px] sm:max-w-[250px] w-full h-auto rounded-xl shadow-md border border-gray-200 mt-3 mb-2 pointer-events-none select-none"
                              alt={props.alt || "Image"}
                              draggable={false}
                            />
                          ),
                          a: ({ node, ...props }) => (
                            <a
                              {...props}
                              className="text-blue-600 hover:underline cursor-pointer font-medium"
                              onClick={(e) => {
                                if (props.href && props.href.includes('app=')) {
                                  e.preventDefault();
                                  try {
                                    const url = new URL(props.href, window.location.origin);
                                    const appId = url.searchParams.get('app');
                                    if (appId) {
                                      const title = appId.charAt(0).toUpperCase() + appId.slice(1);
                                      openApp(appId, title);
                                    }
                                  } catch (err) { }
                                }
                              }}
                            />
                          )
                        }}
                      >
                        {part.text}
                      </ReactMarkdown>
                    </div>
                  );
                }
                if (part.type.startsWith('tool-') || part.type === 'dynamic-tool') {
                  const toolName = ('toolName' in part ? part.toolName as string : undefined) || part.type.replace('tool-', '');
                  return (
                    <div key={idx} className="mt-2 text-xs text-blue-500 italic bg-blue-50 px-2 py-1 rounded">
                      Fetching live data from {toolName}...
                    </div>
                  );
                }
                return null;
              })}
            </div>
          </div>
        ))}

        {isLoading && messages[messages.length - 1]?.role === 'user' && (
          <div className="flex gap-4 max-w-[85%]">
            <div className="shrink-0 w-8 h-8 rounded-full flex items-center justify-center bg-blue-600 text-white">
              <Bot size={16} />
            </div>
            <div className="px-4 py-3 rounded-2xl bg-white border border-gray-200 shadow-sm text-gray-800 rounded-tl-none flex items-center gap-2">
              <Loader2 size={16} className="animate-spin text-gray-400" />
              <span className="text-sm text-gray-500 italic">Thinking...</span>
            </div>
          </div>
        )}

      </div>

      {/* Input Area or Lock Screen */}
      <div className="p-4 pb-20 bg-white border-t border-gray-200 shrink-0">
        {isLocked ? (
          <div className="max-w-4xl mx-auto bg-blue-50 border border-blue-100 rounded-xl p-6 text-center shadow-inner">
            <LockKeyhole className="mx-auto mb-3 text-blue-500" size={32} />
            <h3 className="text-lg font-bold text-gray-800 mb-2">
              {isOtpSent ? "Check Your Email" : "Free Limit Reached"}
            </h3>
            <p className="text-sm text-gray-600 mb-4 max-w-md mx-auto">
              {isOtpSent 
                ? `We just sent a 6-digit security code to ${email}. Please enter it below to unlock the AI Assistant.` 
                : "You have reached your 3 free message limit. To get 10 more messages, please verify your professional email address."}
            </p>
            
            {authError && (
              <div className="text-red-500 text-xs mb-3 font-medium px-4 py-2 bg-red-50 border border-red-100 rounded max-w-md mx-auto">
                {authError}
              </div>
            )}

            {!isOtpSent ? (
              <form onSubmit={handleSendOtp} className="relative flex items-center max-w-md mx-auto">
                <Mail className="absolute left-3 text-gray-400" size={18} />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="w-full pl-10 pr-28 py-3 rounded-xl border border-blue-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none bg-white text-gray-800 text-sm transition-all shadow-sm"
                  disabled={isUnlocking}
                />
                <button
                  type="submit"
                  disabled={isUnlocking || !email.trim()}
                  className="absolute right-2 px-4 py-1.5 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 disabled:opacity-50 transition-colors"
                >
                  {isUnlocking ? "Sending..." : "Send Code"}
                </button>
              </form>
            ) : (
              <form onSubmit={handleVerifyOtp} className="relative flex items-center max-w-sm mx-auto">
                <LockKeyhole className="absolute left-3 text-gray-400" size={18} />
                <input
                  type="text"
                  required
                  maxLength={6}
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                  placeholder="123456"
                  className="w-full pl-10 pr-24 py-3 rounded-xl border border-blue-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none bg-white text-gray-800 text-sm tracking-widest text-center font-bold transition-all shadow-sm"
                  disabled={isUnlocking}
                />
                <button
                  type="submit"
                  disabled={isUnlocking || otp.length < 6}
                  className="absolute right-2 px-4 py-1.5 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 disabled:opacity-50 transition-colors"
                >
                  {isUnlocking ? "Verifying..." : "Verify"}
                </button>
              </form>
            )}
            
            {isOtpSent && (
              <button 
                onClick={() => { setIsOtpSent(false); setAuthError(''); setOtp(''); }}
                className="text-xs text-blue-500 hover:underline mt-4 inline-block"
              >
                Change Email Address
              </button>
            )}
          </div>
        ) : (
          <div className="flex items-center gap-8 max-w-5xl mx-auto">
            <form onSubmit={handleSubmit} className="relative flex-1 flex items-center">
              <input
                value={input}
                onChange={handleInputChange}
                placeholder="Ask about Ganesh's projects or skills..."
                className="w-full pl-4 pr-12 py-3 rounded-xl border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none bg-gray-50 text-gray-800 placeholder-gray-400 text-sm transition-all"
                disabled={isLoading}
              />
              <button
                type="submit"
                disabled={isLoading || !input.trim()}
                className="absolute right-2 p-2 text-blue-600 hover:bg-blue-50 rounded-lg disabled:opacity-50 disabled:hover:bg-transparent transition-colors cursor-pointer"
              >
                <Send size={18} />
              </button>
            </form>

            {messages.length > 0 && (
              <button
                type="button"
                onClick={clearChat}
                title="Clear Chat History"
                className="shrink-0 px-4 py-3 bg-red-50 text-red-500 hover:bg-red-100 rounded-xl transition-colors flex items-center justify-center gap-2 border border-red-100 shadow-sm text-sm font-medium"
              >
                <Trash2 size={16} />
                <span className="hidden sm:inline">Clear All Chat History</span>
                <span className="sm:hidden">Clear</span>
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
