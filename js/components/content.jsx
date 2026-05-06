const { useState } = React;
const { Heart, StickyNote, Clock, Brain, Microscope, Edit3, Trash2, CheckCircle, X } = window.AppIcons;

window.HomeView = function HomeView({ weeklySchedule, essays, notes, labels, user }) {
  const getTodayDay = () => {
    const dayIndex = new Date().getDay();
    if (dayIndex === 0) return null;
    return labels.days[dayIndex - 1];
  };

  const todayKey = getTodayDay();
  const todayClasses = todayKey ? (weeklySchedule[todayKey] || []) : [];

  return (
    <div className="space-y-8">
      <div className="relative w-full h-[300px] md:h-[350px] rounded-[3rem] overflow-hidden shadow-2xl group">
        <img
          src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=2070&auto=format&fit=crop"
          alt="Medical background"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-rose-900/80 via-rose-900/10 to-transparent flex flex-col justify-end p-8 md:p-12">
          <h1 className="text-3xl md:text-5xl font-black text-white mb-4 tracking-tighter">{labels.welcome}, {user.name.split(" ")[0]}!</h1>
          <p className="text-rose-100 text-lg md:text-xl font-medium max-w-2xl">
            {labels.todayIs} {todayKey || "\u0412\u043e\u0441\u043a\u0440\u0435\u0441\u0435\u043d\u044c\u0435"}.
            {todayKey && ` ${labels.classesToday.replace("{n}", todayClasses.length)}`}
          </p>
        </div>
        <div className="absolute top-8 right-8 hidden md:flex gap-4">
          <div className="bg-white/20 backdrop-blur-md px-6 py-2 rounded-2xl border border-white/30 text-white font-bold">{user.course} {"\u043a\u0443\u0440\u0441"}</div>
          <div className="bg-rose-500 px-6 py-2 rounded-2xl text-white font-bold shadow-lg">{user.group}</div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <window.HomeStat icon={Brain} label={labels.statClasses} value={todayClasses.length} />
        <window.HomeStat icon={Microscope} label={labels.statEssays} value={essays.length} />
        <window.HomeStat icon={StickyNote} label={labels.statNotes} value={notes.length} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <section className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-rose-50">
          <h3 className="font-black mb-6 text-slate-800 flex items-center gap-3 text-xl">
            <Clock className="text-rose-500" /> {labels.todaySchedule}
          </h3>
          <div className="space-y-3">
            {todayClasses.map((t, idx) => (
              <div key={t.id} className="p-4 bg-rose-50/50 rounded-2xl flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <span className="w-6 h-6 flex items-center justify-center bg-rose-500 text-white text-[10px] font-black rounded-lg">{idx + 1}</span>
                  <span className="font-bold text-slate-700">{t.text}</span>
                </div>
                <span className="text-[10px] font-black text-rose-500 bg-white px-3 py-1 rounded-full shadow-sm">{t.time}</span>
              </div>
            ))}
            {todayClasses.length === 0 && <div className="text-center py-8"><p className="italic text-slate-400 mb-2">{labels.noClasses}</p></div>}
          </div>
        </section>

        <section className="bg-gradient-to-br from-rose-500 to-pink-600 p-8 rounded-[2.5rem] shadow-xl text-white flex flex-col justify-center relative overflow-hidden">
          <Heart className="absolute -right-6 -top-6 w-32 h-32 opacity-10 rotate-12" />
          <p className="text-xl md:text-2xl font-serif italic mb-6 leading-relaxed relative z-10">"{labels.quote}"</p>
          <p className="text-sm font-black uppercase tracking-widest opacity-80 relative z-10">{labels.quoteAuthor}</p>
        </section>
      </div>
    </div>
  );
};

window.ScheduleView = function ScheduleView({ weeklySchedule, setWeeklySchedule, notify, labels }) {
  const days = labels.days;

  const getTodayDay = () => {
    const d = new Date().getDay();
    if (d === 0) return days[0];
    return days[d - 1];
  };

  const [selectedDay, setSelectedDay] = useState(getTodayDay());
  const [startTime, setStartTime] = useState("08:00");
  const [customSubject, setCustomSubject] = useState("");
  const [editingId, setEditingId] = useState(null);

  const currentClasses = weeklySchedule[selectedDay] || [];

  const saveClass = () => {
    if (!customSubject) return notify("\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u043d\u0430\u0437\u0432\u0430\u043d\u0438\u0435 \u043f\u0440\u0435\u0434\u043c\u0435\u0442\u0430!");

    const [sh, sm] = startTime.split(":").map(Number);
    const endTotal = (sh * 60 + sm) + 80;

    const format = (total) => {
      const h = Math.floor(total / 60) % 24;
      const m = total % 60;
      return `${h.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")}`;
    };

    const timeStr = `${startTime} - ${format(endTotal)}`;

    if (editingId) {
      setWeeklySchedule({
        ...weeklySchedule,
        [selectedDay]: currentClasses.map(c => c.id === editingId ? { ...c, text: customSubject, time: timeStr } : c)
      });
      setEditingId(null);
    } else {
      const newTask = { id: Date.now(), text: customSubject, time: timeStr, completed: false };
      setWeeklySchedule({
        ...weeklySchedule,
        [selectedDay]: [...currentClasses, newTask]
      });
    }

    setCustomSubject("");
    setStartTime(format(endTotal + 10));
    notify(labels.saved);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div className="flex flex-wrap justify-center gap-3">
        {days.map(day => (
          <button
            key={day}
            onClick={() => setSelectedDay(day)}
            className={`px-6 py-3 rounded-2xl font-black transition-all text-sm ${
              selectedDay === day ? "bg-rose-500 text-white shadow-lg scale-105" : "bg-white text-slate-500 hover:bg-rose-50"
            }`}
          >
            {day}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-rose-50 h-fit sticky top-28">
          <h2 className="text-2xl font-black mb-6 text-slate-800">{editingId ? labels.editClass : labels.addClass}</h2>
          <div className="space-y-4">
            <input type="time" value={startTime} onChange={e => setStartTime(e.target.value)} className="w-full p-4 rounded-xl bg-rose-50 border-none font-bold text-rose-600 shadow-inner" />
            <input type="text" placeholder={labels.subjectName} value={customSubject} onChange={e => setCustomSubject(e.target.value)} className="w-full p-4 rounded-xl bg-rose-50 border-none font-bold text-slate-700 shadow-inner" />
            <button onClick={saveClass} className="w-full bg-rose-500 text-white py-4 rounded-xl font-black shadow-lg hover:bg-rose-600 transition-all">
              {editingId ? labels.saveChanges : labels.add}
            </button>
            {editingId && <button onClick={() => { setEditingId(null); setCustomSubject(""); }} className="w-full text-slate-400 font-bold py-2 italic">{labels.cancelBtn}</button>}
          </div>
        </div>

        <div className="lg:col-span-2 space-y-4">
          {currentClasses.map((t, idx) => (
            <div key={t.id} className="bg-white p-6 rounded-3xl flex items-center gap-4 shadow-md border border-rose-50 group">
              <div className="w-10 h-10 bg-rose-100 rounded-xl flex items-center justify-center font-black text-rose-600">{idx + 1}</div>
              <div className="flex-1">
                <h4 className={`font-black ${t.completed ? "line-through text-slate-300" : "text-slate-800"}`}>{t.text}</h4>
                <p className="text-xs text-rose-400 font-bold">{t.time}</p>
              </div>
              <div className="flex gap-2">
                <button onClick={() => { setEditingId(t.id); setCustomSubject(t.text); setStartTime(t.time.split(" - ")[0]); }} className="p-2 text-slate-300 hover:text-rose-500 opacity-0 group-hover:opacity-100 transition-opacity"><Edit3 size={18} /></button>
                <button onClick={() => setWeeklySchedule({ ...weeklySchedule, [selectedDay]: currentClasses.filter(x => x.id !== t.id) })} className="p-2 text-slate-300 hover:text-rose-500 opacity-0 group-hover:opacity-100 transition-opacity"><Trash2 size={18} /></button>
                <button onClick={() => setWeeklySchedule({ ...weeklySchedule, [selectedDay]: currentClasses.map(x => x.id === t.id ? { ...x, completed: !x.completed } : x) })} className={`p-2 rounded-lg ${t.completed ? "bg-rose-500 text-white" : "text-rose-300 bg-rose-50"}`}><CheckCircle size={18} /></button>
              </div>
            </div>
          ))}
          {currentClasses.length === 0 && <div className="text-center py-20 text-slate-300 font-bold italic">{labels.noClassesInDay}</div>}
        </div>
      </div>
    </div>
  );
};

window.EssaysView = function EssaysView({ essays, setEssays, notify, labels }) {
  const [editor, setEditor] = useState(null);

  const save = (e) => {
    e.preventDefault();
    const data = { title: e.target.title.value, content: e.target.content.value, id: editor.id || Date.now() };
    if (editor.id) setEssays(essays.map(x => x.id === editor.id ? data : x));
    else setEssays([data, ...essays]);
    setEditor(null);
    notify(labels.saved);
  };

  if (editor) {
    return (
      <form onSubmit={save} className="max-w-5xl mx-auto bg-white p-10 rounded-[3rem] shadow-2xl space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-black text-rose-500">{labels.writeEssay}</h2>
          <button type="button" onClick={() => setEditor(null)}><X /></button>
        </div>
        <input name="title" defaultValue={editor.title} placeholder={labels.essayTopic} className="w-full p-5 bg-rose-50 rounded-2xl outline-none font-bold" required />
        <textarea name="content" defaultValue={editor.content} placeholder={labels.writeHere} className="w-full h-96 p-5 bg-rose-50 rounded-2xl outline-none resize-none" required />
        <button className="w-full bg-rose-500 text-white py-5 rounded-2xl font-black shadow-lg">{labels.save}</button>
      </form>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-black text-slate-800">{labels.essays}</h2>
        <button onClick={() => setEditor({ title: "", content: "" })} className="bg-rose-500 text-white px-6 py-3 rounded-2xl font-black shadow-lg">+ {labels.newEssay}</button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {essays.map(e => (
          <div key={e.id} className="bg-white p-6 rounded-[2rem] border border-rose-50 shadow-md">
            <h4 className="font-black mb-4 truncate">{e.title}</h4>
            <div className="flex gap-2">
              <button onClick={() => setEditor(e)} className="flex-1 bg-rose-50 text-rose-500 py-2 rounded-xl font-bold">{labels.open}</button>
              <button onClick={() => setEssays(essays.filter(x => x.id !== e.id))} className="p-2 text-slate-300 hover:text-rose-500"><Trash2 size={18} /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

window.NotesView = function NotesView({ notes, setNotes, notify, labels }) {
  const [note, setNote] = useState({ title: "", content: "", id: null });

  const save = () => {
    if (!note.title) return notify("\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u0442\u0435\u043c\u0443!");
    if (note.id) setNotes(notes.map(n => n.id === note.id ? note : n));
    else setNotes([{ ...note, id: Date.now() }, ...notes]);
    setNote({ title: "", content: "", id: null });
    notify(labels.saved);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 space-y-4">
        <h2 className="text-3xl font-black text-slate-800">{note.id ? labels.editNote : labels.newNote}</h2>
        <div className="bg-white p-8 rounded-[2.5rem] shadow-xl space-y-4">
          <input value={note.title} onChange={e => setNote({ ...note, title: e.target.value })} placeholder={labels.noteTopic} className="w-full p-4 bg-rose-50 rounded-xl outline-none font-bold" />
          <textarea value={note.content} onChange={e => setNote({ ...note, content: e.target.value })} placeholder={labels.shortNote} className="w-full h-64 p-4 bg-rose-50 rounded-xl outline-none resize-none" />
          <button onClick={save} className="w-full bg-rose-500 text-white py-4 rounded-xl font-black shadow-lg">{labels.save}</button>
        </div>
      </div>
      <div className="space-y-4">
        <h3 className="font-black text-slate-400 uppercase text-xs tracking-widest">{labels.archive}</h3>
        {notes.map(n => (
          <div key={n.id} onClick={() => setNote(n)} className="bg-white p-4 rounded-2xl border border-rose-50 cursor-pointer hover:border-rose-300 transition-all">
            <h5 className="font-black text-slate-800 truncate">{n.title}</h5>
            <p className="text-xs text-slate-400 mt-1 line-clamp-1">{n.content}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
