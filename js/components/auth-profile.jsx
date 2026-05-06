const authHooks = React;
const { Camera } = window.AppIcons;

window.AuthScreen = function AuthScreen({ onLogin, labels }) {
  const [isLogin, setIsLogin] = authHooks.useState(true);
  const [form, setForm] = authHooks.useState({ name: "", email: "", password: "", course: "", group: "" });

  const submit = (e) => {
    e.preventDefault();
    const users = JSON.parse(localStorage.getItem("med_users_ru") || "[]");

    if (isLogin) {
      const user = users.find(x => x.email === form.email && x.password === form.password);
      if (user) {
        localStorage.setItem("med_current_user_ru", JSON.stringify(user));
        onLogin(user);
      } else {
        alert(labels.authError);
      }
      return;
    }

    const user = { ...form, id: Date.now() };
    users.push(user);
    localStorage.setItem("med_users_ru", JSON.stringify(users));
    localStorage.setItem("med_current_user_ru", JSON.stringify(user));
    onLogin(user);
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4">
      <div className="bg-white p-10 rounded-[3rem] shadow-2xl w-full max-w-md animate-fade-in text-center">
        <div className="inline-flex items-center justify-center mb-4 brand-logo">3S</div>
        <form onSubmit={submit} className="space-y-4">
          {!isLogin && <input placeholder={labels.namePlaceholder} onChange={e => setForm({ ...form, name: e.target.value })} className="w-full p-4 bg-rose-50 rounded-2xl outline-none font-bold" required />}
          <input type="email" placeholder={labels.emailPlaceholder} onChange={e => setForm({ ...form, email: e.target.value })} className="w-full p-4 bg-rose-50 rounded-2xl outline-none font-bold" required />
          <input type="password" placeholder={labels.passwordPlaceholder} onChange={e => setForm({ ...form, password: e.target.value })} className="w-full p-4 bg-rose-50 rounded-2xl outline-none font-bold" required />
          {!isLogin && (
            <div className="grid grid-cols-2 gap-4">
              <input placeholder={"\u041a\u0443\u0440\u0441"} onChange={e => setForm({ ...form, course: e.target.value })} className="p-4 bg-rose-50 rounded-2xl outline-none font-bold" />
              <input placeholder={"\u0413\u0440\u0443\u043f\u043f\u0430"} onChange={e => setForm({ ...form, group: e.target.value })} className="p-4 bg-rose-50 rounded-2xl outline-none font-bold" />
            </div>
          )}
          <button className="w-full bg-rose-500 text-white py-4 rounded-2xl font-black shadow-lg mt-4">{isLogin ? labels.login : labels.register}</button>
        </form>
        <button onClick={() => setIsLogin(!isLogin)} className="mt-6 text-sm font-bold text-slate-400">{isLogin ? labels.noAccount : labels.hasAccount}</button>
      </div>
    </div>
  );
};

window.ProfileView = function ProfileView({ user, setUser, labels }) {
  const logout = () => {
    localStorage.removeItem("med_current_user_ru");
    setUser(null);
  };

  const upload = (e) => {
    const reader = new FileReader();
    reader.onload = () => {
      const updatedUser = { ...user, avatar: reader.result };
      setUser(updatedUser);
      localStorage.setItem("med_current_user_ru", JSON.stringify(updatedUser));
    };

    if (e.target.files[0]) {
      reader.readAsDataURL(e.target.files[0]);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8 animate-fade-in">
      <h2 className="text-3xl font-black text-slate-800">{labels.profile}</h2>
      <div className="bg-white p-10 rounded-[3rem] shadow-xl flex flex-col md:row items-center gap-10">
        <div className="relative w-32 h-32 rounded-[2rem] bg-rose-500 text-white flex items-center justify-center font-black text-5xl overflow-hidden group cursor-pointer" onClick={() => document.getElementById("avatar-up").click()}>
          {user.avatar ? <img src={user.avatar} alt="Avatar" className="w-full h-full object-cover" /> : user.name.charAt(0)}
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"><Camera /></div>
        </div>
        <input type="file" id="avatar-up" className="hidden" onChange={upload} />
        <div className="text-center md:text-left flex-1">
          <h3 className="text-3xl font-black mb-2">{user.name}</h3>
          <p className="text-rose-500 font-bold mb-6">{user.email}</p>
          <div className="flex gap-4 mb-8">
            <div className="bg-rose-50 p-4 rounded-2xl"><p className="text-[10px] font-black opacity-40">{"\u041a\u0423\u0420\u0421"}</p><p className="text-xl font-black">{user.course}</p></div>
            <div className="bg-rose-50 p-4 rounded-2xl"><p className="text-[10px] font-black opacity-40">{"\u0413\u0420\u0423\u041f\u041f\u0410"}</p><p className="text-xl font-black">{user.group}</p></div>
          </div>
          <button onClick={logout} className="bg-slate-100 px-6 py-2 rounded-xl font-bold text-slate-400 hover:bg-rose-500 hover:text-white transition-all">{labels.logout}</button>
        </div>
      </div>
    </div>
  );
};
