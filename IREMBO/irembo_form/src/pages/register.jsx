import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Register() {
  const [activeTab, setActiveTab] = useState('phone');
  const [identity, setIdentity] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showLanguageMenu, setShowLanguageMenu] = useState(false);
  const [language, setLanguage] = useState('Kinyarwanda');
  const navigate = useNavigate();

  const handleSubmit = (event) => {
    event.preventDefault();
    if (password !== confirmPassword) {
      alert('Ijambo ry\'ibanga na confirmation ntibihuye.');
      return;
    }
    alert('Konti yawe yaremwe neza!');
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center border-b border-slate-200 bg-white">
        <div className="text-2xl font-extrabold tracking-tight">irembo<span className="font-light">Account</span></div>
        <div className="relative">
          <button
            className="text-sm text-slate-700 flex items-center gap-2 hover:text-slate-900"
            onClick={() => setShowLanguageMenu(!showLanguageMenu)}
          >
            <span>🌐</span>
            <span>Ururimi: <span className="font-semibold">{language}</span></span>
            <span>▼</span>
          </button>
          {showLanguageMenu && (
            <div className="absolute right-0 mt-2 w-40 bg-white border border-slate-300 rounded-lg shadow-lg z-10">
              <button
                className="w-full text-left px-4 py-2 hover:bg-slate-100 text-sm font-semibold"
                onClick={() => { setLanguage('Kinyarwanda'); setShowLanguageMenu(false); }}
              >
                Kinyarwanda
              </button>
              <button
                className="w-full text-left px-4 py-2 hover:bg-slate-100 text-sm font-semibold"
                onClick={() => { setLanguage('English'); setShowLanguageMenu(false); }}
              >
                English
              </button>
              <button
                className="w-full text-left px-4 py-2 hover:bg-slate-100 text-sm font-semibold"
                onClick={() => { setLanguage('Français'); setShowLanguageMenu(false); }}
              >
                Français
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="flex justify-center px-4 py-8">
        <div className="w-full max-w-md bg-white rounded-xl shadow-lg border border-slate-200 p-6">
          <div className="text-center mb-6">
            <h1 className="text-3xl font-bold">Fungura konti yawe y'Irembo</h1>
            <p className="text-slate-500 mt-1">Andika umwirondoro wawe kugira ngo ukomeze</p>
          </div>

          <div className="grid grid-cols-2 gap-1 rounded-xl overflow-hidden border border-slate-200 mb-6">
            <button
              type="button"
              className={`py-3 text-sm font-semibold ${activeTab === 'phone' ? 'tab-active' : 'tab-inactive'}`}
              onClick={() => setActiveTab('phone')}
            >
              Koresha nomero ya telefoni
            </button>
            <button
              type="button"
              className={`py-3 text-sm font-semibold ${activeTab === 'email' ? 'tab-active' : 'tab-inactive'}`}
              onClick={() => setActiveTab('email')}
            >
              Koresha imeri
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-600">{activeTab === 'phone' ? 'Nomero ya telefoni *' : 'Imeyili *'}</label>
              <input
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                type={activeTab === 'phone' ? 'tel' : 'email'}
                placeholder={activeTab === 'phone' ? 'Andika nomero ya telefoni yawe' : 'Andika imeyili yawe'}
                value={identity}
                onChange={(e) => setIdentity(e.target.value)}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-600">Ijambo ry'ibanga *</label>
              <input
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                type="password"
                placeholder="Shyiraho ijambo ry'ibanga"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-600">Subiramo ijambo ry'ibanga *</label>
              <input
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                type="password"
                placeholder="Emeza ijambo ry'ibanga ryawe"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
            </div>

            <ul className="text-sm text-slate-600 list-disc list-inside space-y-1">
              <li>Rigomba kuba rifite byibuze inyuguti 8</li>
              <li>Rigomba kugira byibuze umubare 1</li>
              <li>Rigomba kugira inyuguti nkuru 1 byibuze</li>
              <li>Rigomba kugira inyuguti imwe ntoya</li>
              <li>Rigomba kugira akamenyetso kihariye (!.*?/-+)</li>
            </ul>

            <button
              type="submit"
              className="w-full rounded-lg bg-black px-4 py-2 text-sm font-bold text-white hover:bg-slate-800 transition"
            >
              Fungura konti
            </button>

            <p className="text-center text-sm text-slate-600">
              Mu kwiyandikisha, uremeza gukoresha <strong>Amabwiriza ku mikoreshereze y'urubuga mashya ya IremboGov</strong> harimo na <strong>Politiki y'ibanga</strong> y'IremboAccount.
            </p>

            <p className="text-center text-sm text-slate-600">
              Usanzwe ufite konti?{' '}
              <button type="button" className="font-semibold text-blue-600 hover:underline" onClick={() => navigate('/login')}>
                Injira
              </button>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
