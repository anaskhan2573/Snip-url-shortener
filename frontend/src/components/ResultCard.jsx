const ResultCard = ({ data }) => {
  const copyToClipboard = () => {
    navigator.clipboard.writeText(data.shortUrl);
    alert("🚀 Boom! Link copied to clipboard.");
  };

  return (
    <div className="mt-16 relative w-full max-w-2xl animate-in fade-in zoom-in-95 duration-700 delay-500">
      {/* Background soft shadow/glow */}
      <div className="absolute inset-x-10 -bottom-10 h-20 bg-pink-400/20 blur-[100px] rounded-full opacity-50 pointer-events-none" />

      <div className="relative p-12 bg-white/50 backdrop-blur-3xl border border-white rounded-[4rem] shadow-[0_32px_120px_-10px_rgba(255,100,200,0.15)] group hover:shadow-[0_48px_140px_-10px_rgba(255,100,200,0.2)] transition-all duration-700 border-b-8 border-pink-50">
        <div className="absolute top-0 right-10 translate-y-[-50%] bg-white border border-slate-100 px-6 py-2 rounded-2xl shadow-xl flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
          <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">
            Redirects Ready
          </span>
        </div>

        <div className="space-y-12">
          <div className="group/item">
            <p className="text-[9px] font-black text-slate-300 uppercase tracking-[0.4em] mb-4 text-center">
              Original Destination
            </p>
            <div className="bg-slate-50 border border-slate-100/50 p-6 rounded-[2.5rem] group-hover/item:bg-white group-hover/item:shadow-xl transition-all duration-500">
              <p className="text-slate-400 text-sm font-bold text-center break-all opacity-60 line-clamp-1">
                {data.originalUrl}
              </p>
            </div>
          </div>

          <div className="group/item relative">
            <p className="text-[9px] font-black text-slate-300 uppercase tracking-[0.4em] mb-4 text-center">
              Your Custom Snap Link
            </p>

            <div className="flex flex-col items-center gap-8 bg-gradient-to-b from-white to-pink-50/50 p-10 rounded-[3.5rem] border border-white shadow-inner group-hover/item:shadow-2xl transition-all duration-500">
              <a
                href={data.shortUrl}
                target="_blank"
                rel="noreferrer"
                className="text-pink-600 font-black text-3xl md:text-5xl tracking-tighter hover:text-indigo-600 transition-colors duration-300 text-center break-all px-4"
              >
                <span className="opacity-20 text-slate-400 font-normal">
                  snip.it/
                </span>
                {data.shortCode}
              </a>

              <div className="w-full flex justify-center">
                <button
                  onClick={copyToClipboard}
                  className="w-full md:w-auto px-16 py-6 bg-slate-900 hover:bg-slate-800 text-white font-black rounded-[2.5rem] transition-all duration-300 active:scale-95 shadow-2xl hover:shadow-slate-300 flex items-center justify-center gap-4 group/btn overflow-hidden relative"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-pink-500 via-rose-500 to-indigo-600 rotate-[45deg] scale-150 -translate-x-[150%] group-hover/btn:translate-x-[150%] transition-transform duration-1000 opacity-20" />
                  <span className="uppercase tracking-[0.2em] text-[10px] font-black">
                    Copy Now
                  </span>
                  <svg
                    className="transition-transform group-hover:rotate-12 duration-300"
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
                    <rect
                      width="14"
                      height="14"
                      x="8"
                      y="8"
                      rx="2"
                      ry="2"
                    ></rect>
                    <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"></path>
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResultCard;
