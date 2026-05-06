const { Brain, Microscope } = window.AppIcons;

window.NavItem = function NavItem({ active, onClick, icon: Icon, label }) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-2 px-5 py-2.5 rounded-2xl font-bold transition-all ${
        active ? "bg-rose-500 text-white shadow-lg shadow-rose-200" : "text-slate-500 hover:bg-rose-50"
      }`}
    >
      <Icon size={18} />
      <span className="text-sm">{label}</span>
    </button>
  );
};

window.HomeStat = function HomeStat({ icon: Icon, label, value }) {
  return (
    <div className="bg-white p-8 rounded-[2.5rem] border border-rose-100 flex items-center gap-6 shadow-xl shadow-rose-200/20 hover:scale-[1.02] transition-transform">
      <div className="p-4 rounded-2xl bg-rose-500 text-white shadow-md"><Icon size={28} /></div>
      <div>
        <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest mb-1">{label}</p>
        <p className="text-3xl font-black text-slate-800">{value}</p>
      </div>
    </div>
  );
};

window.SearchResults = function SearchResults({ filteredData, query, labels }) {
  return (
    <div className="space-y-6 animate-fade-in">
      <h2 className="text-2xl font-black">{labels.searchResult}: "{query}"</h2>
      <div className="space-y-3">
        {filteredData.schedule.map((t, i) => <div key={i} className="p-4 bg-white rounded-xl border-l-4 border-rose-500 font-bold">{t.text} {"(\u0420\u0430\u0441\u043f\u0438\u0441\u0430\u043d\u0438\u0435)"}</div>)}
        {filteredData.essays.map(e => <div key={e.id} className="p-4 bg-white rounded-xl border-l-4 border-pink-400 font-bold">{e.title} {"(\u0420\u0435\u0444\u0435\u0440\u0430\u0442)"}</div>)}
        {filteredData.notes.map(n => <div key={n.id} className="p-4 bg-white rounded-xl border-l-4 border-rose-300 font-bold">{n.title} {"(\u041a\u043e\u043d\u0441\u043f\u0435\u043a\u0442)"}</div>)}
        {!filteredData.schedule.length && !filteredData.essays.length && !filteredData.notes.length && (
          <div className="text-center py-20 italic text-slate-400">{labels.nothingFound}</div>
        )}
      </div>
    </div>
  );
};
