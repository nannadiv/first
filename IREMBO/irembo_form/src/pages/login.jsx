import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function GlobeIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-[17px] w-[17px]" fill="none" stroke="currentColor" strokeWidth="1.8">
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18" />
      <path d="M12 3a15 15 0 0 1 0 18" />
      <path d="M12 3a15 15 0 0 0 0 18" />
    </svg>
  );
}

function ChevronDownIcon() {
  return (
    <svg viewBox="0 0 20 20" className="h-[16px] w-[16px]" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="m5 7 5 5 5-5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function EyeIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

export default function Login() {
  const [activeTab, setActiveTab] = useState('phone');
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showLanguageMenu, setShowLanguageMenu] = useState(false);
  const [language, setLanguage] = useState('Kinyarwanda');
  const navigate = useNavigate();

  const handleSubmit = (event) => {
    event.preventDefault();
    alert(`Logged in with ${activeTab === 'phone' ? 'Phone' : 'Email'}: ${identifier}`);
  };

  const languages = ['Kinyarwanda', 'English', 'Francais'];

  return (
    <div className="min-h-screen bg-white font-['Segoe_UI',Roboto,'Noto_Sans',sans-serif] text-[#1b2b4b]">
      <header className="border-b border-[#e5e7eb] bg-white">
        <div className="mx-auto flex h-[68px] w-full max-w-[1160px] items-center justify-between px-6 sm:px-8">
          <div className="flex items-center text-[20px] font-light leading-none tracking-[-0.05em] text-[#18181b]">
            <span className="font-semibold tracking-[-0.075em]">irembo</span>
            <span className="ml-[2px] tracking-[-0.05em]">Account</span>
          </div>

          <div className="relative">
            <button
              type="button"
              onClick={() => setShowLanguageMenu((value) => !value)}
              className="flex h-[32px] items-center gap-[7px] rounded-md px-2 text-[14px] font-normal text-[#344563] transition-colors hover:bg-[#f7f9fc]"
              aria-haspopup="menu"
              aria-expanded={showLanguageMenu}
            >
              <span className="text-[#5e6c84]">
                <GlobeIcon />
              </span>
              <span className="whitespace-nowrap">Ururimi: {language}</span>
              <span className={`mt-[1px] text-[#202939] transition-transform ${showLanguageMenu ? 'rotate-180' : ''}`}>
                <ChevronDownIcon />
              </span>
            </button>

            {showLanguageMenu && (
              <div
                className="absolute right-0 top-full z-20 mt-2 min-w-[220px] overflow-hidden rounded-[12px] border border-[#e4e9f1] bg-white py-1 shadow-[0_16px_36px_rgba(15,23,42,0.12)]"
                role="menu"
              >
                <div className="border-b border-[#eef2f6] px-4 py-2 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#6b778c]">
                  Hitamo ururimi
                </div>
                {languages.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => {
                      setLanguage(item);
                      setShowLanguageMenu(false);
                    }}
                    className={`flex w-full items-center justify-between px-4 py-[11px] text-left text-[14px] transition-colors ${
                      language === item
                        ? 'bg-[#f7f9fc] font-semibold text-[#10213f]'
                        : 'text-[#33425d] hover:bg-[#f7f9fc]'
                    }`}
                    role="menuitemradio"
                    aria-checked={language === item}
                  >
                    <span>{item}</span>
                    <span
                      className={`flex h-[16px] w-[16px] items-center justify-center rounded-full border ${
                        language === item ? 'border-[#0b67d8] bg-[#0b67d8]' : 'border-[#cdd6e1] bg-white'
                      }`}
                    >
                      <span className="h-[6px] w-[6px] rounded-full bg-white" />
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </header>

      <main className="px-4">
        <div className="mx-auto flex max-w-[1120px] justify-center">
          <section className="w-full max-w-[360px] pt-[82px] sm:pt-[92px]">
            <div className="text-center">
              <div className="text-[36px] font-light leading-none tracking-[-0.06em] text-[#0b6bdc]">
                <span className="font-semibold tracking-[-0.082em]">irembo</span>
                <span className="ml-[3px] tracking-[-0.045em]">Gov</span>
              </div>

              <h1 className="mt-[28px] text-[25px] font-semibold tracking-[-0.03em] text-[#071a3d]">
                Injira na IremboAccount
              </h1>

              <p className="mt-[8px] text-[16px] leading-[1.55] text-[#4a5d7a]">
                Andika amakuru yawe kugira ngo ukomeze kuri{' '}
                <span className="text-[#0b67d8]">IremboGov</span>
              </p>
            </div>

            <div className="mt-[24px] rounded-[14px] border border-[#e3e8ef] bg-[#f4f6f8] p-[3px] shadow-[0_1px_2px_rgba(15,23,42,0.03)]">
              <div className="grid grid-cols-2">
                <button
                  type="button"
                  onClick={() => setActiveTab('phone')}
                  className={`min-h-[56px] rounded-[11px] px-4 text-center text-[14px] leading-[1.15] transition-colors ${
                    activeTab === 'phone'
                      ? 'bg-white font-normal text-[#12223e] shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                      : 'text-[#6d7f95]'
                  }`}
                >
                  Koresha nomero ya
                  <br />
                  telefoni
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('email')}
                  className={`min-h-[56px] rounded-[11px] px-4 text-center text-[14px] transition-colors ${
                    activeTab === 'email'
                      ? 'bg-white font-normal text-[#12223e] shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                      : 'text-[#6d7f95]'
                  }`}
                >
                  Koresha imeri
                </button>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="mt-[24px]">
              <div>
                <label className="mb-[9px] block text-[16px] font-normal text-[#16284a]">
                  {activeTab === 'phone' ? 'nomero ya telefoni' : 'imeyili'}
                </label>
                <input
                  type={activeTab === 'phone' ? 'tel' : 'email'}
                  value={identifier}
                  onChange={(event) => setIdentifier(event.target.value)}
                  placeholder={activeTab === 'phone' ? 'Andika nomero yawe ya telefoni' : 'Andika imeyili yawe'}
                  className="h-[40px] w-full rounded-[9px] border border-[#cfd7e3] bg-white px-[14px] text-[14px] text-[#1f2f4d] outline-none transition-colors placeholder:text-[#8e9aae] focus:border-[#b7c3d4]"
                  required
                />
              </div>

              <div className="mt-[14px]">
                <label className="mb-[9px] block text-[16px] font-normal text-[#16284a]">Ijambo ry&apos;ibanga</label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    placeholder="Andika ijambo ry'ibanga"
                    className="h-[40px] w-full rounded-[9px] border border-[#cfd7e3] bg-white px-[14px] pr-10 text-[14px] text-[#1f2f4d] outline-none transition-colors placeholder:text-[#8e9aae] focus:border-[#b7c3d4]"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((value) => !value)}
                    className="absolute right-[12px] top-1/2 -translate-y-1/2 text-[#7e8a9d]"
                  >
                    <EyeIcon />
                  </button>
                </div>
              </div>

              <div className="mt-[16px] text-right">
                <button type="button" className="text-[14px] font-semibold tracking-[-0.01em] text-[#10213f]">
                  Wibagiwe ijambo ry&apos;ibanga?
                </button>
              </div>

              <button
                type="submit"
                className="mt-[24px] h-[42px] w-full rounded-[8px] bg-black text-[16px] font-semibold text-white transition-opacity hover:opacity-95"
              >
                Injira
              </button>

              <p className="mt-[24px] text-center text-[15px] leading-[1.5] text-[#68778e]">
                Mu kwinjira, wemera{' '}
                <button type="button" className="font-semibold text-[#12223e]">
                  Amategeko agenga imikorere
                </button>
                <br className="hidden sm:block" />
                <span className="sm:hidden"> </span>
                harimo na{' '}
                <button type="button" className="font-semibold text-[#12223e]">
                  Politiki y&apos;ibanga
                </button>{' '}
                ya IremboAccount.
              </p>

              <div className="mt-[18px] text-center">
                <button
                  type="button"
                  onClick={() => navigate('/register')}
                  className="text-[15px] font-semibold text-[#0b67d8]"
                >
                  Fungura konti nshya
                </button>
              </div>
            </form>
          </section>
        </div>
      </main>
    </div>
  );
}
