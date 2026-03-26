import { useState } from "react";

const UrlForm = ({ onSubmit }) => {
  const [url, setUrl] = useState("");
  const [customAlias, setCustomAlias] = useState("");
  const [showAlias, setShowAlias] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!url) return;
    onSubmit(url, customAlias);
    setUrl("");
    setCustomAlias("");
  };

  return (
    <div className="w-full max-w-4xl animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-300 relative">
      {/* Glow Effect behind input */}
      <div className="absolute inset-0 bg-pink-100/30 blur-[60px] rounded-full opacity-50 pointer-events-none group-focus-within:opacity-100 group-focus-within:scale-110 transition-all duration-700"></div>

      <form
        onSubmit={handleSubmit}
        className="relative group p-3 bg-white/90 backdrop-blur-3xl rounded-[3.5rem] shadow-2xl shadow-pink-100/40 border border-white focus-within:ring-8 focus-within:ring-pink-50/50 transition-all duration-500"
      >
        <div className="flex items-center">
          <div className="pl-8 text-pink-300 transition-colors group-focus-within:text-pink-500 transform group-hover:scale-110 duration-300">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path>
              <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path>
            </svg>
          </div>

          <input
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="Paste your long URL here..."
            className="flex-1 px-6 py-6 bg-transparent border-0 focus:ring-0 text-slate-800 font-bold placeholder:text-slate-300 text-lg md:text-2xl tracking-tight transition-all"
            required
          />

          <button
            type="submit"
            className="hidden md:flex items-center gap-3 px-12 py-6 bg-gradient-to-r from-pink-500 via-rose-500 to-indigo-600 hover:scale-105 hover:brightness-110 active:scale-95 text-white font-black rounded-[3rem] shadow-2xl shadow-pink-200 transition-all duration-300 group/btn overflow-hidden relative"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 -translate-x-full group-hover/btn:translate-x-full transition-transform duration-1000" />
            <span className="uppercase tracking-widest text-xs font-black">
              Snap Now
            </span>
            <svg
              className="transition-transform group-hover:translate-x-1"
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </button>
        </div>
      </form>

      {/* Modern Custom Alias Area */}
      <div className="mt-10 flex flex-col items-center">
        {!showAlias ? (
          <button
            type="button"
            onClick={() => setShowAlias(true)}
            className="text-[10px] font-black text-slate-400 hover:text-pink-500 transition-all flex items-center gap-4 px-8 py-3 bg-white/40 border border-slate-100 rounded-full hover:shadow-lg uppercase tracking-[0.2em] group"
          >
            <span className="w-1.5 h-1.5 bg-pink-500 rounded-full animate-ping group-hover:animate-none"></span>
            Add Custom Alias
          </button>
        ) : (
          <div className="flex flex-col items-center w-full max-w-md animate-in fade-in slide-in-from-top-4 duration-500">
            <div className="relative w-full group">
              <div className="absolute inset-0 bg-indigo-50/50 blur-[20px] rounded-full opacity-0 group-focus-within:opacity-100 transition-opacity" />
              <input
                type="text"
                value={customAlias}
                onChange={(e) => setCustomAlias(e.target.value)}
                placeholder="custom-name-here"
                className="relative w-full px-8 py-5 bg-white/80 border-2 border-slate-100 rounded-3xl focus:border-indigo-100 focus:ring-8 focus:ring-indigo-50/30 text-slate-600 font-extrabold text-base tracking-tight placeholder:text-slate-200 transition-all text-center"
              />
              <button
                type="button"
                onClick={() => setShowAlias(false)}
                className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 font-bold p-2"
              >
                ✕
              </button>
            </div>
            <div className="mt-4 px-6 py-2 bg-slate-900 rounded-full shadow-2xl">
              <p className="text-[10px] text-white font-black uppercase tracking-[0.3em]">
                snip.it /{" "}
                <span className="text-pink-500">{customAlias || "..."}</span>
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default UrlForm;
