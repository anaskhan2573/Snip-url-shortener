import { useState, useEffect } from "react";
import UrlForm from "../components/UrlForm";
import ResultCard from "../components/ResultCard";
import { shortenUrl, getStats } from "../api/url.api";

const Home = () => {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [stats, setStats] = useState({
    linksShortened: "0",
    totalClicks: "0",
    uptime: "99.9%",
    speed: "< 50ms",
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await getStats();
        setStats((prev) => ({
          ...prev,
          linksShortened: data.totalLinks.toLocaleString() + "+",
          totalClicks: data.totalClicks.toLocaleString() + "+",
        }));
      } catch (err) {
        console.error("Stats fetch error:", err);
      }
    };
    fetchStats();
  }, []);

  const handleShorten = async (url, customAlias) => {
    try {
      setLoading(true);
      const data = await shortenUrl(url, customAlias);
      setResult(data);
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.error || "Error shortening URL");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-mesh font-sans text-slate-900 overflow-x-hidden selection:bg-pink-100 selection:text-pink-600">
      {/* Dynamic Background Blobs */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none opacity-40">
        <div className="absolute top-[-5%] left-[10%] w-[500px] h-[500px] bg-pink-100/60 rounded-full blur-[100px] animate-float" />
        <div className="absolute top-[20%] right-[-5%] w-[450px] h-[450px] bg-indigo-100/60 rounded-full blur-[100px] animate-float-delayed" />
        <div className="absolute bottom-[10%] left-[-5%] w-[400px] h-[400px] bg-sky-100/60 rounded-full blur-[100px] animate-float" />
      </div>

      <div className="relative z-10">
        {/* Nav / Badge */}
        <nav className="flex justify-center pt-10">
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/80 backdrop-blur-md border border-slate-50 text-[10px] font-extrabold text-slate-400 uppercase tracking-widest shadow-sm hover:scale-105 transition-transform duration-300">
            <span className="flex w-2 h-2 rounded-full bg-pink-500 animate-pulse"></span>
            Free & Open Source URL Shortener
          </div>
        </nav>

        {/* Hero Section */}
        <main className="max-w-6xl mx-auto px-6 pt-16 pb-24 text-center">
          <div className="animate-in fade-in slide-in-from-bottom-10 duration-1000">
            <h1 className="text-6xl md:text-8xl font-black tracking-tight mb-8 leading-[1.05]">
              Shorten links. <br />
              <span className="text-gradient">Expand reach.</span>
            </h1>

            <p className="text-xl text-slate-500 font-medium max-w-xl mx-auto mb-16 leading-relaxed opacity-80">
              Stop sharing bloated URLs. Snap them into beautiful, branded links
              that users actually want to click.
            </p>
          </div>

          <div className="flex flex-col items-center">
            <UrlForm onSubmit={handleShorten} />
          </div>

          {loading && (
            <div className="mt-12 flex flex-col items-center gap-4 animate-in fade-in duration-300">
              <div className="flex gap-2">
                <div className="w-2.5 h-2.5 bg-pink-500 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                <div className="w-2.5 h-2.5 bg-pink-500 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                <div className="w-2.5 h-2.5 bg-pink-500 rounded-full animate-bounce"></div>
              </div>
              <span className="text-[10px] font-extrabold text-pink-500 uppercase tracking-[0.3em]">
                Crafting your snap...
              </span>
            </div>
          )}

          {result && (
            <div className="flex justify-center">
              <ResultCard data={result} />
            </div>
          )}

          {/* Social Proof Tags */}
          <div className="mt-20 flex flex-wrap justify-center gap-4 md:gap-10 opacity-40 hover:opacity-100 transition-opacity duration-500 grayscale hover:grayscale-0">
            <div className="flex items-center gap-2.5 font-bold text-xs">
              <span className="text-lg">⚡</span> LIGHTNING FAST
            </div>
            <div className="flex items-center gap-2.5 font-bold text-xs">
              <span className="text-lg">🛡️</span> BANK-GRADE SECURITY
            </div>
            <div className="flex items-center gap-2.5 font-bold text-xs">
              <span className="text-lg">📈</span> LIVE ANALYTICS
            </div>
          </div>
        </main>

        {/* Dynamic Stats Grid */}
        <section className="px-6 py-20 relative overflow-hidden">
          <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
            <StatBox value={stats.linksShortened} label="Links Snapped" />
            <StatBox
              value={stats.totalClicks}
              label="Total Clicks"
              color="text-indigo-500"
            />
            <StatBox value={stats.uptime} label="Service Uptime" />
            <StatBox value={stats.speed} label="Avg. Redirect" />
          </div>
        </section>

        {/* Modern Features Grid */}
        <section className="max-w-6xl mx-auto px-6 py-28">
          <div className="flex flex-col md:flex-row items-end justify-between gap-6 mb-20 animate-in fade-in slide-in-from-left-10 duration-1000">
            <div>
              <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-[1.2]">
                Everything you need to <br />
                <span className="text-pink-500 lg:underline lg:decoration-pink-100 lg:decoration-wavy lg:decoration-[12px] lg:underline-offset-[12px]">
                  supercharge
                </span>{" "}
                your links.
              </h2>
            </div>
            <p className="md:max-w-xs text-slate-500 font-bold text-sm leading-relaxed opacity-60">
              Powerful tools under the hood, wrapped in the simplest interface
              imaginable.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 md:gap-10">
            <ModernFeature
              emoji="🚀"
              title="Instant Redirects"
              desc="Optimized global cache edge nodes ensure your links resolve in the blink of an eye."
            />
            <ModernFeature
              emoji="📊"
              title="Smart Analytics"
              desc="Gain deep insights into who is clicking your links with real-time geographic data."
            />
            <ModernFeature
              emoji="🔐"
              title="End-to-End Security"
              desc="Automatic SSL and threat detection systems keep your users safe from malicious sites."
            />
          </div>
        </section>

        {/* Footer */}
        <footer className="py-20 px-6 mt-10 border-t border-slate-100 bg-white/40 backdrop-blur-3xl">
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-slate-900 rounded-2xl flex items-center justify-center text-xl shadow-2xl">
                <span className="text-white">🔗</span>
              </div>
              <span className="text-2xl font-black text-slate-900 tracking-tighter italic">
                snip.
              </span>
            </div>

            <div className="flex gap-8 text-[11px] font-black text-slate-400 uppercase tracking-widest">
              <a href="#" className="hover:text-pink-500 transition-colors">
                Documentation
              </a>
              <a href="#" className="hover:text-pink-500 transition-colors">
                API Keys
              </a>
              <a href="#" className="hover:text-pink-500 transition-colors">
                Privacy
              </a>
            </div>

            <p className="text-[11px] font-bold text-slate-300">
              © 2026 SNIP TECHNOLOGY. ALL RIGHTS RESERVED.
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
};

const StatBox = ({ value, label, color = "text-pink-500" }) => (
  <div className="p-8 rounded-[2.5rem] bg-white/60 backdrop-blur-2xl border border-white shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 flex flex-col items-center justify-center text-center">
    <span
      className={`text-4xl md:text-5xl font-black ${color} mb-3 tracking-tighter`}
    >
      {value}
    </span>
    <span className="text-[9px] font-black text-slate-400 uppercase tracking-[0.25em]">
      {label}
    </span>
  </div>
);

const ModernFeature = ({ emoji, title, desc }) => (
  <div className="p-10 rounded-[3.5rem] bg-white border border-slate-50 shadow-2xl shadow-slate-200/50 hover:shadow-pink-100/30 transition-all duration-500 group overflow-hidden relative">
    <div className="absolute top-0 right-0 w-32 h-32 bg-slate-50 rounded-full translate-x-16 -translate-y-16 group-hover:bg-pink-50 transition-colors duration-500" />
    <div className="relative">
      <div className="text-5xl mb-8 transform group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500 flex justify-start">
        {emoji}
      </div>
      <h3 className="text-xl font-black text-slate-900 mb-4 tracking-tight">
        {title}
      </h3>
      <p className="text-slate-400 text-sm font-bold leading-relaxed opacity-70 group-hover:opacity-100 transition-opacity">
        {desc}
      </p>
    </div>
  </div>
);

export default Home;
