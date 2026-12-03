const TECH_ITEMS = [
  {
    name: "JAVASCRIPT",
    category: "Language",
    glow: "hover:border-yellow-400/60 hover:shadow-[0_0_25px_rgba(250,204,21,0.15)]",
    svg: (
      <svg viewBox="0 0 24 24" className="size-10 shrink-0" fill="none">
        <rect width="24" height="24" rx="4" fill="#F7DF1E" />
        <path
          d="M16.6 18.2c.4.7 1 1.2 2 1.2.8 0 1.4-.4 1.4-1 0-.7-.5-.9-1.5-1.3l-.5-.2c-1.5-.6-2.4-1.4-2.4-3.1 0-1.5 1.2-2.7 3-2.7 1.3 0 2.2.5 2.9 1.6l-1.6 1c-.3-.6-.7-.9-1.3-.9-.6 0-1 .4-1 .9 0 .6.4.9 1.3 1.3l.5.2c1.7.7 2.7 1.5 2.7 3.2 0 1.8-1.4 2.8-3.4 2.8-1.9 0-3.1-.9-3.7-2.1l1.6-.9Zm-6.8.2c.3.5.6 1 1.3 1 .6 0 1-.3 1-1.3v-6.9h2v7c0 2.1-1.2 3.1-3 3.1-1.6 0-2.5-.8-3-1.8l1.7-1.1Z"
          fill="#000"
        />
      </svg>
    ),
  },
  {
    name: "REACT",
    category: "Frontend Library",
    glow: "hover:border-cyan-400/60 hover:shadow-[0_0_25px_rgba(34,211,238,0.15)]",
    svg: (
      <svg viewBox="0 0 24 24" className="size-10 shrink-0 text-[#61DAFB]" fill="none">
        <circle cx="12" cy="12" r="2.1" fill="currentColor" />
        <ellipse cx="12" cy="12" rx="10" ry="4.2" stroke="currentColor" strokeWidth="1.5" />
        <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(60 12 12)" stroke="currentColor" strokeWidth="1.5" />
        <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(120 12 12)" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
  {
    name: "TAILWINDCSS",
    category: "CSS Framework",
    glow: "hover:border-sky-400/60 hover:shadow-[0_0_25px_rgba(56,189,248,0.15)]",
    svg: (
      <svg viewBox="0 0 24 24" className="size-10 shrink-0 text-[#38BDF8]" fill="currentColor">
        <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.09 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.91-1.35C15.61 7.15 14.5 6 12 6ZM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.91 1.35C8.39 16.85 9.5 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.91-1.35C10.61 13.15 9.5 12 7 12Z" />
      </svg>
    ),
  },
  {
    name: "NODE.JS",
    category: "Runtime Environment",
    glow: "hover:border-green-500/60 hover:shadow-[0_0_25px_rgba(34,197,94,0.15)]",
    svg: (
      <svg viewBox="0 0 24 24" className="size-10 shrink-0 text-[#5FA04E]" fill="currentColor">
        <path d="M12 1.85c-.27 0-.55.07-.78.2l-7.44 4.3c-.48.28-.78.8-.78 1.36v8.58c0 .56.3 1.08.78 1.36l7.44 4.3c.46.26 1.1.26 1.56 0l7.44-4.3c.48-.28.78-.8.78-1.36V7.71c0-.56-.3-1.08-.78-1.36l-7.44-4.3a1.54 1.54 0 0 0-.78-.2Zm0 2.05 6.95 4.02v8.04L12 19.98l-6.95-4.02V7.92L12 3.9Zm0 3.3c-2.32 0-3.8 1.1-3.8 2.66 0 1.62 1.25 2.18 3.26 2.38 2.42.24 2.6.6 2.6 1.08 0 .83-.67 1.18-2.24 1.18-1.98 0-2.4-.5-2.55-1.5H7.75c.18 2.1 1.55 2.9 4.07 2.9 2.35 0 3.85-.98 3.85-2.72 0-1.7-1.15-2.16-3.56-2.48-2.13-.28-2.3-.56-2.3-1.02 0-.62.53-1.08 2.19-1.08 1.48 0 2.02.32 2.25 1.34h1.52c-.23-1.85-1.45-2.74-3.77-2.74Z" />
      </svg>
    ),
  },
  {
    name: "FIREBASE",
    category: "Backend & Database",
    glow: "hover:border-amber-500/60 hover:shadow-[0_0_25px_rgba(245,158,11,0.15)]",
    svg: (
      <svg viewBox="0 0 24 24" className="size-10 shrink-0" fill="none">
        <path
          d="M4.5 17.5 7.4 3.2c.1-.6.9-.7 1.2-.2l2.6 4.9 3.1-5.8c.3-.5 1-.5 1.2.1l4 15.3-7.5 4.3-7.5-4.3Z"
          fill="#FFA000"
        />
        <path d="m4.5 17.5 7.5 4.3 7.5-4.3-2.5-9.6-12.5 9.6Z" fill="#FFCA28" />
        <path d="m12 21.8 7.5-4.3-2.5-9.6L12 12v9.8Z" fill="#F57C00" />
      </svg>
    ),
  },
  {
    name: "GITHUB",
    category: "Version Control",
    glow: "hover:border-white/60 hover:shadow-[0_0_25px_rgba(255,255,255,0.15)]",
    svg: (
      <svg viewBox="0 0 24 24" className="size-10 shrink-0 text-white" fill="currentColor">
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"
        />
      </svg>
    ),
  },
  {
    name: "VERCEL",
    category: "Deployment & Hosting",
    glow: "hover:border-white/60 hover:shadow-[0_0_25px_rgba(255,255,255,0.15)]",
    svg: (
      <svg viewBox="0 0 24 24" className="size-10 shrink-0 text-white" fill="currentColor">
        <path d="M12 3 22 20.5H2L12 3Z" />
      </svg>
    ),
  },
  {
    name: "CLAUDE",
    category: "AI Assistant",
    glow: "hover:border-orange-400/60 hover:shadow-[0_0_25px_rgba(217,119,87,0.2)]",
    svg: (
      <svg viewBox="0 0 24 24" className="size-10 shrink-0 text-[#D97757]" fill="currentColor">
        <path d="M12 2c.55 0 1 .45 1 1v5.17l3.66-3.66a1 1 0 1 1 1.41 1.41L14.41 9.59l5.01-1.34a1 1 0 1 1 .52 1.93L14.93 11.5l5.01 1.34a1 1 0 1 1-.52 1.93l-5.01-1.34 3.66 3.66a1 1 0 1 1-1.41 1.41L13 14.83V20a1 1 0 1 1-2 0v-5.17l-3.66 3.66a1 1 0 1 1-1.41-1.41l3.66-3.66-5.01 1.34a1 1 0 1 1-.52-1.93L9.07 11.5 4.06 10.16a1 1 0 1 1 .52-1.93l5.01 1.34-3.66-3.66a1 1 0 1 1 1.41-1.41L11 8.17V3c0-.55.45-1 1-1Z" />
      </svg>
    ),
  },
  {
    name: "GEMINI",
    category: "AI Assistant",
    glow: "hover:border-indigo-400/60 hover:shadow-[0_0_25px_rgba(129,140,248,0.2)]",
    svg: (
      <svg viewBox="0 0 24 24" className="size-10 shrink-0" fill="none">
        <defs>
          <linearGradient id="geminiGrad" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#4285F4" />
            <stop offset="50%" stopColor="#9B72CB" />
            <stop offset="100%" stopColor="#D96570" />
          </linearGradient>
        </defs>
        <path
          d="M12 2C12.35 7.45 16.55 11.65 22 12C16.55 12.35 12.35 16.55 12 22C11.65 16.55 7.45 12.35 2 12C7.45 11.65 11.65 7.45 12 2Z"
          fill="url(#geminiGrad)"
        />
      </svg>
    ),
  },
];

export function TechStack() {
  return (
    <div className="mt-12 grid grid-cols-1 gap-6 font-['Inter_Tight'] sm:grid-cols-2 lg:grid-cols-3">
      {TECH_ITEMS.map((tech) => (
        <div
          key={tech.name}
          className={`flex items-center gap-4 rounded-2xl border-2 border-gray-800 bg-gray-900/40 p-5 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 ${tech.glow}`}
        >
          <div className="flex size-14 shrink-0 items-center justify-center rounded-xl border border-gray-800 bg-black/60">
            {tech.svg}
          </div>
          <div>
            <h3 className="text-lg font-bold tracking-wider text-white">
              {tech.name}
            </h3>
            <p className="text-xs text-gray-400">{tech.category}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
