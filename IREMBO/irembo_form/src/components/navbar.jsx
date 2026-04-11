import React from 'react';
import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <header className="w-full">
      <div className="bg-yellow-400 text-blue-900 py-2">
        <div className="max-w-7xl mx-auto px-4 flex flex-wrap justify-between items-center gap-3 text-sm">
          <div className="flex items-center gap-2">
            <span className="text-xl">🔔</span>
            <span className="font-semibold">Igishya! Umwaka wa mituweli 2026/2027 watangiye. Ishyirwa umuryango wawe hano</span>
          </div>
          <span className="text-blue-950 font-semibold">Ishyirwa umuryango wawe hano</span>
          <Link to="#" className="font-semibold underline">View latest updates</Link>
        </div>
      </div>

      <div className="bg-blue-600 text-white border-b border-blue-400">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <h1 className="text-3xl font-bold tracking-tight">iremboGov</h1>
          </div>

          <nav className="flex items-center gap-6 text-sm font-semibold">
            <Link to="/" className="flex items-center gap-2 hover:text-blue-100">📌 Ahatangirwa ubufasha</Link>
            <Link to="/register" className="flex items-center gap-2 hover:text-blue-100">📝 Iyandikishe</Link>
            <Link to="/login" className="flex items-center gap-2 hover:text-blue-100">🔑 Kwinjira</Link>
          </nav>

          <div className="flex items-center gap-2">
            <div className="relative">
              <input
                type="search"
                placeholder="Shaka dosiye"
                className="hidden md:block w-64 rounded-lg border border-blue-300 px-4 py-2 text-slate-800 focus:outline-none"
              />
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-blue-700">🔍</span>
            </div>
            <button className="hidden md:inline-flex items-center gap-2 rounded-lg bg-blue-500 px-4 py-2 font-semibold text-white hover:bg-blue-400">Shaka dosiye</button>
            <button className="inline-flex items-center gap-2 rounded-lg border border-white/70 bg-white/20 px-3 py-2 text-white hover:bg-white/30">🌐 Kinyarwanda ▾</button>
          </div>
        </div>
      </div>
    </header>
  );
}