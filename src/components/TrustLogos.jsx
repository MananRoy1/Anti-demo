const logos = [
  { name: 'TechCorp', initial: 'T' },
  { name: 'InnovateCo', initial: 'I' },
  { name: 'GlobalNet', initial: 'G' },
  { name: 'DataFlow', initial: 'D' },
  { name: 'CloudSync', initial: 'C' },
  { name: 'MetaWorks', initial: 'M' },
];

export default function TrustLogos() {
  return (
    <section className="py-16 bg-white border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-slate-500 text-sm font-medium uppercase tracking-wider mb-8">
          Trusted by industry-leading companies worldwide
        </p>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
          {logos.map((logo) => (
            <div 
              key={logo.name}
              className="flex items-center justify-center gap-2 text-slate-400 hover:text-slate-600 transition-colors cursor-pointer group"
            >
              <div className="w-10 h-10 rounded-lg bg-slate-100 group-hover:bg-slate-200 transition-colors flex items-center justify-center">
                <span className="text-lg font-bold">{logo.initial}</span>
              </div>
              <span className="font-semibold text-lg">{logo.name}</span>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="text-4xl font-extrabold text-slate-900 mb-1">10K+</div>
            <div className="text-slate-500">Active Companies</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-extrabold text-slate-900 mb-1">99.9%</div>
            <div className="text-slate-500">Uptime SLA</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-extrabold text-slate-900 mb-1">50M+</div>
            <div className="text-slate-500">Tasks Completed</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-extrabold text-slate-900 mb-1">4.9★</div>
            <div className="text-slate-500">Customer Rating</div>
          </div>
        </div>
      </div>
    </section>
  );
}
