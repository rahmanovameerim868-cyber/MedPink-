const { useState, useEffect, useMemo } = React;
const { Layout, Calendar, FileText, StickyNote, Search, User, Heart } = window.AppIcons;

function App() {
  const labels = window.LABELS;
  const [activeTab, setActiveTab] = useState("home");
  const [searchQuery, setSearchQuery] = useState("");
  const [notifications, setNotifications] = useState([]);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem("med_current_user_ru");
      return saved ? JSON.parse(saved) : null;
    } catch (e) {
      return null;
    }
  });

  const [weeklySchedule, setWeeklySchedule] = useState(() => {
    try {
      const saved = localStorage.getItem("med_weekly_schedule_ru");
      return saved ? JSON.parse(saved) : {
        "\u041f\u043e\u043d\u0435\u0434\u0435\u043b\u044c\u043d\u0438\u043a": [],
        "\u0412\u0442\u043e\u0440\u043d\u0438\u043a": [],
        "\u0421\u0440\u0435\u0434\u0430": [],
        "\u0427\u0435\u0442\u0432\u0435\u0440\u0433": [],
        "\u041f\u044f\u0442\u043d\u0438\u0446\u0430": [],
        "\u0421\u0443\u0431\u0431\u043e\u0442\u0430": []
      };
    } catch (e) {
      return {};
    }
  });

  const [essays, setEssays] = useState(() => {
    try {
      const saved = localStorage.getItem("med_essays_ru");
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  const [notes, setNotes] = useState(() => {
    try {
      const saved = localStorage.getItem("med_notes_ru");
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("med_weekly_schedule_ru", JSON.stringify(weeklySchedule));
    localStorage.setItem("med_essays_ru", JSON.stringify(essays));
    localStorage.setItem("med_notes_ru", JSON.stringify(notes));
  }, [weeklySchedule, essays, notes]);

  const addNotification = (text) => {
    const id = Date.now();
    setNotifications(prev => [...prev, { id, text }]);
    setTimeout(() => setNotifications(prev => prev.filter(n => n.id !== id)), 3000);
  };

  const filteredData = useMemo(() => {
    const query = searchQuery.toLowerCase();
    if (!query) return null;

    return {
      essays: essays.filter(e => e.title.toLowerCase().includes(query)),
      notes: notes.filter(n => n.title.toLowerCase().includes(query)),
      schedule: Object.values(weeklySchedule).flat().filter(t => t.text.toLowerCase().includes(query))
    };
  }, [searchQuery, essays, notes, weeklySchedule]);

  if (!user) {
    return <window.AuthScreen onLogin={setUser} labels={labels} />;
  }

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-white">
      <header className="bg-white/80 backdrop-blur-md border-b border-rose-100 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-2 text-rose-500">
              <div className="brand-logo brand-logo--compact">3S</div>
            </div>

            <nav className="hidden md:flex items-center gap-1">
              <window.NavItem active={activeTab === "home"} onClick={() => handleTabChange("home")} icon={Layout} label={labels.home} />
              <window.NavItem active={activeTab === "schedule"} onClick={() => handleTabChange("schedule")} icon={Calendar} label={labels.schedule} />
              <window.NavItem active={activeTab === "essays"} onClick={() => handleTabChange("essays")} icon={FileText} label={labels.essays} />
              <window.NavItem active={activeTab === "notes"} onClick={() => handleTabChange("notes")} icon={StickyNote} label={labels.notes} />
              <window.NavItem active={activeTab === "profile"} onClick={() => handleTabChange("profile")} icon={User} label={labels.profile} />
            </nav>

            <div className="flex items-center gap-3">
              <button
                onClick={() => setMobileMenuOpen(prev => !prev)}
                className="md:hidden w-10 h-10 rounded-2xl border border-rose-200 text-rose-500 flex items-center justify-center text-xl font-black"
                aria-label="Открыть меню"
              >
                {mobileMenuOpen ? "×" : "☰"}
              </button>
              <button onClick={() => handleTabChange("profile")} className="w-10 h-10 rounded-2xl bg-rose-500 text-white flex items-center justify-center font-bold shadow-md hover:scale-105 transition-all overflow-hidden">
                {user.avatar ? <img src={user.avatar} alt="Avatar" className="w-full h-full object-cover" /> : user.name.charAt(0).toUpperCase()}
              </button>
            </div>
          </div>

          {mobileMenuOpen && (
            <div className="md:hidden pb-4">
              <nav className="bg-white rounded-3xl border border-rose-100 shadow-lg p-3 flex flex-col gap-2">
                <window.NavItem active={activeTab === "home"} onClick={() => handleTabChange("home")} icon={Layout} label={labels.home} />
                <window.NavItem active={activeTab === "schedule"} onClick={() => handleTabChange("schedule")} icon={Calendar} label={labels.schedule} />
                <window.NavItem active={activeTab === "essays"} onClick={() => handleTabChange("essays")} icon={FileText} label={labels.essays} />
                <window.NavItem active={activeTab === "notes"} onClick={() => handleTabChange("notes")} icon={StickyNote} label={labels.notes} />
                <window.NavItem active={activeTab === "profile"} onClick={() => handleTabChange("profile")} icon={User} label={labels.profile} />
              </nav>
            </div>
          )}
        </div>
      </header>

      <div className="fixed top-24 right-4 z-[60] flex flex-col gap-2">
        {notifications.map(n => (
          <div key={n.id} className="bg-white shadow-2xl border-l-4 border-rose-500 p-4 rounded-xl flex items-center gap-3 animate-slide-in">
            <Heart size={18} className="text-rose-500 fill-rose-500" />
            <span className="text-sm font-bold text-slate-800">{n.text}</span>
          </div>
        ))}
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="mb-6 relative max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-rose-300" size={20} />
          <input
            type="text"
            placeholder={labels.search}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 rounded-2xl bg-white border border-rose-100 outline-none focus:ring-2 ring-rose-400 transition-all text-slate-800 placeholder-slate-400"
          />
        </div>

        {searchQuery ? (
          <window.SearchResults filteredData={filteredData} query={searchQuery} labels={labels} />
        ) : (
          <div className="animate-fade-in">
            {activeTab === "home" && <window.HomeView weeklySchedule={weeklySchedule} essays={essays} notes={notes} labels={labels} user={user} />}
            {activeTab === "schedule" && <window.ScheduleView weeklySchedule={weeklySchedule} setWeeklySchedule={setWeeklySchedule} notify={addNotification} labels={labels} />}
            {activeTab === "essays" && <window.EssaysView essays={essays} setEssays={setEssays} notify={addNotification} labels={labels} />}
            {activeTab === "notes" && <window.NotesView notes={notes} setNotes={setNotes} notify={addNotification} labels={labels} />}
            {activeTab === "profile" && <window.ProfileView user={user} setUser={setUser} labels={labels} />}
          </div>
        )}
      </main>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
