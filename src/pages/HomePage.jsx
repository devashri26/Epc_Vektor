import React from 'react';
import { 
  ArrowRight, 
  Cpu, 
  FileSpreadsheet, 
  Layers, 
  GitFork, 
  Sliders, 
  ShieldCheck 
} from 'lucide-react';
import { COMPANY_INFO, CHALLENGES_HOME, KEY_ADVANTAGES } from '../data/companyData';
import { INDUSTRIES_DATA } from '../data/industriesData';

export default function HomePage({ navigate, onOpenDemoModal }) {
  const handleNavClick = (href, e) => {
    e.preventDefault();
    navigate(href);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const getAdvantageIcon = (name) => {
    switch (name) {
      case 'Cpu': return <Cpu className="w-5 h-5 text-[#28639A]" />;
      case 'FileSpreadsheet': return <FileSpreadsheet className="w-5 h-5 text-[#28639A]" />;
      case 'Layers': return <Layers className="w-5 h-5 text-[#28639A]" />;
      case 'GitFork': return <GitFork className="w-5 h-5 text-[#28639A]" />;
      case 'Sliders': return <Sliders className="w-5 h-5 text-[#28639A]" />;
      case 'ShieldCheck': return <ShieldCheck className="w-5 h-5 text-[#28639A]" />;
      default: return <Layers className="w-5 h-5 text-[#28639A]" />;
    }
  };

  return (
    <div className="bg-white text-slate-900">
      
      {/* ================= HERO SECTION ================= */}
      <section className="bg-[#101B28] text-white pt-16 pb-20 lg:pt-24 lg:pb-28 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-6 space-y-6">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.12] font-display">
                {COMPANY_INFO.heroHeading}
              </h1>

              <p className="text-lg sm:text-xl text-slate-200 font-medium leading-relaxed">
                {COMPANY_INFO.heroSubtitle}
              </p>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl">
                {COMPANY_INFO.heroIntro}
              </p>

              <div className="pt-2 flex flex-wrap gap-3.5">
                <a
                  href="/platform"
                  onClick={(e) => handleNavClick('/platform', e)}
                  className="inline-flex items-center px-6 py-3 rounded-lg bg-[#28639A] hover:bg-[#1E4F7D] text-white font-semibold text-sm transition-colors shadow-sm"
                >
                  <span>Explore Platform</span>
                  <ArrowRight className="w-4 h-4 ml-2" />
                </a>

                <button
                  onClick={() => onOpenDemoModal()}
                  className="inline-flex items-center px-6 py-3 rounded-lg border border-slate-500 hover:border-white text-white font-medium text-sm transition-colors"
                >
                  Request a Demo
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-xl overflow-hidden border border-slate-800 shadow-2xl bg-[#101B28]">
                <img 
                  src="/hero-pid-illustration.jpg" 
                  alt="VEKTOR EPC Engineering Intelligence" 
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ================= THE CHALLENGE ================= */}
      <section className="py-20 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12 space-y-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#28639A]">
            The Challenge
          </span>
          <h2 className="text-3xl font-bold text-[#142B45] font-display">
            Eliminating Manual Engineering Bottlenecks
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5">
          {CHALLENGES_HOME.map((item, idx) => (
            <div key={idx} className="p-6 rounded-xl border border-slate-200 bg-white space-y-2.5 shadow-subtle">
              <span className="text-xs font-mono text-slate-400">0{idx + 1}</span>
              <h3 className="text-base font-bold text-[#142B45] font-display">{item.title}</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= OUR APPROACH ================= */}
      <section className="py-20 bg-[#F4F6F8] border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#28639A] block mb-2">
            Our Approach
          </span>
          <h2 className="text-3xl font-bold text-[#142B45] font-display mb-12">
            From Engineering Drawings to Structured Deliverables
          </h2>

          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-5 items-center gap-4">
            <div className="md:col-span-1 p-6 rounded-xl bg-white border border-slate-200 shadow-subtle">
              <h3 className="text-sm font-bold text-[#142B45] font-display">Engineering Drawings</h3>
            </div>

            <div className="flex justify-center text-[#28639A]">
              <ArrowRight className="w-6 h-6 rotate-90 md:rotate-0" />
            </div>

            <div className="md:col-span-1 p-6 rounded-xl bg-[#142B45] text-white shadow-card">
              <h3 className="text-sm font-bold text-white font-display tracking-wide">VEKTOR EPC</h3>
            </div>

            <div className="flex justify-center text-[#28639A]">
              <ArrowRight className="w-6 h-6 rotate-90 md:rotate-0" />
            </div>

            <div className="md:col-span-1 p-6 rounded-xl bg-white border border-slate-200 shadow-subtle">
              <h3 className="text-sm font-bold text-[#142B45] font-display">Engineering Deliverables</h3>
            </div>
          </div>
        </div>
      </section>

      {/* ================= KEY ADVANTAGES ================= */}
      <section className="py-20 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12 space-y-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#28639A]">
            Key Advantages
          </span>
          <h2 className="text-3xl font-bold text-[#142B45] font-display">
            Built for Modern EPC Workflows
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {KEY_ADVANTAGES.map((adv, idx) => (
            <div key={idx} className="p-6 rounded-xl border border-slate-200 bg-white space-y-3 shadow-subtle hover:border-[#28639A]/40 transition-colors">
              <div className="w-10 h-10 rounded-lg bg-[#F4F6F8] flex items-center justify-center">
                {getAdvantageIcon(adv.icon)}
              </div>
              <h3 className="text-base font-bold text-[#142B45] font-display">{adv.title}</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{adv.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= INDUSTRIES (Names + Photos Only) ================= */}
      <section className="py-20 lg:py-24 bg-[#F4F6F8] border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12 space-y-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#28639A]">
              Industries
            </span>
            <h2 className="text-3xl font-bold text-[#142B45] font-display">
              Supporting Process & Industrial Sectors
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {INDUSTRIES_DATA.map((ind) => (
              <div key={ind.id} className="rounded-xl border border-slate-200 bg-white overflow-hidden group shadow-subtle">
                <div className="h-44 overflow-hidden relative">
                  <img 
                    src={ind.image} 
                    alt={ind.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#101B28]/80 to-transparent"></div>
                  <h3 className="absolute bottom-3 left-4 text-sm font-bold text-white font-display">
                    {ind.name}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CLEAN CTA ================= */}
      <section className="py-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="bg-[#142B45] text-white rounded-2xl p-10 sm:p-14 space-y-5 shadow-card">
          <h2 className="text-2xl sm:text-3xl font-bold font-display text-white">
            Ready to Simplify Your Engineering Workflows?
          </h2>
          <p className="text-sm text-slate-200 max-w-xl mx-auto leading-relaxed">
            Explore our platform, choose a dedicated deliverable tool, or partner with us for engineering documentation services.
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-3">
            <a
              href="/products"
              onClick={(e) => handleNavClick('/products', e)}
              className="inline-flex items-center px-6 py-3 rounded-lg bg-white text-[#142B45] hover:bg-slate-100 font-semibold text-sm transition-colors"
            >
              <span>Explore Products & Services</span>
            </a>
            <button
              onClick={() => onOpenDemoModal()}
              className="inline-flex items-center px-6 py-3 rounded-lg bg-[#28639A] hover:bg-[#1E4F7D] text-white font-semibold text-sm transition-colors"
            >
              <span>Request a Demo</span>
              <ArrowRight className="w-4 h-4 ml-2" />
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
